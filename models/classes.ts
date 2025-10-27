import { queryObject } from "../db.ts";

export interface GymClass {
  id?: number;
  name: string;
  trainer?: string | null;
  capacity?: number | null;
  schedule?: string | null; // ISO timestamp
  created_at?: string;
}

export async function getClasses(): Promise<GymClass[]> {
  const res = await queryObject<GymClass>(`SELECT * FROM classes ORDER BY schedule NULLS LAST, created_at DESC`);
  return res.rows as GymClass[];
}

export async function getClassById(id: number): Promise<GymClass | null> {
  const res = await queryObject<GymClass>(`SELECT * FROM classes WHERE id = $1`, [id]);
  return res.rows.length ? (res.rows[0] as GymClass) : null;
}

export async function createClass(c: GymClass): Promise<number | null> {
  const res = await queryObject<{ id: number }>(
    `INSERT INTO classes (name, trainer, capacity, schedule)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [c.name, c.trainer ?? null, c.capacity ?? null, c.schedule ?? null]
  );
  if (res.rows.length) return (res.rows[0] as any).id;
  return null;
}

export async function deleteClass(id: number): Promise<void> {
  await queryObject(`DELETE FROM classes WHERE id = $1`, [id]);
}