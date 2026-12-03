CREATE TABLE public.customer_identity_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL UNIQUE REFERENCES public.customers(id) ON DELETE CASCADE,
  legal_name text NOT NULL,
  national_id text NOT NULL,
  ktp_path text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_notes text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE public.customer_identity_verifications FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.customer_identity_verifications TO service_role;
ALTER TABLE public.customer_identity_verifications ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.driver_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL UNIQUE REFERENCES public.customers(id) ON DELETE CASCADE,
  legal_name text NOT NULL,
  national_id text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  sim_type text NOT NULL,
  sim_number text NOT NULL,
  sim_expiry date NOT NULL,
  sim_path text NOT NULL,
  vehicle_type text NOT NULL CHECK (vehicle_type IN ('Motor', 'Mobil')),
  vehicle_make text NOT NULL,
  vehicle_model text NOT NULL,
  vehicle_year integer NOT NULL,
  vehicle_plate text NOT NULL,
  stnk_number text NOT NULL,
  stnk_expiry date NOT NULL,
  stnk_path text NOT NULL,
  vehicle_photo_path text NOT NULL,
  selfie_path text NOT NULL,
  ktp_path text NOT NULL,
  skck_number text NOT NULL,
  skck_expiry date NOT NULL,
  skck_path text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_notes text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE public.driver_applications FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.driver_applications TO service_role;
ALTER TABLE public.driver_applications ENABLE ROW LEVEL SECURITY;

CREATE INDEX driver_applications_status_submitted_at_idx
  ON public.driver_applications (status, submitted_at ASC);
CREATE INDEX customer_identity_verifications_status_submitted_at_idx
  ON public.customer_identity_verifications (status, submitted_at ASC);

CREATE POLICY "Identity document owner can read own files"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'identity-documents'
    AND (storage.foldername(name))[2] = (select public.get_current_customer_id())::text
  );
CREATE POLICY "Identity document owner can upload own files"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'identity-documents'
    AND (storage.foldername(name))[2] = (select public.get_current_customer_id())::text
  );

CREATE OR REPLACE FUNCTION public.spend_points_for_order(_order_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  o RECORD;
  caller uuid;
  rows_updated integer;
BEGIN
  caller := public.get_current_customer_id();
  IF caller IS NULL THEN
    RAISE EXCEPTION 'unauthorized';
  END IF;

  SELECT * INTO o FROM public.orders WHERE id = _order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'order_not_found';
  END IF;
  IF o.customer_id IS DISTINCT FROM caller THEN
    RAISE EXCEPTION 'forbidden';
  END IF;
  IF o.order_type = 'ppob' THEN
    RAISE EXCEPTION 'invalid_order_type';
  END IF;

  IF o.order_type IN ('food', 'product')
     AND COALESCE(o.points_used, 0) > 0
     AND NOT EXISTS (
       SELECT 1
       FROM public.customer_identity_verifications v
       WHERE v.customer_id = caller
         AND v.status = 'approved'
     ) THEN
    RAISE EXCEPTION 'full_service_verification_required';
  END IF;

  IF o.points_debited_at IS NOT NULL THEN
    RETURN true;
  END IF;

  IF COALESCE(o.points_used, 0) <= 0 THEN
    UPDATE public.orders SET points_debited_at = now() WHERE id = _order_id;
    RETURN true;
  END IF;

  UPDATE public.customers
  SET points = COALESCE(points, 0) - o.points_used,
      updated_at = now()
  WHERE id = caller
    AND (points_blocked IS NULL OR points_blocked = false)
    AND COALESCE(points, 0) >= o.points_used;

  GET DIAGNOSTICS rows_updated = ROW_COUNT;
  IF rows_updated = 0 THEN
    RETURN false;
  END IF;

  UPDATE public.orders SET points_debited_at = now() WHERE id = _order_id;
  RETURN true;
END;
$function$;

REVOKE ALL ON FUNCTION public.spend_points_for_order(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.spend_points_for_order(uuid) TO authenticated, service_role;