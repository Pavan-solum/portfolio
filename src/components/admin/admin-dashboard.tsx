"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Plus, Trash2 } from "lucide-react";
import type { AnalyticsSummary, ContactSubmission, Project } from "@/types";
import { AdminAnalytics } from "@/components/admin/admin-analytics";
import { ProjectForm } from "@/components/admin/project-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type AdminDashboardProps = {
  supabaseConfigured: boolean;
  initialProjects: Project[];
  initialContacts: ContactSubmission[];
  initialAnalytics: AnalyticsSummary;
};

export function AdminDashboard({
  supabaseConfigured,
  initialProjects,
  initialContacts,
  initialAnalytics,
}: AdminDashboardProps) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [contacts, setContacts] = useState(initialContacts);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [projectsRes, contactsRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/contact"),
      ]);

      if (projectsRes.ok) {
        setProjects(await projectsRes.json());
      }

      if (contactsRes.ok) {
        setContacts(await contactsRes.json());
      }
    } finally {
      setRefreshing(false);
    }
  }, []);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;

    const response = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (response.ok) {
      await loadData();
    }
  }

  return (
    <div className="py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Manage portfolio projects and review contact submissions.
            </p>
          </div>
          <Button variant="secondary" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {!supabaseConfigured ? (
          <Card className="mb-8 border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30">
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Supabase is not configured. The site uses seed data. Add Supabase
              env vars and run the schema to enable project CRUD and contact
              storage.
            </p>
          </Card>
        ) : null}

        <AdminAnalytics initialData={initialAnalytics} />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Projects</h2>
          <Button
            onClick={() => {
              setEditingProject(null);
              setShowForm(true);
            }}
            disabled={!supabaseConfigured}
          >
            <Plus className="h-4 w-4" />
            Add Project
          </Button>
        </div>

        {showForm || editingProject ? (
          <div className="mb-8">
            <ProjectForm
              initial={editingProject ?? undefined}
              onSuccess={async () => {
                setShowForm(false);
                setEditingProject(null);
                await loadData();
              }}
              onCancel={() => {
                setShowForm(false);
                setEditingProject(null);
              }}
            />
          </div>
        ) : null}

        {refreshing ? (
          <p className="text-zinc-500">Refreshing...</p>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <Card key={project.id}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      {project.featured ? <Badge>Featured</Badge> : null}
                    </div>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech_stack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setEditingProject(project);
                        setShowForm(true);
                      }}
                      disabled={!supabaseConfigured}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(project.id)}
                      disabled={!supabaseConfigured}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-12">
          <h2 className="mb-6 text-xl font-semibold">Contact Submissions</h2>
          {contacts.length === 0 ? (
            <Card>
              <p className="text-zinc-500">No submissions yet.</p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {contacts.map((contact) => (
                <Card key={contact.id}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold">{contact.name}</h3>
                      <p className="text-sm text-indigo-600">{contact.email}</p>
                    </div>
                    <p className="text-sm text-zinc-500">
                      {new Date(contact.created_at).toLocaleString()}
                    </p>
                  </div>
                  <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                    {contact.message}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
