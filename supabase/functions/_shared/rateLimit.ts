import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { buildCorsHeaders } from "./cors.ts";

// In-memory fallback rate limiter (used only if durable RPC env/service is unavailable)
interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const key = identifier;
  const entry = rateLimitStore.get(key);

  if (rateLimitStore.size > 1000) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (v.resetAt < now) {
        rateLimitStore.delete(k);
      }
    }
  }

  if (!entry || entry.resetAt < now) {
    const resetAt = now + config.windowMs;
    rateLimitStore.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: config.maxRequests - 1, resetAt };
  }

  if (entry.count >= config.maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: config.maxRequests - entry.count, resetAt: entry.resetAt };
}

/**
 * Durable PostgreSQL-backed rate limiter via public.check_edge_rate_limit RPC.
 * Falls back to the in-memory store if database credentials or RPC are unavailable.
 */
export async function checkDurableRateLimit(
  identifier: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) {
    return checkRateLimit(identifier, config);
  }

  try {
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const windowSeconds = Math.max(1, Math.ceil(config.windowMs / 1000));
    const { data, error } = await client.rpc("check_edge_rate_limit", {
      p_bucket_key: identifier,
      p_max_requests: config.maxRequests,
      p_window_seconds: windowSeconds,
    });
    if (error || !Array.isArray(data) || data.length === 0) {
      return checkRateLimit(identifier, config);
    }
    const row = data[0] as { allowed?: boolean; remaining?: number; reset_at?: string };
    return {
      allowed: Boolean(row.allowed),
      remaining: typeof row.remaining === "number" ? row.remaining : 0,
      resetAt: row.reset_at ? new Date(row.reset_at).getTime() : Date.now() + config.windowMs,
    };
  } catch {
    return checkRateLimit(identifier, config);
  }
}

export function getClientIP(req: Request): string {
  const cfConnectingIP = req.headers.get("cf-connecting-ip");
  if (cfConnectingIP) {
    return cfConnectingIP;
  }

  const realIP = req.headers.get("x-real-ip");
  if (realIP) {
    return realIP;
  }

  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",").pop()?.trim() || "unknown";
  }

  return "unknown";
}

export function rateLimitResponse(resetAt: number, req?: Request): Response {
  const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  const corsHeaders = req
    ? buildCorsHeaders(req)
    : { "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };

  return new Response(
    JSON.stringify({ error: "Too many requests. Please try again later." }),
    {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": String(retryAfter),
        ...corsHeaders,
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "X-XSS-Protection": "1; mode=block",
        "Content-Security-Policy": "default-src 'none'",
      },
    }
  );
}
