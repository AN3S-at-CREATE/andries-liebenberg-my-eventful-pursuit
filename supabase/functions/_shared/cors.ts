const DEFAULT_ALLOWED_ORIGINS = [
  "https://an3s.info",
  "https://www.an3s.info",
  "http://localhost:8080",
];

const ALLOW_HEADERS = "authorization, x-client-info, apikey, content-type";
const ALLOW_METHODS = "POST, OPTIONS";

export function getAllowedOrigins(): string[] {
  const configured = Deno.env.get("ALLOWED_ORIGINS") ?? "";
  const extra = configured
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]));
}

export function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return true; // Non-browser / server-to-server requests without Origin
  return getAllowedOrigins().includes(origin);
}

export function buildCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin");
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": ALLOW_HEADERS,
    "Access-Control-Allow-Methods": ALLOW_METHODS,
    "Vary": "Origin",
  };
  if (origin && getAllowedOrigins().includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

export function rejectDisallowedOrigin(req: Request): Response | null {
  const origin = req.headers.get("origin");
  if (origin && !getAllowedOrigins().includes(origin)) {
    return new Response(JSON.stringify({ error: "Origin not allowed" }), {
      status: 403,
      headers: {
        "Content-Type": "application/json",
        "Vary": "Origin",
      },
    });
  }
  return null;
}
