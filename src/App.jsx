import { lazy, Suspense, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SiteDataProvider } from "./context/SiteDataContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ResearchProjectsSection from "./components/ResearchProjectsSection";
import PublicationsSection from "./components/PublicationsSection";
import ResearchDesignsSection from "./components/ResearchDesignsSection";
import AboutCvSection from "./components/AboutCvSection";
import ContactFooter from "./components/ContactFooter";
import ArticlesSection from "./components/ArticlesSection";
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));

const sectionIds = ["overview", "research", "publications", "articles", "designs", "about-cv", "contact"];

function PublicPortfolioPage() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }
      const marker = window.scrollY + 180;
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
    <div className="portfolio-shell min-h-screen flex flex-col bg-paper text-ink">
      <Navbar activeSection={activeSection} />
      <main className="flex-1">
        <HeroSection />
        <ResearchProjectsSection />
        <PublicationsSection />
        <ArticlesSection />
        <ResearchDesignsSection />
        <AboutCvSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <BrowserRouter>
          <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-paper text-sm text-muted">Loading page…</main>}>
            <Routes>
              <Route path="/" element={<PublicPortfolioPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/articles/:slug" element={<ArticlePage />} />
              <Route path="*" element={<PublicPortfolioPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SiteDataProvider>
    </MotionConfig>
  );
}
