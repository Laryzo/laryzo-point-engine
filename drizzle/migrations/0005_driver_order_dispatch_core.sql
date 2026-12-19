ALTER TABLE public.orders
  ADD COLUMN driver_customer_id uuid REFERENCES public.customers(id),
  ADD COLUMN driver_assigned_at timestamptz;

CREATE INDEX orders_driver_customer_id_idx
  ON public.orders (driver_customer_id, created_at DESC);

CREATE INDEX orders_laryzo_driver_queue_idx
  ON public.orders (created_at DESC)
  WHERE delivery_type = 'laryzo_driver'
    AND delivery_status = 'waiting_driver'
    AND driver_customer_id IS NULL;

CREATE TABLE public.driver_presence (
  customer_id uuid PRIMARY KEY REFERENCES public.customers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'offline' CHECK (status IN ('offline', 'online', 'busy')),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON TABLE public.driver_presence TO service_role;
ALTER TABLE public.driver_presence ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.assign_order_to_driver(_order_id uuid, _driver_customer_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  assigned_order_id uuid;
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

  UPDATE public.orders o
  SET driver_customer_id = _driver_customer_id,
      driver_assigned_at = now(),
      delivery_status = 'driver_assigned',
      updated_at = now()
  WHERE o.id = _order_id
    AND o.order_type IN ('food', 'product')
    AND o.delivery_type = 'laryzo_driver'
    AND o.delivery_status = 'waiting_driver'
    AND o.driver_customer_id IS NULL
    AND o.status IN ('pending', 'paid', 'processing')
  RETURNING o.id INTO assigned_order_id;

  IF assigned_order_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'reason', 'order_unavailable');
  END IF;

  UPDATE public.driver_presence
  SET status = 'busy', last_seen_at = now(), updated_at = now()
  WHERE customer_id = _driver_customer_id;

  RETURN jsonb_build_object('success', true, 'order_id', assigned_order_id, 'delivery_status', 'driver_assigned');
END;
$function$;
REVOKE ALL ON FUNCTION public.assign_order_to_driver(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.assign_order_to_driver(uuid, uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.update_driver_order_status(_order_id uuid, _driver_customer_id uuid, _new_status text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  updated_order_id uuid;
BEGIN
  IF _new_status NOT IN ('picked_up', 'delivered') THEN
    RETURN jsonb_build_object('success', false, 'reason', 'invalid_status');
  END IF;

  UPDATE public.orders o
  SET delivery_status = _new_status,
      status = CASE WHEN _new_status = 'delivered' THEN 'completed' ELSE o.status END,
      processed_at = CASE WHEN _new_status = 'delivered' THEN now() ELSE o.processed_at END,
      updated_at = now()
  WHERE o.id = _order_id
    AND o.driver_customer_id = _driver_customer_id
    AND o.delivery_type = 'laryzo_driver'
    AND ((_new_status = 'picked_up' AND o.delivery_status = 'driver_assigned')
      OR (_new_status = 'delivered' AND o.delivery_status = 'picked_up'))
  RETURNING o.id INTO updated_order_id;

  IF updated_order_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'reason', 'order_unavailable');
  END IF;

  IF _new_status = 'delivered' THEN
    UPDATE public.driver_presence
    SET status = 'online', last_seen_at = now(), updated_at = now()
    WHERE customer_id = _driver_customer_id;
  END IF;

  RETURN jsonb_build_object('success', true, 'order_id', updated_order_id, 'delivery_status', _new_status);
END;
$function$;
REVOKE ALL ON FUNCTION public.update_driver_order_status(uuid, uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.update_driver_order_status(uuid, uuid, text) TO service_role;