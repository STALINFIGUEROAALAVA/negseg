import { Handlers, PageProps } from "$fresh/server.ts";
import { getMemberships, createMembership } from "../models/membership.ts";
import { getMembers } from "../models/member.ts";

export const handler: Handlers = {
  async GET(_, ctx) {
    const memberships = await getMemberships();
    const members = await getMembers();
    return ctx.render({ memberships, members });
  },

  async POST(req) {
    const form = await req.formData();
    const member_id = Number(form.get("member_id"));
    const type = String(form.get("type") ?? "").trim();
    const start_date = String(form.get("start_date") ?? "").trim();
    const end_date_raw = String(form.get("end_date") ?? "").trim();
    const end_date = end_date_raw === "" ? null : end_date_raw;
    const price_raw = String(form.get("price") ?? "").trim();
    const price = price_raw === "" ? null : Number(price_raw);

    if (!member_id || !type || !start_date) {
      return new Response("member_id, type y start_date son requeridos", { status: 400 });
    }

    await createMembership({ member_id, type, start_date, end_date, price });
    return Response.redirect("/memberships", 303);
  }
};

export default function MembershipsPage(props: PageProps) {
  const memberships = (props.data?.memberships ?? []) as Array<Record<string, unknown>>;
  const members = (props.data?.members ?? []) as Array<Record<string, unknown>>;

  return (
    <>  
      <head>
        <title>Membresías - Gimnasio</title>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
        <header>
          <h1>Membresías</h1>
          <nav>
            <a href="/">Dashboard</a> | <a href="/members">Miembros</a> | <a href="/classes">Clases</a> | <a href="/login">Salir</a>
          </nav>
        </header>

        <section style={{ marginTop: 20 }}>
          <h2>Crear membresía</h2>
          <form method="post" action="/memberships">
            <div>
              <label>Miembro:
                <select name="member_id" required>
                  <option value="">-- seleccionar --</option>
                  {members.map((m) => (
                    <option value={String(m.id)} key={String(m.id)}>{m.first_name} {m.last_name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <label>Tipo: <input name="type" required /></label>
            </div>
            <div>
              <label>Inicio: <input name="start_date" type="date" required /></label>
            </div>
            <div>
              <label>Fin: <input name="end_date" type="date" /></label>
            </div>
            <div>
              <label>Precio: <input name="price" type="number" step="0.01" /></label>
            </div>
            <div style={{ marginTop: 8 }}>
              <button type="submit">Crear</button>
            </div>
          </form>
        </section>

        <section style={{ marginTop: 20 }}>
          <h2>Listado</h2>
          <table border={1} cellPadding={6}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Miembro</th>
                <th>Tipo</th>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Precio</th>
                <th>Creado</th>
              </tr>
            </thead>
            <tbody>
              {memberships.map((m) => (
                <tr key={String(m.id)}>
                  <td>{m.id}</td>
                  <td>{m.member_first_name} {m.member_last_name}</td>
                  <td>{m.type}</td>
                  <td>{m.start_date}</td>
                  <td>{m.end_date ?? ""}</td>
                  <td>{m.price ?? ""}</td>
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