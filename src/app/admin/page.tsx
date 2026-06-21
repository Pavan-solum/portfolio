import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { getContactSubmissions } from "@/lib/contacts";
import { getProjects } from "@/lib/projects";
import { isSupabaseAdminConfigured } from "@/lib/supabase/admin";

export const metadata = {
  title: "Admin",
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  const [projects, contacts] = await Promise.all([
    getProjects(),
    getContactSubmissions(),
  ]);

  return (
    <AdminDashboard
      supabaseConfigured={isSupabaseAdminConfigured()}
      initialProjects={projects}
      initialContacts={contacts}
    />
  );
}
