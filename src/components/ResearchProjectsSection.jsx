import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FlaskConical, X, Layers, Target } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

const categories = [
  "All",
  "Health & Persuasion",
  "Organizational Resilience",
  "Crisis & Policy",
];

function ProjectImage({ src, alt, title }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F1ECE2] to-[#E4DDD0] p-4 text-center">
        <FlaskConical className="w-7 h-7 text-[#8C1D24]/70 mb-2" />
        <span className="text-xs font-medium text-[#475569] line-clamp-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function ResearchProjectsSection() {
  const { projects: researchProjects } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(researchProjects.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [researchProjects]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filtered =
    selectedCategory === "All"
      ? researchProjects
      : researchProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="research" className="py-16 lg:py-24 border-b border-[#E6E2DA] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C1D24] font-medium">
              Selected Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111827] mt-2 tracking-tight">
              Research Projects &amp; Ongoing Inquiry
            </h2>
            <p className="text-[#475569] mt-2.5 text-base leading-relaxed">
              Empirical investigations across healthcare trust, AI-mediated persuasion,
              scientific facility resilience, and government crisis communication.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter research projects by domain"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? "bg-[#111827] text-white border-[#111827] shadow-2xs"
                      : "bg-[#FAF9F6] text-[#475569] border-[#E6E2DA] hover:border-[#8C1D24]/40 hover:text-[#111827]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col sm:flex-row bg-[#FAF9F6] border border-[#E6E2DA] rounded-2xl overflow-hidden hover:border-[#8C1D24]/40 hover:shadow-[0_12px_32px_-12px_rgba(17,24,39,0.12)] transition-all"
              >
                <div className="sm:w-44 md:w-48 shrink-0 aspect-[16/10] sm:aspect-auto bg-[#EFECE5] overflow-hidden">
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-col items-start gap-1.5 mb-2.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#0F5C6E] font-medium">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-[#E6E2DA] text-[#475569] whitespace-nowrap">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#111827] leading-snug group-hover:text-[#8C1D24] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#334155] mt-1">
                      “{project.subtitle}”
                    </p>
                    <p className="text-sm text-[#475569] mt-2.5 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#E6E2DA] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.methods.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white border border-[#E6E2DA] text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C1D24] hover:text-[#72151B] cursor-pointer shrink-0"
                    >
                      <span>Study Brief</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Study Brief Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#111827]/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#E6E2DA] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            >
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0F5C6E] font-medium">
                      {activeProject.category} · {activeProject.status}
                    </span>
                    <h3
                      id="modal-project-title"
                      className="font-serif text-2xl sm:text-3xl font-medium text-[#111827] mt-1"
                    >
                      {activeProject.title}
                    </h3>
                    <p className="text-sm font-medium text-[#8C1D24] mt-1">
                      {activeProject.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close study brief"
                    className="p-2 rounded-lg border border-[#E6E2DA] text-[#475569] hover:text-[#111827] hover:bg-[#FAF9F6] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[#334155] leading-relaxed">
                  {activeProject.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111827] font-semibold mb-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0F5C6E]" />
                      Research Design
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {activeProject.designDetails}
                    </p>
                  </div>

                  <div className="bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111827] font-semibold mb-1.5">
                      <Target className="w-3.5 h-3.5 text-[#8C1D24]" />
                      Core Significance
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {activeProject.impact}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6E2DA]">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.methods.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#E6E2DA] text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="text-xs font-semibold text-[#8C1D24] hover:underline"
                  >
                    Request full manuscript / details →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
