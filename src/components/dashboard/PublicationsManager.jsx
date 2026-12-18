import { useState } from "react";
import { Plus, Pencil, Trash2, Save, X, Loader2 } from "lucide-react";
import {
  createPublication,
  updatePublication,
  deletePublication,
} from "../../services/supabaseApi";

const emptyPublication = {
  title: "",
  authors: "Okunloye, O.",
  year: "2026",
  type: "Journal Article",
  venue: "",
  citation: "",
  tags: "",
};

export default function PublicationsManager({ publications, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyPublication);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const startEdit = (pub) => {
    setEditingId(pub.id);
    setForm({
      title: pub.title,
      authors: pub.authors || "",
      year: pub.year || "",
      type: pub.type || "Journal Article",
      venue: pub.venue || "",
      citation: pub.citation || "",
      tags: (pub.tags || []).join(", "),
    });
    setError("");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyPublication);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updatePublication(editingId, form);
      } else {
        await createPublication(form);
      }
      resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to save publication.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deletePublication(id);
      if (editingId === id) resetForm();
      await onChanged();
    } catch (err) {
      setError(err.message || "Failed to delete publication.");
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
            {editingId ? "Edit Publication" : "Add Publication"}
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
            Title *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Authors *
          </label>
          <input
            type="text"
            required
            value={form.authors}
            onChange={(e) => setForm((f) => ({ ...f, authors: e.target.value }))}
            placeholder="Okunloye, O., & Coauthor, A."
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            >
              <option>Journal Article</option>
              <option>Dissertation</option>
              <option>Collaborative Research</option>
              <option>Book Chapter</option>
              <option>Conference Paper</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
              Year / Label
            </label>
            <input
              type="text"
              value={form.year}
              onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
              placeholder="2026"
              className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Journal / Venue *
          </label>
          <input
            type="text"
            required
            value={form.venue}
            onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))}
            placeholder="Public Relations Review"
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Full APA Citation (optional — auto-formatted if empty)
          </label>
          <textarea
            rows={3}
            value={form.citation}
            onChange={(e) => setForm((f) => ({ ...f, citation: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E6E2DA] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1">
            Tags (comma-separated)
          </label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
            placeholder="Crisis Communication, Framing"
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
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F5C6E] text-white text-sm font-medium hover:bg-[#0B4756] cursor-pointer disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : editingId ? (
            <Save className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>{editingId ? "Save Changes" : "Publish Citation"}</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3">
        {publications.map((pub) => (
          <div
            key={pub.id}
            className="bg-white border border-[#E6E2DA] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-semibold px-2 py-0.5 rounded bg-[#8C1D24]/10 text-[#8C1D24]">
                  {pub.year}
                </span>
                <span className="font-mono text-[#0F5C6E] font-medium">
                  {pub.type}
                </span>
                <span className="text-[#475569] italic">{pub.venue}</span>
              </div>
              <h4 className="font-serif text-lg font-medium text-[#111827]">
                {pub.title}
              </h4>
              <p className="text-xs text-[#475569]">{pub.authors}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(pub.tags || []).map((tag) => (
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
                onClick={() => startEdit(pub)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#334155] hover:text-[#111827] hover:bg-[#FAF9F6] cursor-pointer"
                title="Edit publication"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(pub.id)}
                className="p-2 rounded-lg border border-[#E6E2DA] text-[#8C1D24] hover:bg-[#8C1D24]/10 cursor-pointer"
                title="Delete publication"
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
