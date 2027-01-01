-- Durable PostgreSQL-backed rate limiter for Supabase Edge Functions.
-- Mirrors the ai_lab_usage service-only pattern (no anon/authenticated access).

CREATE TABLE IF NOT EXISTS public.edge_rate_limits (
  bucket_key text PRIMARY KEY,
  window_start timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 0
);

ALTER TABLE public.edge_rate_limits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.edge_rate_limits FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.edge_rate_limits TO service_role;

CREATE OR REPLACE FUNCTION public.check_edge_rate_limit(
  p_bucket_key text,
  p_max_requests integer,
  p_window_seconds integer
)
RETURNS TABLE(allowed boolean, remaining integer, reset_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now timestamptz := now();
  v_entry public.edge_rate_limits%ROWTYPE;
  v_new_reset timestamptz;
BEGIN
  IF p_max_requests < 1 OR p_window_seconds < 1 THEN
    RAISE EXCEPTION 'Invalid rate limit configuration';
  END IF;

  INSERT INTO public.edge_rate_limits AS rl (bucket_key, window_start, request_count)
  VALUES (p_bucket_key, v_now, 1)
  ON CONFLICT (bucket_key) DO UPDATE
  SET
    window_start = CASE
      WHEN rl.window_start + make_interval(secs => p_window_seconds) <= v_now THEN v_now
      ELSE rl.window_start
    END,
    request_count = CASE
      WHEN rl.window_start + make_interval(secs => p_window_seconds) <= v_now THEN 1
      ELSE rl.request_count + 1
    END
  RETURNING * INTO v_entry;

  v_new_reset := v_entry.window_start + make_interval(secs => p_window_seconds);

  RETURN QUERY SELECT
    (v_entry.request_count <= p_max_requests) AS allowed,
    GREATEST(p_max_requests - v_entry.request_count, 0) AS remaining,
    v_new_reset AS reset_at;
END;
$$;

REVOKE ALL ON FUNCTION public.check_edge_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_edge_rate_limit(text, integer, integer) TO service_role;
