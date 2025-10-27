import { Handlers, PageProps } from "$fresh/server.ts";
import { getClasses, createClass } from "../models/classes.ts";

export const handler: Handlers = {
  async GET(_, ctx) {
    const classes = await getClasses();
    return ctx.render({ classes });
  },

  async POST(req) {
    const form = await req.formData();
    const name = String(form.get("name") ?? "").trim();
    const trainer = String(form.get("trainer") ?? "").trim();
    const capacity_raw = String(form.get("capacity") ?? "").trim();
    const capacity = capacity_raw === "" ? null : Number(capacity_raw);
    const schedule_raw = String(form.get("schedule") ?? "").trim();
    const schedule = schedule_raw === "" ? null : schedule_raw; // expect ISO datetime-local value

    if (!name) {
      return new Response("El nombre de la clase es requerido", { status: 400 });
    }

    await createClass({ name, trainer: trainer || null, capacity, schedule });
    return Response.redirect("/classes", 303);
  }
};

export default function ClassesPage(props: PageProps) {
  const classes = (props.data?.classes ?? []) as Array<Record<string, unknown>>;

  return (
    <>  
      <head>
        <title>Clases - Gimnasio</title>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
        <header>
          <h1>Clases</h1>
          <nav>
            <a href="/">Dashboard</a> | <a href="/members">Miembros</a> | <a href="/login">Salir</a>
          </nav>
        </header>

        <section style={{ marginTop: 20 }}>
          <h2>Crear clase</h2>
          <form method="post" action="/classes">
            <div>
              <label>Nombre: <input name="name" required /></label>
            </div>
            <div>
              <label>Entrenador: <input name="trainer" /></label>
            </div>
            <div>
              <label>Capacidad: <input name="capacity" type="number" min={1} /></label>
            </div>
            <div>
              <label>Horario: <input name="schedule" type="datetime-local" /></label>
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
                <th>Nombre</th>
                <th>Entrenador</th>
                <th>Capacidad</th>
                <th>Horario</th>
                <th>Creado</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((c) => (
                <tr key={String(c.id)}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.trainer}</td>
                  <td>{c.capacity}</td>
                  <td>{c.schedule}</td>
                  <td>{c.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </body>
    </>
  );
}