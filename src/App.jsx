import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ResearchProjectsSection from "./components/ResearchProjectsSection";
import PublicationsSection from "./components/PublicationsSection";
import ResearchDesignsSection from "./components/ResearchDesignsSection";
import AboutCvSection from "./components/AboutCvSection";
import ContactFooter from "./components/ContactFooter";

const sectionIds = ["overview", "research", "publications", "designs", "about-cv", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 140;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111827]">
        <Navbar activeSection={activeSection} />
        <main className="flex-1">
          <HeroSection />
          <ResearchProjectsSection />
          <PublicationsSection />
          <ResearchDesignsSection />
          <AboutCvSection />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
