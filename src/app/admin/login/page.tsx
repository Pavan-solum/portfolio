import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import {
  isAdminAuthenticated,
  isAdminConfigured,
  isSupabaseAuthAdminConfigured,
} from "@/lib/auth";

export const metadata = {
  title: "Admin Login",
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  return (
    <section className="py-16">
      {!isAdminConfigured() ? (
        <div className="mx-auto max-w-md rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 text-sm text-muted">
          Set <code className="font-mono">ADMIN_EMAIL</code> + Supabase Auth, or{" "}
          <code className="font-mono">ADMIN_PASSWORD</code> +{" "}
          <code className="font-mono">ADMIN_SECRET</code> in environment variables.
        </div>
      ) : (
        <AdminLoginForm useSupabaseAuth={isSupabaseAuthAdminConfigured()} />
      )}
    </section>
  );
}
