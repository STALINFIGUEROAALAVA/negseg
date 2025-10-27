import { config } from "$std/dotenv/mod.ts";
import { hash } from "bcrypt";
import { pool } from "../db.ts";

const env = await config();
const DB = Deno.env.get("DATABASE_URL") ?? env.DATABASE_URL;
if (!DB) throw new Error("DATABASE_URL no definido");

const ADMIN_USERNAME = Deno.env.get("ADMIN_USERNAME") ?? env.ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = Deno.env.get("ADMIN_PASSWORD") ?? env.ADMIN_PASSWORD ?? "admin123";

if (!ADMIN_PASSWORD) {
  console.error("ADMIN_PASSWORD no definido en .env o variables de entorno");
  Deno.exit(1);
}

const passwordHash = await hash(ADMIN_PASSWORD);

// Conectar y crear admin si no existe
const client = await pool.connect();
try {
  const exists = await client.queryObject<{ count: string }>(
    "SELECT COUNT(*)::text as count FROM admins WHERE username = $1",
    [ADMIN_USERNAME]
  );
  const count = Number((exists.rows[0] as any).count);
  if (count > 0) {
    console.log(`Usuario admin '${ADMIN_USERNAME}' ya existe. No se crea de nuevo.`);
  } else {
    await client.queryObject(
      "INSERT INTO admins (username, password_hash) VALUES ($1, $2)",
      [ADMIN_USERNAME, passwordHash]
    );
    console.log(`Admin '${ADMIN_USERNAME}' creado correctamente.`);
  }
} finally {
  client.release();
}