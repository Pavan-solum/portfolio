import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPageViewStats } from "@/lib/analytics";
import { getContactSubmissions } from "@/lib/contacts";
import { getProjects } from "@/lib/projects";
import { isSupabaseAdminConfigured } from "@/lib/supabase/admin";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  const [projects, contacts, pageViews] = await Promise.all([
    getProjects(),
    getContactSubmissions(),
    getPageViewStats(),
  ]);

  return (
    <AdminDashboard
      supabaseConfigured={isSupabaseAdminConfigured()}
      initialProjects={projects}
      initialContacts={contacts}
      initialAnalytics={{
        pageViews,
        contactCount: contacts.length,
        projectCount: projects.length,
      }}
    />
  );
}
