-- ============================================================================
-- CurlyMath LMS — Supabase Lockdown & Plaintext Student Table Decommission (U3 / A1)
-- ============================================================================
-- Authentication, rosters, password hashing (scrypt), submissions, and curriculum
-- are now 100% unified under Firebase Cloud Functions (`authG1`, `registerStudent`, `lmsApi`)
-- and Cloud Firestore (`redbook-math-lms`).
--
-- Run this script in the Supabase SQL Editor (`agcmetuneycqzhvshmoe`) right when
-- deploying `mathlab-lms` and `Redbook/functions`.
-- ============================================================================

BEGIN;

-- 1. Enable Row Level Security (RLS) across all LMS tables
ALTER TABLE IF EXISTS public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.students FORCE ROW LEVEL SECURITY;

ALTER TABLE IF EXISTS public.activity_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.activity_submissions FORCE ROW LEVEL SECURITY;

ALTER TABLE IF EXISTS public.progress_checklist ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.progress_checklist FORCE ROW LEVEL SECURITY;

ALTER TABLE IF EXISTS public.registered_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.registered_activities FORCE ROW LEVEL SECURITY;

-- 2. Drop all legacy anonymous / public policies on every table
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('students', 'activity_submissions', 'progress_checklist', 'registered_activities')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', pol.policyname, pol.schemaname, pol.tablename);
  END LOOP;
END $$;

-- 3. Revoke anon & authenticated privileges on plaintext `students` table and wipe legacy plaintext passwords
REVOKE ALL ON TABLE public.students FROM anon, authenticated;
UPDATE public.students SET password = NULL WHERE password IS NOT NULL;
TRUNCATE TABLE public.students;

-- 4. Revoke direct anonymous write access on legacy tables (no policies = default deny for anon/authenticated)
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.activity_submissions FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.progress_checklist FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.registered_activities FROM anon, authenticated;
REVOKE SELECT ON TABLE public.activity_submissions FROM anon, authenticated;

COMMIT;
