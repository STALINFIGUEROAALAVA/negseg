import { setCookie, getCookies, deleteCookie } from "$std/http/cookie.ts";
import { v4 } from "$std/uuid/mod.ts";

const SESSION_COOKIE = Deno.env.get("SESSION_COOKIE_NAME") ?? "gym_session";
const COOKIE_SECURE = (Deno.env.get("COOKIE_SECURE") ?? "false") === "true";

// Sesión en memoria simple (solo para ejemplo / dev)
const sessions = new Map<string, { createdAt: number, data?: Record<string, unknown> }>();

export function createSessionHeaders(headers: Headers, data: Record<string, unknown> = {}) {
  const id = v4.generate();
  sessions.set(id, { createdAt: Date.now(), data });
  setCookie(headers, {
    name: SESSION_COOKIE,
    value: id,
    httpOnly: true,
    sameSite: "Lax",
    path: "/",
    secure: COOKIE_SECURE,
  });
  return id;
}

export function isValidSession(request: Request) {
  const cookies = getCookies(request.headers);
  const sid = cookies[SESSION_COOKIE];
  if (!sid) return false;
  return sessions.has(sid);
}

export function getSessionData(request: Request) {
  const cookies = getCookies(request.headers);
  const sid = cookies[SESSION_COOKIE];
  if (!sid) return null;
  const s = sessions.get(sid);
  return s?.data ?? null;
}

export function destroySession(headers: Headers, request?: Request) {
  const cookies = request ? getCookies(request.headers) : {};
  const sid = cookies[SESSION_COOKIE];
  if (sid) sessions.delete(sid);
  deleteCookie(headers, SESSION_COOKIE, { path: "/" });
}