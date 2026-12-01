-- ============================================================================
-- VLSI Insights Website CMS Table: site_content
-- Stores admin-editable Programs, Written Testimonials, About Me, and About Company.
-- Run this once in Supabase Dashboard SQL Editor:
-- https://supabase.com/dashboard/project/riipijrgucqigndcjwre/sql
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.site_content (
  content_key TEXT PRIMARY KEY,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Anyone visiting vlsiinsights.com can read published site content
DROP POLICY IF EXISTS "Public read site_content" ON public.site_content;
CREATE POLICY "Public read site_content"
ON public.site_content
FOR SELECT
TO anon, authenticated
USING (true);

-- Authorized platform administrators (authenticated via Supabase) can insert/update/delete
DROP POLICY IF EXISTS "Admins manage site_content" ON public.site_content;
CREATE POLICY "Admins manage site_content"
ON public.site_content
FOR ALL
TO authenticated
USING (
  lower(coalesce(auth.jwt() ->> 'email', '')) IN (
    'amol.singhal25@gmail.com',
    'vlsiinsights9@gmail.com'
  )
)
WITH CHECK (
  lower(coalesce(auth.jwt() ->> 'email', '')) IN (
    'amol.singhal25@gmail.com',
    'vlsiinsights9@gmail.com'
  )
);

-- Service role full access
DROP POLICY IF EXISTS "Service role manages site_content" ON public.site_content;
CREATE POLICY "Service role manages site_content"
ON public.site_content
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);
