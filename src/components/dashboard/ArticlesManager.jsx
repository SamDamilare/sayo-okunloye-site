import { useState } from "react";
import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  createArticle,
  deleteArticle,
  updateArticle,
} from "../../services/supabaseApi";

const emptyArticle = {
  title: "",
  slug: "",
  excerpt: "",
  body: "",
  category: "Research Notes",
  tags: "",
  coverImage: "",
  isPublished: false,
};

function articleForm(article) {
  return {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt || "",
    body: article.body || "",
    category: article.category || "Research Notes",
    tags: (article.tags || []).join(", "),
    coverImage: article.coverImage || "",
    isPublished: Boolean(article.isPublished),
  };
}

export default function ArticlesManager({ articles, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyArticle);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyArticle);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) await updateArticle(editingId, form);
      else await createArticle(form);
      resetForm();
      await onChanged();
    } catch (cause) {
      setError(cause.message || "Could not save this article.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this article? This cannot be undone.")) return;
    setError("");
    try {
      await deleteArticle(id);
      if (editingId === id) resetForm();
      await onChanged();
    } catch (cause) {
      setError(cause.message || "Could not delete this article.");
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#0F5C6E]">Editorial desk</p>
            <h2 className="mt-1 font-serif text-xl font-medium text-[#111827]">{editingId ? "Edit article" : "Write an article"}</h2>
          </div>
          {editingId && <button type="button" onClick={resetForm} aria-label="Cancel editing" className="rounded-lg p-2 text-[#475569] hover:bg-[#FAF9F6]"><X className="h-4 w-4" /></button>}
        </div>

        <label className="block text-xs font-medium text-[#475569]">Title
          <input required maxLength={180} value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="A clear, descriptive title" />
        </label>
        <label className="block text-xs font-medium text-[#475569]">URL slug
          <input required maxLength={200} value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="article-title" />
        </label>
        <label className="block text-xs font-medium text-[#475569]">Short summary
          <textarea required maxLength={500} rows={3} value={form.excerpt} onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} className="mt-1.5 w-full resize-y rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="A short introduction shown on the portfolio" />
        </label>
        <label className="block text-xs font-medium text-[#475569]">Article body
          <textarea required maxLength={50000} rows={10} value={form.body} onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))} className="mt-1.5 w-full resize-y rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm leading-relaxed text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="Write your article. Separate paragraphs with a blank line." />
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[#475569]">Category
            <input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="Research Notes" />
          </label>
          <label className="block text-xs font-medium text-[#475569]">Tags
            <input value={form.tags} onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="media, health, trust" />
          </label>
        </div>
        <label className="block text-xs font-medium text-[#475569]">Cover image URL (optional)
          <input type="url" value={form.coverImage} onChange={(event) => setForm((current) => ({ ...current, coverImage: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="https://…" />
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#334155]">
          <input type="checkbox" checked={form.isPublished} onChange={(event) => setForm((current) => ({ ...current, isPublished: event.target.checked }))} className="h-4 w-4 accent-[#8C1D24]" />
          Publish this article on the public site
        </label>
        {error && <p role="alert" className="rounded-lg border border-[#8C1D24]/20 bg-[#8C1D24]/10 px-3 py-2 text-sm text-[#8C1D24]">{error}</p>}
        <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C1D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B] disabled:opacity-60">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {saving ? "Saving…" : form.isPublished ? "Save and publish" : "Save draft"}
        </button>
      </form>

      <section aria-label="Existing articles" className="space-y-3 lg:col-span-7">
        {articles.length === 0 && <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#64748B]">Your articles will appear here. Drafts stay private until published.</div>}
        {articles.map((article) => (
          <article key={article.id} className="flex flex-col gap-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">{article.category}</span>
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${article.isPublished ? "bg-[#0F5C6E]/10 text-[#0F5C6E]" : "bg-[#FAF9F6] text-[#64748B]"}`}>{article.isPublished ? "Published" : "Draft"}</span>
              </div>
              <h3 className="font-serif text-lg font-medium leading-snug text-[#111827]">{article.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => { setEditingId(article.id); setForm(articleForm(article)); setError(""); }} aria-label={`Edit ${article.title}`} className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#334155] hover:bg-[#FAF9F6]"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => handleDelete(article.id)} aria-label={`Delete ${article.title}`} className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#8C1D24] hover:bg-[#8C1D24]/10"><Trash2 className="h-4 w-4" /></button>
            </div>
          </article>
        ))}
        <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#475569]"><FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C6E]" /><p>Drafts are visible only after dashboard sign-in. Published articles are available in the website&apos;s Articles section.</p></div>
      </section>
    </div>
  );
}
