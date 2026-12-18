import { useState } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader2 } from "lucide-react";
import {
  createDesign,
  updateDesign,
  deleteDesign,
} from "../../services/supabaseApi";

const emptyDesign = {
  number: "05",
  title: "",
  lead: "",
  description: "",
  tools: "",
  exampleProject: "",
};

export default function DesignsManager({ designs, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyDesign);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const startEdit = (design) => {
    setEditingId(design.id);
    setForm({
      number: design.number || "01",
      title: design.title,
      lead: design.lead || "",
      description: design.description || "",
      tools: (design.tools || []).join(", "),
      exampleProject: design.exampleProject || "",
    });
    setError("");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      ...emptyDesign,
      number: String(designs.length + 1).padStart(2, "0"),
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateDesign(editingId, form);
      } else {
        await createDesign(form);
      }
      resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to save research design.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteDesign(id);
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to delete research design.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
          <h3 className="font-serif text-xl font-medium text-[#111827]">
            {editingId ? "Edit Research Design" : "Add Research Design"}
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

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Number
            </label>
            <input
              type="text"
              value={form.number}
              onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
              placeholder="05"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Method Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g., Network & Topic Modeling"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Short Lead Line
          </label>
          <input
            type="text"
            value={form.lead}
            onChange={(e) => setForm((f) => ({ ...f, lead: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Description *
          </label>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Techniques / Tools (comma-separated)
          </label>
          <input
            type="text"
            value={form.tools}
            onChange={(e) => setForm((f) => ({ ...f, tools: e.target.value }))}
            placeholder="SPSS, LIWC, Thematic Coding"
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Featured Application
          </label>
          <input
            type="text"
            value={form.exampleProject}
            onChange={(e) =>
              setForm((f) => ({ ...f, exampleProject: e.target.value }))
            }
            placeholder="Related study title"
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
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] text-white text-sm font-medium hover:bg-[#8C1D24] cursor-pointer disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : editingId ? (
            <Save className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>{editingId ? "Save Changes" : "Add Design Module"}</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        {designs.map((design) => (
          <div
            key={design.id}
            className="bg-white border border-[#E6E2DA] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#8C1D24] text-white">
                  {design.number}
                </span>
                <h4 className="font-serif text-lg font-medium text-[#111827]">
                  {design.title}
                </h4>
              </div>
              {design.lead && (
                <p className="text-xs font-medium text-[#0F5C6E]">
                  {design.lead}
                </p>
              )}
              <p className="text-sm text-[#475569] leading-relaxed">
                {design.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(design.tools || []).map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#64748B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(design)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#334155] hover:text-[#111827] hover:bg-[#FAF9F6] cursor-pointer"
                title="Edit design"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(design.id)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#8C1D24] hover:bg-[#8C1D24]/10 cursor-pointer"
                title="Delete design"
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
