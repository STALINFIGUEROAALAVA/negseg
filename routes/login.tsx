import { Handlers, PageProps } from "$fresh/server.ts";
import { compare } from "bcrypt";
import { getAdminByUsername } from "../models/admin.ts";
import { createSessionHeaders, destroySession } from "../utils/session.ts";

export const handler: Handlers = {
  async POST(req) {
    const form = await req.formData();
    const username = String(form.get("username") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const logout = String(form.get("logout") ?? "");
    const headers = new Headers();

    if (logout === "1") {
      destroySession(headers, req);
      headers.set("Location", "/login");
      return new Response(null, { status: 303, headers });
    }

    if (!username || !password) {
      const body = `<p>Username y password son requeridos</p><a href="/login">Volver</a>`;
      return new Response(body, { status: 400 });
    }

    const admin = await getAdminByUsername(username);
    if (!admin) {
      const body = `<p>Credenciales inválidas</p><a href="/login">Volver</a>`;
      return new Response(body, { status: 401 });
    }

    const ok = await compare(password, admin.password_hash);
    if (!ok) {
      const body = `<p>Credenciales inválidas</p><a href="/login">Volver</a>`;
      return new Response(body, { status: 401 });
    }

    // crear sesión
    createSessionHeaders(headers, { adminId: admin.id, username: admin.username });
    headers.set("Location", "/");
    return new Response(null, { status: 303, headers });
  }
};

export default function LoginPage(_: PageProps) {
  return (
    <>  
      <head>
        <title>Login - Gimnasio</title>
      </head>
      <body style={{ padding: "20px", fontFamily: "system-ui, sans-serif" }}>
        <main>
          <h1>Login administrador</h1>
          <form method="post" action="/login">
            <div>
              <label>Username: <input name="username" required /></label>
            </div>
            <div style={{ marginTop: 8 }}>
              <label>Contraseña: <input name="password" type="password" required /></label>
            </div>
            <div style={{ marginTop: 8 }}>
              <button type="submit">Ingresar</button>
            </div>
          </form>
        </main>
      </body>
    </>
  );
}