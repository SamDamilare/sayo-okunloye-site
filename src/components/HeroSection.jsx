import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, BookOpen, FileText, GraduationCap, Sparkles } from "lucide-react";
import { profile } from "../data/researcherData";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#E6E2DA] bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6] to-[#F3F0EA]/60"
    >
      {/* Subtle scholarly grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#D6D0C4 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Scholarly Positioning */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E6E2DA] shadow-2xs"
            >
              <GraduationCap className="w-4 h-4 text-[#8C1D24]" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#334155]">
                {profile.heroEyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.02em] leading-[1.1] text-[#111827]"
            >
              How stories are told, how they spread, and how they shape{" "}
              <span className="italic text-[#8C1D24]">public trust</span>.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl"
            >
              {profile.heroSubtitle}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo("research")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#8C1D24] text-white text-sm font-medium hover:bg-[#72151B] transition-all shadow-sm cursor-pointer"
              >
                <span>Explore Research Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("publications")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#D8D3C8] text-[#111827] text-sm font-medium hover:border-[#8C1D24]/50 hover:text-[#8C1D24] transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#0F5C6E]" />
                <span>Publications</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo("about-cv")}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-[#475569] hover:text-[#111827] text-sm font-medium transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Curriculum Vitae</span>
              </button>
            </motion.div>

            {/* Key Evidence Metrics */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              {profile.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-white/90 border border-[#E6E2DA] rounded-xl px-4 py-3.5 shadow-2xs"
                >
                  <div className="font-serif text-2xl font-semibold text-[#111827]">
                    {m.value}
                  </div>
                  <div className="text-xs text-[#64748B] leading-snug mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none bg-white border border-[#E6E2DA] rounded-2xl p-3.5 shadow-[0_20px_50px_-15px_rgba(17,24,39,0.1)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFECE5]">
                {!imgError ? (
                  <img
                    src={profile.portraitSrc}
                    alt={profile.portraitAlt}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E6E0D3]">
                    <div className="w-20 h-20 rounded-full bg-[#8C1D24] text-white font-serif text-3xl flex items-center justify-center mb-4">
                      SO
                    </div>
                    <p className="font-serif text-xl text-[#111827] font-medium">
                      {profile.fullName}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      {profile.credentials}
                    </p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/45 to-transparent p-5 text-white">
                  <p className="font-serif text-xl font-medium leading-tight">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-white/85 mt-1">
                    Instructor of Research Methods · {profile.affiliation}
                  </p>
                </div>
              </div>

              <div className="mt-3 px-2 py-2 flex items-center justify-between gap-3 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F5C6E]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Public Data → Organizational Decisions
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  TTU PhD
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
