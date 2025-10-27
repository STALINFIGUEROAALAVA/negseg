import { PageProps } from "$fresh/server.ts";

export default function Dashboard(_: PageProps) {
  return (
    <>  
      <head>
        <title>Dashboard - Gimnasio</title>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "20px" }}>
        <header>
          <h1>Panel de administración</h1>
          <nav>
            <a href="/members">Miembros</a> | <a href="/memberships">Membresías</a> | <a href="/classes">Clases</a> | <a href="/attendance">Asistencias</a> | <a href="/login">Salir</a>
          </nav>
        </header>
        <section style={{ marginTop: "20px" }}>
          <p>Bienvenido al sistema de administración del gimnasio. Desde aquí podrás gestionar miembros, membresías, clases y más.</p>
        </section>
      </body>
    </>
  );
}