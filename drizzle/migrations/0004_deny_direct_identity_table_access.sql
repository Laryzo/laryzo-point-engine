CREATE POLICY "No direct identity verification access"
  ON public.customer_identity_verifications
  FOR ALL TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY "No direct driver application access"
  ON public.driver_applications
  FOR ALL TO anon, authenticated
  USING (false)
  WITH CHECK (false);