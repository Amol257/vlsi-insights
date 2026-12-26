-- ============================================================================
-- VLSI Insights: Supabase Row-Level Security (RLS) for public.site_content
-- Run this in Supabase Dashboard -> SQL Editor to enforce server-side admin
-- write protection so anonymous visitors can read CMS content but never edit.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.site_content (
  content_key TEXT PRIMARY KEY,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Remove any overly permissive legacy policies
DROP POLICY IF EXISTS "Public read site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admin read admin_emails" ON public.site_content;
DROP POLICY IF EXISTS "Admin write site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admin insert site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admin update site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admin delete site_content" ON public.site_content;

-- Helper predicate: verified email belongs to master admins or admin_emails list
-- (Must be created before any RLS policy that references it)
CREATE OR REPLACE FUNCTION public.is_vlsi_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    auth.role() = 'authenticated'
    AND lower(COALESCE(auth.jwt() ->> 'email', '')) <> ''
    AND (
      lower(auth.jwt() ->> 'email') IN (
        'vlsiinsights9@gmail.com',
        'amol.singhal25@gmail.com'
      )
      OR EXISTS (
        SELECT 1
        FROM public.site_content sc
        WHERE sc.content_key = 'admin_emails'
          AND sc.payload ? lower(auth.jwt() ->> 'email')
      )
    );
$$;

-- 1. Anyone (anon + authenticated) can read public site content (excluding admin_emails)
CREATE POLICY "Public read site_content"
  ON public.site_content
  FOR SELECT
  TO anon, authenticated
  USING (content_key <> 'admin_emails');

-- 1b. Only authenticated, verified admins may read the admin_emails row
CREATE POLICY "Admin read admin_emails"
  ON public.site_content
  FOR SELECT
  TO authenticated
  USING (content_key = 'admin_emails' AND public.is_vlsi_admin());

-- 2. Only authenticated, verified VLSI Insights admins may write
CREATE POLICY "Admin insert site_content"
  ON public.site_content
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_vlsi_admin());

CREATE POLICY "Admin update site_content"
  ON public.site_content
  FOR UPDATE
  TO authenticated
  USING (public.is_vlsi_admin())
  WITH CHECK (public.is_vlsi_admin());

CREATE POLICY "Admin delete site_content"
  ON public.site_content
  FOR DELETE
  TO authenticated
  USING (public.is_vlsi_admin());
