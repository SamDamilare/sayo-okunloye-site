import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";
import { profile } from "../data/researcherData";

export default function ArticlePage() {
  const { slug } = useParams();
  const { articles, loading } = useSiteData();
  const article = articles.find((item) => item.slug === slug);

  if (loading && !article) {
    return <main className="mx-auto min-h-screen max-w-3xl px-4 py-24 text-center text-sm text-[#64748B]">Loading article…</main>;
  }

  if (!article) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-4 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-[#8C1D24]">Not found</p>
        <h1 className="mt-3 font-serif text-4xl text-[#111827]">That article isn&apos;t here.</h1>
        <Link to="/#articles" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8C1D24]"><ArrowLeft className="h-4 w-4" />Back to articles</Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 lg:pt-14">
        <Link to="/#articles" className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#8C1D24]"><ArrowLeft className="h-4 w-4" />All articles</Link>
        <header className="mt-12 border-b border-[#E6E2DA] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F5C6E]">{article.category}</p>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-[#111827] sm:text-5xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#475569]">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#64748B]">
            <span>{profile.shortName}</span>
            {article.publishedAt && <time dateTime={article.publishedAt} className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{new Date(article.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</time>}
          </div>
        </header>
        {article.coverImage && <img src={article.coverImage} alt="" className="mt-8 max-h-[28rem] w-full rounded-2xl object-cover" />}
        <div className="mt-9 space-y-5 text-base leading-8 text-[#334155] sm:text-lg">
          {article.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>)}
        </div>
        {article.tags.length > 0 && <div className="mt-10 flex flex-wrap gap-2 border-t border-[#E6E2DA] pt-6">{article.tags.map((tag) => <span key={tag} className="rounded-full border border-[#E6E2DA] bg-white px-3 py-1 text-xs text-[#475569]">{tag}</span>)}</div>}
      </article>
    </main>
  );
}
