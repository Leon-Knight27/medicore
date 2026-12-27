import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Patient Registration",
  description:
    "Patient registration interface preview for MediCore Demo Hospital. Frontend only — no real account is created.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your MediCore patient profile"
      subtitle="Preview how new patients onboard into a tenant-scoped hospital portal designed for clarity, privacy, and accessibility."
      highlights={[
        "Fast digital intake designed for outpatient visits",
        "Centralized access to future appointments & lab panels",
        "Built with strict tenant isolation & audit readiness",
      ]}
    >
      <RegisterForm />
    </AuthShell>
  );
}
