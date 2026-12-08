// lib/admin.ts
import { timingSafeEqual } from "crypto";

// Best-effort, per-instance rate limit for admin-code attempts.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, { count: number; resetAt: number }>();

function clientKey(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export type AdminCheck =
  | { ok: true }
  | { ok: false; status: 401 | 429 | 500; error: string };

/**
 * Checks an admin code against ADMIN_EVENT_CODE using a constant-time compare.
 * The code can come from the request body or the `x-admin-code` header.
 */
export function checkAdminCode(req: Request, code: unknown): AdminCheck {
  const secret = process.env.ADMIN_EVENT_CODE;
  if (!secret) {
    return { ok: false, status: 500, error: "Admin access is not configured" };
  }

  const key = clientKey(req);
  const now = Date.now();
  const entry = failures.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_FAILURES) {
    return { ok: false, status: 429, error: "Too many attempts. Try again later." };
  }

  const provided =
    typeof code === "string" && code
      ? code
      : req.headers.get("x-admin-code") ?? "";

  const a = Buffer.from(provided);
  const b = Buffer.from(secret);
  const match = a.length === b.length && timingSafeEqual(a, b);

  if (!match) {
    if (!entry || entry.resetAt <= now) {
      failures.set(key, { count: 1, resetAt: now + WINDOW_MS });
    } else {
      entry.count += 1;
    }
    return { ok: false, status: 401, error: "Not authorized" };
  }

  failures.delete(key);
  return { ok: true };
}
