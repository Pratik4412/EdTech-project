"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type CourseFormProps = {
  mode: "create" | "edit";
  initial?: any;
};

export default function CourseForm({ mode, initial }: CourseFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [tags, setTags] = useState((initial?.tags || []).join(", "));
  const [level, setLevel] = useState(initial?.level || "beginner");
  const [status, setStatus] = useState(initial?.status || "draft");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      title,
      description,
      tags: tags
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean),
      level,
      status,
    };

    const url =
      mode === "create" ? "/api/courses" : `/api/courses/${initial._id}`;

    const method = mode === "create" ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);
    if (res.ok) {
      router.push("/courses");
      router.refresh();
    } else {
      alert("Something went wrong");
    }
  }

  async function handleDelete() {
    if (!initial?._id) return;
    if (!confirm("Delete this course?")) return;

    const res = await fetch(`/api/courses/${initial._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      router.push("/courses");
      router.refresh();
    }
  }

  async function handleGenerateAI() {
    const res = await fetch("/api/ai/generate-description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) return;
    const data = await res.json();
    setDescription(data.description || data);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow w-full max-w-2xl space-y-4"
    >
      <div>
        <label className="font-semibold block">Title</label>
        <input
          className="w-full border p-2 rounded mt-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Advanced Next.js 16"
        />
      </div>

      <div>
        <div className="flex justify-between items-center">
          <label className="font-semibold block">Description</label>
          <button
            type="button"
            onClick={handleGenerateAI}
            className="text-xs px-2 py-1 bg-emerald-500 text-white rounded hover:bg-emerald-600"
          >
            Generate with AI
          </button>
        </div>
        <textarea
          className="w-full border p-2 rounded mt-1 h-32"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this course will teach..."
        />
      </div>

      <div>
        <label className="font-semibold block">Tags (comma-separated)</label>
        <input
          className="w-full border p-2 rounded mt-1"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="nextjs, react, fullstack"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="font-semibold block">Level</label>
          <select
            className="w-full border p-2 rounded mt-1"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="font-semibold block">Status</label>
          <select
            className="w-full border p-2 rounded mt-1"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : mode === "create"
            ? "Create Course"
            : "Save Changes"}
        </button>

        {mode === "edit" && (
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
