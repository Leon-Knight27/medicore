-- MediCore Demo Hospital — Cloudflare D1 Schema (Fresh Database)
-- Multi-tenant schema with server-scoped tenant_id, optional doctor_id for packages,
-- partial unique index ignoring cancelled bookings, and audit logging.

CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointments (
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

-- Prevent double-booking active slots per hospital tenant & doctor,
-- while ignoring cancelled bookings and package bookings (doctor_id IS NULL).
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

INSERT OR IGNORE INTO tenants (id, slug, name)
VALUES ('medicore-demo-hospital', 'medicore-demo-hospital', 'MediCore Demo Hospital');
