BEGIN;

CREATE TABLE IF NOT EXISTS public.scan_search_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  query_text text NOT NULL CHECK (char_length(btrim(query_text)) BETWEEN 1 AND 160),
  category text,
  radius_km numeric(4,2) NOT NULL CHECK (radius_km BETWEEN 1 AND 2),
  location_mode text NOT NULL CHECK (location_mode IN ('gps', 'manual_place')),
  place_id text,
  place_name text,
  place_address text,
  result_count integer NOT NULL CHECK (result_count >= 0),
  searched_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '3 days'),
  CONSTRAINT scan_history_manual_place_metadata CHECK (
    (location_mode = 'gps' AND place_id IS NULL AND place_name IS NULL AND place_address IS NULL)
    OR
    (location_mode = 'manual_place' AND place_id IS NOT NULL AND place_name IS NOT NULL AND place_address IS NOT NULL)
  ),
  CONSTRAINT scan_history_expiry_window CHECK (
    expires_at > searched_at AND expires_at <= searched_at + interval '3 days'
  )
);

CREATE INDEX IF NOT EXISTS idx_scan_search_history_owner_recent
  ON public.scan_search_history (user_id, searched_at DESC);

CREATE INDEX IF NOT EXISTS idx_scan_search_history_expiry
  ON public.scan_search_history (expires_at);

ALTER TABLE public.scan_search_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Members read own Scan history" ON public.scan_search_history;
CREATE POLICY "Members read own Scan history"
  ON public.scan_search_history FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) AND expires_at > now());

DROP POLICY IF EXISTS "Members create own Scan history" ON public.scan_search_history;
CREATE POLICY "Members create own Scan history"
  ON public.scan_search_history FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND searched_at <= now() + interval '1 minute'
    AND searched_at >= now() - interval '3 days'
    AND expires_at > now()
    AND expires_at <= now() + interval '3 days'
  );

DROP POLICY IF EXISTS "Members delete own Scan history" ON public.scan_search_history;
CREATE POLICY "Members delete own Scan history"
  ON public.scan_search_history FOR DELETE TO authenticated
  USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON public.scan_search_history FROM PUBLIC, anon;
GRANT SELECT, INSERT, DELETE ON public.scan_search_history TO authenticated;

-- Opportunistic cleanup keeps the table bounded even when scheduled jobs are unavailable.
CREATE OR REPLACE FUNCTION public.purge_expired_scan_search_history()
RETURNS bigint
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, public
AS $$
DECLARE
  removed_count bigint;
BEGIN
  DELETE FROM public.scan_search_history WHERE expires_at <= now();
  GET DIAGNOSTICS removed_count = ROW_COUNT;
  RETURN removed_count;
END;
$$;

REVOKE ALL ON FUNCTION public.purge_expired_scan_search_history() FROM PUBLIC, anon, authenticated;

-- Schedule physical deletion when pg_cron is installed; RLS also hides expired rows immediately.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.unschedule('purge-expired-scan-search-history')
      WHERE EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'purge-expired-scan-search-history');
    PERFORM cron.schedule(
      'purge-expired-scan-search-history',
      '17 * * * *',
      'DELETE FROM public.scan_search_history WHERE expires_at <= now();'
    );
  END IF;
END;
$$;

COMMIT;
