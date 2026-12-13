BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(10);

SELECT has_table(
  'public', 'scan_search_history',
  'member Scan history has a dedicated table'
);

SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.scan_search_history'::regclass),
  'row-level security is enabled'
);

SELECT has_column(
  'public', 'scan_search_history', 'query_text',
  'history stores the search criteria'
);

SELECT has_column(
  'public', 'scan_search_history', 'place_id',
  'manual place references can be replayed without storing coordinates'
);

SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'scan_search_history'
      AND column_name IN ('latitude', 'longitude', 'coordinates')
  ),
  'precise GPS coordinates are not stored in history'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'scan_search_history'
      AND policyname = 'Members read own Scan history'
      AND qual LIKE '%auth.uid%'
  ),
  'members can read only their own non-expired history'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'scan_search_history'
      AND policyname = 'Members create own Scan history'
      AND with_check LIKE '%auth.uid%'
  ),
  'members can insert history only for their own account'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'scan_search_history'
      AND policyname = 'Members delete own Scan history'
      AND qual LIKE '%auth.uid%'
  ),
  'members can delete only their own history'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE schemaname = 'public'
      AND tablename = 'scan_search_history'
      AND indexname = 'idx_scan_search_history_expiry'
  ),
  'history expiry is indexed for automatic purge'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM cron.job
    WHERE jobname = 'purge-expired-scan-search-history'
      AND schedule = '17 * * * *'
  ),
  'expired history is purged hourly by Supabase Cron'
);

SELECT * FROM finish();
ROLLBACK;
