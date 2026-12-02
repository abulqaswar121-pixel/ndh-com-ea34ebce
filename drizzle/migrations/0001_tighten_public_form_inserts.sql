DROP POLICY IF EXISTS "anyone can apply" ON public.career_applications;
CREATE POLICY "anyone can apply" ON public.career_applications FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(full_name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 320
  AND length(btrim(role_applied)) BETWEEN 1 AND 200
  AND (portfolio_url IS NULL OR length(portfolio_url) <= 2000)
  AND (cover_letter IS NULL OR length(cover_letter) <= 10000)
  AND status = 'new'
);
DROP POLICY IF EXISTS "enquiries anyone can submit" ON public.enquiries;
CREATE POLICY "enquiries anyone can submit" ON public.enquiries FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(full_name)) BETWEEN 1 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 320
  AND (phone IS NULL OR length(phone) <= 50)
  AND (subject IS NULL OR length(subject) <= 300)
  AND length(btrim(message)) BETWEEN 1 AND 10000
  AND length(source) <= 100
  AND status = 'new'
);