import { useState } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader2 } from "lucide-react";
import {
  createProject,
  updateProject,
  deleteProject,
} from "../../services/supabaseApi";

const emptyProject = {
  title: "",
  subtitle: "",
  category: "Health & Persuasion",
  status: "Ongoing Study",
  methods: "",
  image: "/images/project-weightloss.png",
  imageAlt: "",
  summary: "",
  designDetails: "",
  impact: "",
};

const imagePresets = [
  { label: "Health / Supplement", value: "/images/project-weightloss.png" },
  { label: "Physicians / Clinic", value: "/images/project-physicians.png" },
  { label: "Big Science / Polar", value: "/images/project-bigscience.png" },
  { label: "Crisis / Policy", value: "/images/project-nigeria.png" },
];

export default function ProjectsManager({ projects, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const startEdit = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      subtitle: project.subtitle || "",
      category: project.category || "Health & Persuasion",
      status: project.status || "Ongoing Study",
      methods: (project.methods || []).join(", "),
      image: project.image || "/images/project-weightloss.png",
      imageAlt: project.imageAlt || "",
      summary: project.summary || "",
      designDetails: project.designDetails || "",
      impact: project.impact || "",
    });
    setError("");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyProject);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateProject(editingId, form);
      } else {
        await createProject(form);
      }
      resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to save research project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteProject(id);
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to delete research project.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
          <h3 className="font-serif text-xl font-medium text-[#111827]">
            {editingId ? "Edit Research Project" : "Add Research Project"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#64748B] hover:text-[#111827] inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          )}
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Project Title *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="e.g., AI Trust in Digital Health"
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Subtitle / Question
          </label>
          <input
            type="text"
            value={form.subtitle}
            onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
            placeholder="e.g., How framing shapes medical credibility"
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Category
            </label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              placeholder="Health & Persuasion"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Status
            </label>
            <input
              type="text"
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
              placeholder="Ongoing Study"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Methods Tags (comma-separated)
          </label>
          <input
            type="text"
            value={form.methods}
            onChange={(e) => setForm((f) => ({ ...f, methods: e.target.value }))}
            placeholder="Experiment Design, LIWC, Survey"
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Image URL or Path
          </label>
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {imagePresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, image: preset.value }))}
                className="text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#475569] hover:text-[#8C1D24] cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Summary *
          </label>
          <textarea
            rows={3}
            required
            value={form.summary}
            onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Research Design Details
          </label>
          <textarea
            rows={2}
            value={form.designDetails}
            onChange={(e) =>
              setForm((f) => ({ ...f, designDetails: e.target.value }))
            }
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Core Significance / Impact
          </label>
          <textarea
            rows={2}
            value={form.impact}
            onChange={(e) => setForm((f) => ({ ...f, impact: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        {error && (
          <p className="text-xs text-[#8C1D24] bg-[#8C1D24]/10 border border-[#8C1D24]/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C1D24] text-white text-sm font-medium hover:bg-[#72151B] cursor-pointer disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : editingId ? (
            <Save className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>{editingId ? "Save Changes" : "Publish Project"}</span>
        </button>
      </form>

      {/* Existing Projects List */}
      <div className="lg:col-span-7 space-y-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-[#E6E2DA] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-[#0F5C6E] font-medium">
                  {project.category}
                </span>
                <span className="font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#475569]">
                  {project.status}
                </span>
              </div>
              <h4 className="font-serif text-lg font-medium text-[#111827]">
                {project.title}
              </h4>
              {project.subtitle && (
                <p className="text-xs font-medium text-[#8C1D24]">
                  {project.subtitle}
                </p>
              )}
              <p className="text-sm text-[#475569] leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(project.methods || []).map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#64748B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(project)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#334155] hover:text-[#111827] hover:bg-[#FAF9F6] cursor-pointer"
                title="Edit project"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project.id)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#8C1D24] hover:bg-[#8C1D24]/10 cursor-pointer"
                title="Delete project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
