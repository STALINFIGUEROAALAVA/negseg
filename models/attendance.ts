import { queryObject } from "../db.ts";

export interface Attendance {
  id?: number;
  member_id: number;
  class_id: number;
  attended_at?: string;
  member_first_name?: string;
  member_last_name?: string;
  class_name?: string;
}

export async function getAttendance(limit = 200): Promise<Attendance[]> {
  const res = await queryObject<Attendance>(`
    SELECT a.*, mem.first_name AS member_first_name, mem.last_name AS member_last_name, c.name AS class_name
    FROM attendance a
    LEFT JOIN members mem ON mem.id = a.member_id
    LEFT JOIN classes c ON c.id = a.class_id
    ORDER BY a.attended_at DESC
    LIMIT $1
  `, [limit]);
  return res.rows as Attendance[];
}

export async function getAttendanceByClass(classId: number): Promise<Attendance[]> {
  const res = await queryObject<Attendance>(
    `SELECT a.*, mem.first_name AS member_first_name, mem.last_name AS member_last_name
     FROM attendance a
     LEFT JOIN members mem ON mem.id = a.member_id
     WHERE a.class_id = $1
     ORDER BY a.attended_at DESC`,
    [classId]
  );
  return res.rows as Attendance[];
}

export async function createAttendance(a: Attendance): Promise<number | null> {
  const res = await queryObject<{ id: number }>(
    `INSERT INTO attendance (member_id, class_id)
     VALUES ($1, $2)
     RETURNING id`,
    [a.member_id, a.class_id]
  );
  if (res.rows.length) return (res.rows[0] as any).id;
  return null;
}

export async function deleteAttendance(id: number): Promise<void> {
  await queryObject(`DELETE FROM attendance WHERE id = $1`, [id]);
}