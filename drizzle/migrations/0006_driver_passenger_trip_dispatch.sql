CREATE TABLE public.driver_trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES public.customers(id),
  pickup_address text NOT NULL,
  pickup_latitude numeric NOT NULL,
  pickup_longitude numeric NOT NULL,
  destination_address text NOT NULL,
  destination_latitude numeric NOT NULL,
  destination_longitude numeric NOT NULL,
  passenger_count integer NOT NULL DEFAULT 1 CHECK (passenger_count BETWEEN 1 AND 6),
  notes text,
  status text NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'accepted', 'passenger_picked_up', 'completed', 'cancelled')),
  driver_customer_id uuid REFERENCES public.customers(id),
  requested_at timestamptz NOT NULL DEFAULT now(),
  accepted_at timestamptz,
  picked_up_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON TABLE public.driver_trips TO service_role;
ALTER TABLE public.driver_trips ENABLE ROW LEVEL SECURITY;
CREATE INDEX driver_trips_status_requested_at_idx
  ON public.driver_trips (status, requested_at ASC);
CREATE INDEX driver_trips_driver_status_requested_at_idx
  ON public.driver_trips (driver_customer_id, status, requested_at DESC);
CREATE INDEX driver_trips_customer_requested_at_idx
  ON public.driver_trips (customer_id, requested_at DESC);

CREATE OR REPLACE FUNCTION public.assign_trip_to_driver(_trip_id uuid, _driver_customer_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  assigned_trip_id uuid;
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM public.driver_applications da
    JOIN public.driver_presence dp ON dp.customer_id = da.customer_id
    WHERE da.customer_id = _driver_customer_id
      AND da.status = 'approved'
      AND dp.status = 'online'
  ) THEN
    RETURN jsonb_build_object('success', false, 'reason', 'driver_not_available');
  END IF;

  UPDATE public.driver_trips t
  SET driver_customer_id = _driver_customer_id,
      status = 'accepted',
      accepted_at = now(),
      updated_at = now()
  WHERE t.id = _trip_id
    AND t.status = 'requested'
    AND t.driver_customer_id IS NULL
  RETURNING t.id INTO assigned_trip_id;

  IF assigned_trip_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'reason', 'trip_unavailable');
  END IF;

  UPDATE public.driver_presence
  SET status = 'busy', last_seen_at = now(), updated_at = now()
  WHERE customer_id = _driver_customer_id;

  RETURN jsonb_build_object('success', true, 'trip_id', assigned_trip_id, 'status', 'accepted');
END;
$function$;
REVOKE ALL ON FUNCTION public.assign_trip_to_driver(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.assign_trip_to_driver(uuid, uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.update_driver_trip_status(_trip_id uuid, _driver_customer_id uuid, _new_status text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  updated_trip_id uuid;
BEGIN
  IF _new_status NOT IN ('passenger_picked_up', 'completed') THEN
    RETURN jsonb_build_object('success', false, 'reason', 'invalid_status');
  END IF;

  UPDATE public.driver_trips t
  SET status = _new_status,
      picked_up_at = CASE WHEN _new_status = 'passenger_picked_up' THEN now() ELSE t.picked_up_at END,
      completed_at = CASE WHEN _new_status = 'completed' THEN now() ELSE t.completed_at END,
      updated_at = now()
  WHERE t.id = _trip_id
    AND t.driver_customer_id = _driver_customer_id
    AND ((_new_status = 'passenger_picked_up' AND t.status = 'accepted')
      OR (_new_status = 'completed' AND t.status = 'passenger_picked_up'))
  RETURNING t.id INTO updated_trip_id;

  IF updated_trip_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'reason', 'trip_unavailable');
  END IF;

  IF _new_status = 'completed' THEN
    UPDATE public.driver_presence
    SET status = 'online', last_seen_at = now(), updated_at = now()
    WHERE customer_id = _driver_customer_id;
  END IF;

  RETURN jsonb_build_object('success', true, 'trip_id', updated_trip_id, 'status', _new_status);
END;
$function$;
REVOKE ALL ON FUNCTION public.update_driver_trip_status(uuid, uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.update_driver_trip_status(uuid, uuid, text) TO service_role;