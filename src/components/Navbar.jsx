import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "../data/researcherData";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research Projects" },
  { id: "publications", label: "Publications" },
  { id: "articles", label: "Articles" },
  { id: "designs", label: "Research Designs" },
  { id: "about-cv", label: "About & CV" },
];

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E6E2DA] shadow-[0_1px_12px_rgba(17,24,39,0.04)]"
          : "bg-[#FAF9F6]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("overview");
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#8C1D24] text-white font-serif font-semibold text-base flex items-center justify-center tracking-tight shadow-xs group-hover:bg-[#72151B] transition-colors">
            SO
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-[17px] font-semibold text-[#111827] tracking-tight">
              {profile.shortName}
            </span>
            <span className="hidden sm:block text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
              Media &amp; Communication
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? "text-[#8C1D24]" : "text-[#475569] hover:text-[#111827]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2.5 -bottom-[1px] h-[2px] bg-[#8C1D24] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111827] text-white text-sm font-medium hover:bg-[#8C1D24] transition-colors shadow-xs"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-[#E6E2DA] bg-white text-[#111827] hover:bg-[#F3F1EC]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden border-t border-[#E6E2DA] bg-[#FAF9F6] overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                    activeSection === item.id
                      ? "bg-[#8C1D24]/10 text-[#8C1D24]"
                      : "text-[#334155] hover:bg-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#111827] text-center mt-2"
              >
                Contact &amp; Inquiries
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
