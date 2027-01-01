/**
 * Hash a client IP address with SHA-256 so raw IPs are never logged or stored (POPIA).
 */
export async function hashClientIP(ip: string): Promise<string> {
  const normalized = (ip || "unknown").trim().toLowerCase();
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(normalized),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}
