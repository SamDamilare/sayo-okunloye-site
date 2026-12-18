import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Printer, Wrench, Award } from "lucide-react";
import { profile, roleTracks, toolkit, cvTimeline } from "../data/researcherData";

export default function AboutCvSection() {
  return (
    <section id="about-cv" className="py-16 lg:py-24 border-b border-[#E6E2DA] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Biography & Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C1D24] font-medium">
              Personal Profile
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111827] mt-2 tracking-tight">
              Turning Public Data into Strategic &amp; Scholarly Clarity
            </h2>
            <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
              Bridging academic rigor in communication science with practical
              newsroom and digital audience experience.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#334155] text-base leading-relaxed">
            <p className="text-[#111827] font-medium text-lg leading-relaxed">
              {profile.bioLead}
            </p>
            {profile.bioParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Roles I'm Pursuing */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0F5C6E] font-medium">
              Collaborations &amp; Opportunities
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#111827] mt-1">
              Roles &amp; Research Directions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roleTracks.map((track, idx) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white border border-[#E6E2DA] rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md mb-3 ${
                      track.accent === "crimson"
                        ? "bg-[#8C1D24]/10 text-[#8C1D24]"
                        : track.accent === "teal"
                        ? "bg-[#0F5C6E]/10 text-[#0F5C6E]"
                        : "bg-[#111827]/10 text-[#111827]"
                    }`}
                  >
                    {track.category}
                  </span>
                  <p className="text-sm text-[#475569] leading-relaxed mb-4">
                    {track.summary}
                  </p>
                  <ul className="space-y-2 border-t border-[#E6E2DA] pt-4">
                    {track.roles.map((r) => (
                      <li
                        key={r}
                        className="text-sm font-medium text-[#111827] flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8C1D24] mt-2 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Methods & Tools */}
        <div className="bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-4">
            <Wrench className="w-4 h-4 text-[#0F5C6E]" />
            <h3 className="font-serif text-xl font-medium text-[#111827]">
              Analytical &amp; Research Toolkit
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {toolkit.map((item) => (
              <div
                key={item.name}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF9F6] border border-[#E6E2DA]"
              >
                <span className="text-sm font-medium text-[#111827]">
                  {item.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                  {item.group}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Curriculum Vitae Summary */}
        <div className="bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E2DA] pb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C1D24] font-medium">
                Curriculum Vitae
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#111827] mt-1">
                Academic Appointments &amp; Education
              </h3>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] text-white text-xs sm:text-sm font-medium hover:bg-[#8C1D24] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save CV as PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0F5C6E] font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {cvTimeline.education.map((edu) => (
                  <div
                    key={edu.title}
                    className="border-l-2 border-[#8C1D24]/30 pl-4 py-1"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                      {edu.period}
                    </span>
                    <h4 className="font-serif text-lg font-medium text-[#111827]">
                      {edu.title}
                    </h4>
                    <p className="text-sm font-medium text-[#8C1D24]">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0F5C6E] font-semibold">
                <Briefcase className="w-4 h-4" />
                <span>Research, Teaching &amp; Editorial Experience</span>
              </div>
              <div className="space-y-4">
                {cvTimeline.experience.map((exp) => (
                  <div
                    key={exp.title}
                    className="border-l-2 border-[#0F5C6E]/30 pl-4 py-1"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                      {exp.period}
                    </span>
                    <h4 className="font-serif text-lg font-medium text-[#111827]">
                      {exp.title}
                    </h4>
                    <p className="text-sm font-medium text-[#0F5C6E]">
                      {exp.institution}
                    </p>
                    <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                      {exp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="no-print rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] px-4 py-3 flex items-center gap-3 text-xs text-[#475569]">
            <Award className="w-4 h-4 text-[#8C1D24] shrink-0" />
            <span>
              Looking for the full multi-page academic CV PDF? Use{" "}
              <a
                href={`mailto:${profile.email}?subject=Curriculum%20Vitae%20Request`}
                className="font-semibold text-[#8C1D24] underline"
              >
                {profile.email}
              </a>{" "}
              to request a copy or attach your PDF inside{" "}
              <code className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">
                public/cv.pdf
              </code>
              .
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
