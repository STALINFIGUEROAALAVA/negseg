import { queryObject } from "../db.ts";

export interface Membership {
  id?: number;
  member_id: number;
  type: string;
  start_date: string; // ISO date YYYY-MM-DD
  end_date?: string | null;
  price?: number | null;
  created_at?: string;
  member_first_name?: string;
  member_last_name?: string;
}

export async function getMemberships(): Promise<Membership[]> {
  const res = await queryObject<Membership>(`
    SELECT m.*, mem.first_name AS member_first_name, mem.last_name AS member_last_name
    FROM memberships m
    LEFT JOIN members mem ON mem.id = m.member_id
    ORDER BY m.created_at DESC
  `);
  return res.rows as Membership[];
}

export async function getMembershipsByMember(memberId: number): Promise<Membership[]> {
  const res = await queryObject<Membership>(
    `SELECT * FROM memberships WHERE member_id = $1 ORDER BY created_at DESC`,
    [memberId]
  );
  return res.rows as Membership[];
}

export async function getMembershipById(id: number): Promise<Membership | null> {
  const res = await queryObject<Membership>(`SELECT * FROM memberships WHERE id = $1`, [id]);
  return res.rows.length ? (res.rows[0] as Membership) : null;
}

export async function createMembership(m: Membership): Promise<number | null> {
  const res = await queryObject<{ id: number }>(
    `INSERT INTO memberships (member_id, type, start_date, end_date, price)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [m.member_id, m.type, m.start_date, m.end_date ?? null, m.price ?? null]
  );
  if (res.rows.length) return (res.rows[0] as any).id;
  return null;
}

export async function deleteMembership(id: number): Promise<void> {
  await queryObject(`DELETE FROM memberships WHERE id = $1`, [id]);
}