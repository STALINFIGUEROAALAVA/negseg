import { queryObject } from "../db.ts";

export interface Member {
  id?: number;
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  notes?: string;
  created_at?: string;
}

export async function getMembers(): Promise<Member[]> {
  const res = await queryObject<Member>("SELECT * FROM members ORDER BY created_at DESC");
  return res.rows as Member[];
}

export async function getMemberById(id: number): Promise<Member | null> {
  const res = await queryObject<Member>("SELECT * FROM members WHERE id = $1", [id]);
  return res.rows.length ? (res.rows[0] as Member) : null;
}

export async function createMember(m: Member): Promise<number | null> {
  const res = await queryObject<{ id: number }>(
    `INSERT INTO members (first_name, last_name, email, phone, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [m.first_name, m.last_name, m.email ?? null, m.phone ?? null, m.notes ?? null]
  );
  if (res.rows.length) return (res.rows[0] as any).id;
  return null;
}