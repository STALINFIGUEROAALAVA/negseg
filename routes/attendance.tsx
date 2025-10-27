import { Handlers, PageProps } from "$fresh/server.ts";
import { getAttendance, createAttendance } from "../models/attendance.ts";
import { getMembers } from "../models/member.ts";
import { getClasses } from "../models/classes.ts";

export const handler: Handlers = {
  async GET(_, ctx) {
    const attendance = await getAttendance(500);
    const members = await getMembers();
    const classes = await getClasses();
    return ctx.render({ attendance, members, classes });
  },

  async POST(req) {
    const form = await req.formData();
    const member_id = Number(form.get("member_id"));
    const class_id = Number(form.get("class_id"));

    if (!member_id || !class_id) {
      return new Response("member_id y class_id son requeridos", { status: 400 });
    }

    await createAttendance({ member_id, class_id });
    return Response.redirect("/attendance", 303);
  }
};

export default function AttendancePage(props: PageProps) {
  const attendance = (props.data?.attendance ?? []) as Array<Record<string, unknown>>;
  const members = (props.data?.members ?? []) as Array<Record<string, unknown>>;
  const classes = (props.data?.classes ?? []) as Array<Record<string, unknown>>;

  return (
    <>  
      <head>
        <title>Asistencias - Gimnasio</title>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
        <header>
          <h1>Asistencias</h1>
          <nav>
            <a href="/">Dashboard</a> | <a href="/members">Miembros</a> | <a href="/classes">Clases</a> | <a href="/login">Salir</a>
          </nav>
        </header>

        <section style={{ marginTop: 20 }}>
          <h2>Registrar asistencia</h2>
          <form method="post" action="/attendance">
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
              <label>Clase:
                <select name="class_id" required>
                  <option value="">-- seleccionar --</option>
                  {classes.map((c) => (
                    <option value={String(c.id)} key={String(c.id)}>{c.name} {c.schedule ? `(${c.schedule})` : ""}</option>
                  ))}
                </select>
              </label>
            </div>

            <div style={{ marginTop: 8 }}>
              <button type="submit">Registrar</button>
            </div>
          </form>
        </section>

        <section style={{ marginTop: 20 }}>
          <h2>Últimas asistencias</h2>
          <table border={1} cellPadding={6}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Miembro</th>
                <th>Clase</th>
                <th>Registrado en</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a) => (
                <tr key={String(a.id)}>
                  <td>{a.id}</td>
                  <td>{a.member_first_name} {a.member_last_name}</td>
                  <td>{a.class_name}</td>
                  <td>{a.attended_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </body>
    </>
  );
}