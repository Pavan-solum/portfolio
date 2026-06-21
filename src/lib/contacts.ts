import { createAdminClient } from "@/lib/supabase/admin";
import type { ContactSubmission } from "@/types";

export async function getContactSubmissions(): Promise<ContactSubmission[]> {
  const admin = createAdminClient();
  if (!admin) return [];

  const { data, error } = await admin
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    message: String(row.message),
    created_at: String(row.created_at),
  }));
}
