import { MiddlewareHandlerContext } from "$fresh/server.ts";
import { isValidSession } from "../utils/session.ts";

export async function handler(context: MiddlewareHandlerContext) {
  const { request, next } = context;
  const url = new URL(request.url);

  // Rutas públicas
  if (
    url.pathname.startsWith("/login") ||
    url.pathname.startsWith("/static") ||
    url.pathname === "/_frsh" ||
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/api")
  ) {
    return await next();
  }

  // Requerir sesión
  if (!isValidSession(request)) {
    return Response.redirect(new URL("/login", request.url));
  }

  return await next();
}