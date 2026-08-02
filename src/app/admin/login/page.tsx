import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import {
  isAdminAuthenticated,
  isAdminConfigured,
  isSupabaseAuthAdminConfigured,
} from "@/lib/auth";

export const metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  return (
    <section className="py-16">
      {!isAdminConfigured() ? (
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
          Admin access is not available on this deployment.
        </div>
      ) : (
        <AdminLoginForm useSupabaseAuth={isSupabaseAuthAdminConfigured()} />
      )}
    </section>
  );
}
