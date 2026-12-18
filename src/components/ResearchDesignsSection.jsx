import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, CheckCircle2 } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

export default function ResearchDesignsSection() {
  const { designs: researchDesigns } = useSiteData();
  const [selectedId, setSelectedId] = useState(researchDesigns[0]?.id || "");

  useEffect(() => {
    if (researchDesigns.length > 0 && !researchDesigns.some((d) => d.id === selectedId)) {
      setSelectedId(researchDesigns[0].id);
    }
  }, [researchDesigns, selectedId]);

  const current = researchDesigns.find((d) => d.id === selectedId) || researchDesigns[0];
  if (!current) return null;

  return (
    <section id="designs" className="py-16 lg:py-24 border-b border-[#E6E2DA] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#8C1D24] font-medium">
            Methodological Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111827] mt-2 tracking-tight">
            Research Designs &amp; Analytical Rigor
          </h2>
          <p className="text-[#475569] mt-2.5 text-base leading-relaxed">
            Every study is built to answer how messages work in practice—pairing
            causal experiments and computational linguistics with qualitative depth
            and human-verified AI workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left selector list */}
          <div className="lg:col-span-5 space-y-2.5">
            {researchDesigns.map((design) => {
              const isSelected = design.id === selectedId;
              return (
                <button
                  key={design.id}
                  type="button"
                  onClick={() => setSelectedId(design.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer relative ${
                    isSelected
                      ? "bg-[#FAF9F6] border-[#8C1D24] shadow-2xs"
                      : "bg-white border-[#E6E2DA] hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-mono text-xs font-semibold px-2 py-1 rounded-md ${
                        isSelected
                          ? "bg-[#8C1D24] text-white"
                          : "bg-[#F1EFEA] text-[#475569]"
                      }`}
                    >
                      {design.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-[#111827]">
                        {design.title}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5 leading-snug">
                        {design.lead}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="bg-[#FAF9F6] border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#E6E2DA] pb-4">
                  <div className="flex items-center gap-2.5">
                    <Compass className="w-5 h-5 text-[#0F5C6E]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#0F5C6E] font-semibold">
                      Design Module {current.number}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#64748B]">
                    Applied Method
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#111827]">
                    {current.title}
                  </h3>
                  <p className="text-[#334155] mt-3 leading-relaxed text-base">
                    {current.description}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2.5">
                    Core Techniques &amp; Instruments
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {current.tools.map((tool) => (
                      <div
                        key={tool}
                        className="flex items-center gap-2 bg-white border border-[#E6E2DA] rounded-lg px-3.5 py-2.5 text-sm text-[#111827]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#8C1D24] shrink-0" />
                        <span>{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-[#E6E2DA] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                      Featured Application
                    </span>
                    <p className="text-sm font-semibold text-[#111827] mt-0.5">
                      {current.exampleProject}
                    </p>
                  </div>
                  <a
                    href="#research"
                    className="text-xs font-semibold text-[#8C1D24] hover:underline shrink-0"
                  >
                    View in Research Projects →
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
