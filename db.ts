import { Pool } from "postgres";
import { config } from "$std/dotenv/mod.ts";

const env = await config();
const DATABASE_URL = Deno.env.get("DATABASE_URL") ?? env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL no está definido en variables de entorno.");
}

const POOL_CONNECTIONS = 5;
export const pool = new Pool(DATABASE_URL, POOL_CONNECTIONS, true);

export async function queryObject<T = unknown>(sql: string, params: Array<unknown> = []) {
  const client = await pool.connect();
  try {
    const result = await client.queryObject<T>({ text: sql, args: params });
    return result;
  } finally {
    client.release();
  }
}

export async function queryArray(sql: string, params: Array<unknown> = []) {
  const client = await pool.connect();
  try {
    const result = await client.queryArray({ text: sql, args: params });
    return result;
  } finally {
    client.release();
  }
}