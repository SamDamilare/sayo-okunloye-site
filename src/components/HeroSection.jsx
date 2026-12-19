import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BookOpen, FileText } from "lucide-react";
import { profile } from "../data/researcherData";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="overview" className="relative overflow-hidden border-b border-[#E6E2DA] bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="order-2 space-y-6 lg:order-1 lg:col-span-7 lg:space-y-7">
          <motion.p variants={reveal} initial="hidden" animate="visible" custom={0} className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#8C1D24]">
            <span className="h-px w-8 bg-[#8C1D24]" />{profile.heroEyebrow}
          </motion.p>

          <motion.h1 variants={reveal} initial="hidden" animate="visible" custom={1} className="max-w-4xl font-serif text-5xl font-medium leading-[1.02] tracking-[-0.035em] text-[#111827] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            How stories shape <span className="italic text-[#8C1D24]">public trust.</span>
          </motion.h1>

          <motion.p variants={reveal} initial="hidden" animate="visible" custom={2} className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {profile.heroSubtitle}
          </motion.p>

          <motion.div variants={reveal} initial="hidden" animate="visible" custom={3} className="flex flex-wrap items-center gap-3 pt-1">
            <button type="button" onClick={() => scrollTo("research")} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#8C1D24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B]">
              Explore the research <ArrowDownRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scrollTo("publications")} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#8C1D24] hover:text-[#8C1D24]">
              <BookOpen className="h-4 w-4" /> Publications
            </button>
            <button type="button" onClick={() => scrollTo("about-cv")} className="inline-flex min-h-12 items-center gap-2 px-2 py-3 text-sm font-medium text-[#475569] transition-colors hover:text-[#111827]">
              <FileText className="h-4 w-4" /> Curriculum vitae <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          <motion.div variants={reveal} initial="hidden" animate="visible" custom={4} className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#E6E2DA] pt-5 text-sm text-[#475569]">
            <span><strong className="font-serif text-2xl font-medium text-[#111827]">45</strong><span className="ml-2">NSF facilities interviewed</span></span>
            <span><strong className="font-serif text-2xl font-medium text-[#111827]">5+</strong><span className="ml-2">peer-reviewed venues</span></span>
            <span className="text-xs uppercase tracking-wider text-[#64748B]">{profile.affiliation}</span>
          </motion.div>
        </div>

        <motion.figure initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#EFECE5]">
            {!imageFailed ? (
              <img src={profile.portraitSrc} alt={profile.portraitAlt} onError={() => setImageFailed(true)} className="h-full w-full object-cover object-top" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <span className="font-serif text-6xl font-medium text-[#8C1D24]">SO</span>
                <p className="mt-3 font-serif text-xl text-[#111827]">{profile.fullName}</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111827]/80 to-transparent px-5 pb-5 pt-16 text-white sm:px-6 sm:pb-6">
              <p className="font-serif text-xl font-medium">{profile.fullName}</p>
              <p className="mt-1 text-sm text-white/85">Researcher &amp; instructor · {profile.affiliation}</p>
            </div>
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 px-1 text-xs text-[#64748B]">
            <span>Media · Health · Institutional trust</span>
            <span className="font-mono uppercase tracking-wider">PhD</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
