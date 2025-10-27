import { queryObject } from "../db.ts";

export interface Admin {
  id?: number;
  username: string;
  password_hash: string;
  created_at?: string;
}

export async function getAdminByUsername(username: string): Promise<Admin | null> {
  const res = await queryObject<Admin>(`SELECT * FROM admins WHERE username = $1`, [username]);
  return res.rows.length ? (res.rows[0] as Admin) : null;
}