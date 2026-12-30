import { env } from "cloudflare:workers";
import {
  DEPARTMENTS,
  DOCTORS,
  HEALTH_PACKAGES,
  HOSPITAL_PROFILE,
  MEDICAL_SERVICES,
} from "@/lib/hospital-data";

const SERVER_TENANT_ID = HOSPITAL_PROFILE.tenantId;
const ALLOWED_VISIT_TYPES = new Set(["in-person", "follow-up", "package"]);
const MAX_BODY_BYTES = 16 * 1024;
const MAX_BOOKING_DAYS_AHEAD = 180;
const PACKAGE_SLOTS = [
  "07:30 AM",
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
];

function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function getTodayUtcIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function isWithinBookingWindow(isoDate: string): boolean {
  const today = new Date(`${getTodayUtcIsoDate()}T00:00:00Z`);
  const target = new Date(`${isoDate}T00:00:00Z`);
  const diffDays = (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= MAX_BOOKING_DAYS_AHEAD;
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function generateReferenceCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = "";
  for (let i = 0; i < bytes.length; i += 1) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `MC-${code}`;
}

function isUniqueConstraintError(error: unknown): boolean {
  const message = String(error);
  return message.includes("UNIQUE") || message.includes("SQLITE_CONSTRAINT");
}

interface BookedSlotRow {
  slot: string;
}

/**
 * GET /api/appointments?doctorId=<id>&date=<YYYY-MM-DD>
 * Returns ONLY booked slot labels for availability UI.
 * Never returns any patient information.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const doctorId = url.searchParams.get("doctorId")?.trim() ?? "";
  const date = url.searchParams.get("date")?.trim() ?? "";

  if (!doctorId || !date) {
    return jsonResponse(
      { error: "doctorId and date query parameters are required." },
      400
    );
  }

  if (!isValidIsoDate(date)) {
    return jsonResponse(
      { error: "date must be in YYYY-MM-DD format." },
      400
    );
  }

  const doctor = DOCTORS.find((d) => d.id === doctorId);
  if (!doctor) {
    return jsonResponse({ error: "Unknown doctorId." }, 404);
  }

  try {
    const { results } = await env.DB.prepare(
      `SELECT slot
       FROM appointments
       WHERE tenant_id = ?
         AND doctor_id = ?
         AND date = ?
         AND status != 'cancelled'
       ORDER BY slot ASC`
    )
      .bind(SERVER_TENANT_ID, doctor.id, date)
      .all<BookedSlotRow>();

    return jsonResponse({ bookedSlots: results.map((row) => row.slot) });
  } catch {
    return jsonResponse({ error: "Could not load slot availability." }, 500);
  }
}

interface CreateAppointmentBody {
  visitType?: unknown;
  departmentId?: unknown;
  serviceId?: unknown;
  packageId?: unknown;
  doctorId?: unknown;
  date?: unknown;
  slot?: unknown;
  patientName?: unknown;
  patientEmail?: unknown;
  patientPhone?: unknown;
  patientAge?: unknown;
  notes?: unknown;
}

/**
 * POST /api/appointments
 * Server strictly sets `tenant_id` and calculates `fee_paise` from authoritative
 * server-side catalogue data (never trusts client-submitted prices or tenantId).
 */
export async function POST(req: Request) {
  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Request body is too large." }, 413);
  }

  const rawText = await req.text().catch(() => null);
  if (!rawText || rawText.length > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Invalid or oversized request body." }, 400);
  }

  let body: CreateAppointmentBody | null = null;
  try {
    body = JSON.parse(rawText) as CreateAppointmentBody;
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }
  if (!body || typeof body !== "object") {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const visitType =
    typeof body.visitType === "string" && ALLOWED_VISIT_TYPES.has(body.visitType)
      ? (body.visitType as "in-person" | "follow-up" | "package")
      : null;
  const date = typeof body.date === "string" ? body.date.trim() : "";
  const slot = typeof body.slot === "string" ? body.slot.trim() : "";
  const patientName =
    typeof body.patientName === "string" ? body.patientName.trim() : "";
  const patientEmail =
    typeof body.patientEmail === "string" ? body.patientEmail.trim() : "";
  const patientPhone =
    typeof body.patientPhone === "string" ? body.patientPhone.trim() : "";
  const notes =
    typeof body.notes === "string" ? body.notes.trim().slice(0, 500) : null;

  const rawAge =
    typeof body.patientAge === "number"
      ? body.patientAge
      : typeof body.patientAge === "string" && body.patientAge.trim() !== ""
        ? Number(body.patientAge)
        : Number.NaN;
  const patientAge = Number.isInteger(rawAge) ? rawAge : null;

  if (!visitType) {
    return Response.json({ error: "Invalid visit type." }, { status: 400 });
  }
  if (!isValidIsoDate(date)) {
    return jsonResponse({ error: "Please select a valid date." }, 400);
  }
  if (!isWithinBookingWindow(date)) {
    return jsonResponse(
      { error: `Please select a date from today up to ${MAX_BOOKING_DAYS_AHEAD} days ahead.` },
      400
    );
  }
  if (!slot) {
    return Response.json({ error: "Please select a time slot." }, { status: 400 });
  }
  if (patientName.length < 2 || patientName.length > 120) {
    return Response.json(
      { error: "Please enter a valid patient name (2–120 characters)." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (!/^[+\d\s-]{8,16}$/.test(patientPhone)) {
    return Response.json(
      { error: "Please enter a valid phone number (8–16 digits)." },
      { status: 400 }
    );
  }
  if (patientAge === null || patientAge < 1 || patientAge > 120) {
    return Response.json(
      { error: "Please enter a valid age between 1 and 120." },
      { status: 400 }
    );
  }

  let departmentId: string | null = null;
  let serviceId: string | null = null;
  let packageId: string | null = null;
  let doctorId: string | null = null;
  let feePaise = 0;

  if (visitType === "package") {
    const pkgId = typeof body.packageId === "string" ? body.packageId.trim() : "";
    const selectedPackage = HEALTH_PACKAGES.find((p) => p.id === pkgId);
    if (!selectedPackage) {
      return Response.json(
        { error: "Selected health package was not found." },
        { status: 400 }
      );
    }
    if (!PACKAGE_SLOTS.includes(slot)) {
      return Response.json(
        { error: "Invalid time slot for health package booking." },
        { status: 400 }
      );
    }
    packageId = selectedPackage.id;
    doctorId = null; // Health packages do not lock a doctor slot
    feePaise = selectedPackage.price * 100;
  } else {
    const reqDeptId =
      typeof body.departmentId === "string" ? body.departmentId.trim() : "";
    const reqDocId =
      typeof body.doctorId === "string" ? body.doctorId.trim() : "";
    const dept = DEPARTMENTS.find((d) => d.id === reqDeptId);
    const doctor = DOCTORS.find((d) => d.id === reqDocId);

    if (!dept || !doctor || doctor.departmentId !== dept.id) {
      return Response.json(
        { error: "Selected doctor or department is invalid." },
        { status: 400 }
      );
    }
    if (!doctor.slots.includes(slot)) {
      return Response.json(
        { error: "Selected time slot is not offered by this doctor." },
        { status: 400 }
      );
    }

    departmentId = dept.id;
    doctorId = doctor.id;

    if (visitType === "follow-up") {
      feePaise = doctor.followUpFee * 100;
    } else {
      const reqServiceId =
        typeof body.serviceId === "string" ? body.serviceId.trim() : "";
      const service = MEDICAL_SERVICES.find(
        (s) => s.id === reqServiceId && s.departmentId === dept.id
      );
      if (!service) {
        return Response.json(
          { error: "Selected service is invalid for this department." },
          { status: 400 }
        );
      }
      serviceId = service.id;
      feePaise = service.price * 100;
    }
  }

  const id = crypto.randomUUID();
  const auditId = crypto.randomUUID();
  const referenceCode = generateReferenceCode();
  const status = "pending";

  const metadata = JSON.stringify({
    referenceCode,
    visitType,
    departmentId,
    serviceId,
    packageId,
    doctorId,
    date,
    slot,
    feePaise,
    source: "web-appointments-api",
  });

  try {
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO appointments (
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
          status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        id,
        referenceCode,
        SERVER_TENANT_ID,
        visitType,
        departmentId,
        serviceId,
        packageId,
        doctorId,
        date,
        slot,
        patientName,
        patientEmail,
        patientPhone,
        patientAge,
        notes && notes.length > 0 ? notes : null,
        feePaise,
        status
      ),
      env.DB.prepare(
        `INSERT INTO audit_logs (
          id,
          tenant_id,
          action,
          entity_type,
          entity_id,
          actor_id,
          metadata
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        auditId,
        SERVER_TENANT_ID,
        "appointment.created",
        "appointment",
        id,
        null,
        metadata
      ),
    ]);
  } catch (error) {
    if (isUniqueConstraintError(error)) {
    return jsonResponse(
      {
        error:
          "That slot has just been booked. Please pick another available time.",
      },
      409
    );
    }
    return jsonResponse(
      { error: "Could not save the appointment. Please try again." },
      500
    );
  }

  return jsonResponse(
    {
      id,
      referenceCode,
      visitType,
      doctorId,
      date,
      slot,
      feePaise,
      status,
    },
    201
  );
}
