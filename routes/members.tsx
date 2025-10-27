import { Handlers, PageProps } from "$fresh/server.ts";
import { getMembers, createMember } from "../models/member.ts";

export const handler: Handlers = {
  async GET(_, ctx) {
    const members = await getMembers();
    return ctx.render({ members });
  },

  async POST(req) {
    const form = await req.formData();
    const first_name = String(form.get("first_name") ?? "").trim();
    const last_name = String(form.get("last_name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const notes = String(form.get("notes") ?? "").trim();

    if (!first_name || !last_name) {
      return new Response("Nombre y apellido son requeridos", { status: 400 });
    }

    await createMember({ first_name, last_name, email, phone, notes });
    return Response.redirect("/members", 303);
  }
};

export default function MembersPage(props: PageProps) {
  const members = (props.data?.members ?? []) as Array<Record<string, unknown>>;
  return (
    <>  
      <head>
        <title>Miembros - Gimnasio</title>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "20px" }}>
        <header>
          <h1>Miembros</h1>
          <nav>
            <a href="/">Dashboard</a> | <a href="/memberships">Membresías</a> | <a href="/login">Salir</a>
          </nav>
        </header>

        <section style={{ marginTop: "20px" }}>
          <h2>Crear miembro</h2>
          <form method="post" action="/members">
            <div>
              <label>Nombre: <input name="first_name" required /></label>
            </div>
            <div>
              <label>Apellido: <input name="last_name" required /></label>
            </div>
            <div>
              <label>Email: <input name="email" type="email" /></label>
            </div>
            <div>
              <label>Teléfono: <input name="phone" /></label>
            </div>
            <div>
              <label>Notas: <textarea name="notes"></textarea></label>
            </div>
            <div style={{ marginTop: 8 }}>
              <button type="submit">Crear</button>
            </div>
          </form>
        </section>

        <section style={{ marginTop: "20px" }}>
          <h2>Listado</h2>
          <table border={1} cellPadding={6}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Creado</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={String(m.id)}>
                  <td>{m.id}</td>
                  <td>{m.first_name} {m.last_name}</td>
                  <td>{m.email}</td>
                  <td>{m.phone}</td>
                  <td>{m.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </body>
    </>
  );
}