import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Patient Login",
  description:
    "Patient login interface preview for MediCore Demo Hospital. Frontend only — backend authentication is not connected.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back to your care portal"
      subtitle="A calm, unified space for upcoming appointments, diagnostic reports, and billing summaries — planned for the MediCore patient experience."
      highlights={[
        "View outpatient schedules & visit summaries (coming soon)",
        "Download diagnostic & pathology reports securely",
        "Access itemized invoices with full financial history",
      ]}
    >
      <LoginForm />
    </AuthShell>
  );
}
