-- Migración opcional: índices y restricciones útiles

CREATE INDEX IF NOT EXISTS idx_members_created_at ON members(created_at);
CREATE INDEX IF NOT EXISTS idx_memberships_member_id ON memberships(member_id);
CREATE INDEX IF NOT EXISTS idx_classes_schedule ON classes(schedule);
CREATE INDEX IF NOT EXISTS idx_attendance_attended_at ON attendance(attended_at);

-- Nota: esta constraint evita duplicados exactos por momento; ajusta según tu lógica
ALTER TABLE attendance
  ADD CONSTRAINT IF NOT EXISTS attendance_unique_member_class_moment UNIQUE (member_id, class_id, attended_at);