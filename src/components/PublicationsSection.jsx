import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookMarked, Check, Copy, Sparkles } from "lucide-react";
import { additionalVenues } from "../data/researcherData";
import { useSiteData } from "../context/SiteDataContext";

export default function PublicationsSection() {
  const { publications } = useSiteData();
  const [filterType, setFilterType] = useState("All");
  const [copiedId, setCopiedId] = useState(null);

  const pubTypes = useMemo(() => {
    const unique = Array.from(new Set(publications.map((p) => p.type).filter(Boolean)));
    return ["All", ...unique];
  }, [publications]);

  const visiblePubs =
    filterType === "All"
      ? publications
      : publications.filter((p) => p.type === filterType);

  const handleCopy = async (pub) => {
    try {
      await navigator.clipboard.writeText(pub.citation);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="publications" className="py-16 lg:py-24 border-b border-[#E6E2DA] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0F5C6E] font-medium">
              Scholarly Record
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111827] mt-2 tracking-tight">
              Publications &amp; Academic Outputs
            </h2>
            <p className="text-[#475569] mt-2.5 text-base leading-relaxed">
              Peer-reviewed journal articles, doctoral research, and NSF-affiliated
              scholarship on media framing, digital diffusion, and institutional trust.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {pubTypes.map((t) => {
              const active = filterType === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? "bg-[#0F5C6E] text-white border-[#0F5C6E]"
                      : "bg-white text-[#475569] border-[#E6E2DA] hover:border-[#0F5C6E]/40 hover:text-[#111827]"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {visiblePubs.map((pub, idx) => (
              <motion.article
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="bg-white border border-[#E6E2DA] rounded-2xl p-5 sm:p-6 hover:border-[#0F5C6E]/45 transition-colors shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold px-2 py-0.5 rounded bg-[#8C1D24]/10 text-[#8C1D24]">
                        {pub.year}
                      </span>
                      <span className="font-mono text-[#0F5C6E] font-medium">
                        {pub.type}
                      </span>
                      <span className="text-[#94A3B8]">·</span>
                      <span className="font-medium text-[#334155] italic">
                        {pub.venue}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#111827] leading-snug">
                      {pub.title}
                    </h3>

                    <p className="text-sm text-[#475569]">
                      {pub.authors}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#64748B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(pub)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] hover:bg-white text-xs font-medium text-[#334155] hover:text-[#111827] transition-colors shrink-0 cursor-pointer self-start"
                    title="Copy APA citation"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Copied APA</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Additional Published Venues Note */}
        <div className="mt-8 rounded-2xl bg-white border border-[#E6E2DA] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#8C1D24]/10 text-[#8C1D24] shrink-0">
              <BookMarked className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111827]">
                Additional Peer-Reviewed Venues &amp; Edited Volumes
              </p>
              <p className="text-sm text-[#475569] mt-0.5">
                Also published or contributing in{" "}
                {additionalVenues.join(" · ")}.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5C6E] hover:underline shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Request full publication list</span>
          </a>
        </div>
      </div>
    </section>
  );
}
