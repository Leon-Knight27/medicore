-- Migration: 0002_appointments_v2.sql
-- Migrates the existing v1 `appointments` table to the multi-tenant v2 schema:
--   - Adds `tenants` and seeds `medicore-demo-hospital`
--   - Rebuilds `appointments` with nullable `doctor_id` (for health packages),
--     `tenant_id`, `reference_code`, `visit_type`, service/package refs,
--     patient email/age/notes, server-computed `fee_paise`, and `status`
--   - Preserves all existing rows safely
--   - Replaces table-level UNIQUE(doctor_id, date, slot) with a partial unique
--     index ignoring cancelled bookings and NULL doctor_id (packages)
--   - Adds `audit_logs` table

CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO tenants (id, slug, name)
VALUES ('medicore-demo-hospital', 'medicore-demo-hospital', 'MediCore Demo Hospital');

CREATE TABLE IF NOT EXISTS appointments_v2 (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  tenant_id TEXT NOT NULL,
  visit_type TEXT NOT NULL DEFAULT 'in-person'
    CHECK (visit_type IN ('in-person', 'follow-up', 'package')),
  department_id TEXT,
  service_id TEXT,
  package_id TEXT,
  doctor_id TEXT,
  date TEXT NOT NULL,
  slot TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  patient_email TEXT NOT NULL,
  patient_phone TEXT NOT NULL,
  patient_age INTEGER,
  notes TEXT,
  fee_paise INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

INSERT INTO appointments_v2 (
  id,
  reference_code,
  tenant_id,
  visit_type,
  department_id,
  service_id,
  package_id,
  doctor_id,
  date,
  slot,
  patient_name,
  patient_email,
  patient_phone,
  patient_age,
  notes,
  fee_paise,
  status,
  created_at
)
SELECT
  id,
  'MC-MIG-' || upper(substr(replace(id, '-', ''), 1, 8)),
  'medicore-demo-hospital',
  'in-person',
  NULL,
  NULL,
  NULL,
  doctor_id,
  date,
  slot,
  patient_name,
  'migrated@medicore-demo.example',
  patient_phone,
  NULL,
  'Migrated from v1 appointments table',
  0,
  'pending',
  COALESCE(created_at, CURRENT_TIMESTAMP)
FROM appointments;

DROP TABLE appointments;
ALTER TABLE appointments_v2 RENAME TO appointments;

CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_active_slot
  ON appointments (tenant_id, doctor_id, date, slot)
  WHERE status != 'cancelled' AND doctor_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_appointments_lookup
  ON appointments (tenant_id, doctor_id, date);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  actor_id TEXT,
  metadata TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_tenant_entity
  ON audit_logs (tenant_id, entity_type, entity_id);
