"use client";

import { FormEvent, useState } from "react";
import type { Project } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

type ProjectFormProps = {
  initial?: Partial<Project>;
  onSuccess: () => void;
  onCancel?: () => void;
};

export function ProjectForm({ initial, onSuccess, onCancel }: ProjectFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: String(formData.get("title") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      description: String(formData.get("description") ?? ""),
      long_description: String(formData.get("long_description") ?? ""),
      tech_stack: String(formData.get("tech_stack") ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      github_url: String(formData.get("github_url") ?? ""),
      live_url: String(formData.get("live_url") ?? ""),
      image_url: String(formData.get("image_url") ?? ""),
      problem: String(formData.get("problem") ?? ""),
      solution: String(formData.get("solution") ?? ""),
      impact: String(formData.get("impact") ?? ""),
      highlights: String(formData.get("highlights") ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      featured: formData.get("featured") === "on",
      sort_order: Number(formData.get("sort_order") ?? 0),
    };

    try {
      const response = await fetch(
        initial?.id ? `/api/projects/${initial.id}` : "/api/projects",
        {
          method: initial?.id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to save project");
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold">
        {initial?.id ? "Edit Project" : "Add Project"}
      </h3>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <Input name="title" defaultValue={initial?.title} placeholder="Title" required />
        <Input name="slug" defaultValue={initial?.slug} placeholder="URL slug (optional)" />
        <Input
          name="image_url"
          defaultValue={initial?.image_url ?? ""}
          placeholder="Image URL (/projects/example.svg)"
        />
        <Textarea
          name="description"
          defaultValue={initial?.description}
          placeholder="Short description"
          required
        />
        <Textarea
          name="long_description"
          defaultValue={initial?.long_description ?? ""}
          placeholder="Long description (optional)"
        />
        <Textarea name="problem" defaultValue={initial?.problem ?? ""} placeholder="Problem (case study)" />
        <Textarea name="solution" defaultValue={initial?.solution ?? ""} placeholder="Solution (case study)" />
        <Textarea name="impact" defaultValue={initial?.impact ?? ""} placeholder="Impact (case study)" />
        <Input
          name="highlights"
          defaultValue={initial?.highlights?.join(", ")}
          placeholder="Highlights (comma separated)"
        />
        <Input
          name="tech_stack"
          defaultValue={initial?.tech_stack?.join(", ")}
          placeholder="Tech stack (comma separated)"
        />
        <Input
          name="github_url"
          defaultValue={initial?.github_url ?? ""}
          placeholder="GitHub URL"
        />
        <Input
          name="live_url"
          defaultValue={initial?.live_url ?? ""}
          placeholder="Live demo URL"
        />
        <Input
          name="sort_order"
          type="number"
          defaultValue={initial?.sort_order ?? 0}
          placeholder="Sort order"
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={initial?.featured}
            className="rounded border-zinc-300"
          />
          Featured project
        </label>

        <div className="flex gap-3">
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Project"}
          </Button>
          {onCancel ? (
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </form>
    </Card>
  );
}
