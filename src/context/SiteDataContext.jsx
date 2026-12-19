import { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  researchProjects as fallbackProjects,
  publications as fallbackPublications,
  researchDesigns as fallbackDesigns,
} from "../data/researcherData";
import { isSupabaseConfigured } from "../lib/supabase";
import {
  fetchProjects,
  fetchPublications,
  fetchDesigns,
  fetchArticles,
} from "../services/supabaseApi";

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [projects, setProjects] = useState(fallbackProjects);
  const [publications, setPublications] = useState(fallbackPublications);
  const [designs, setDesigns] = useState(fallbackDesigns);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [dataSource, setDataSource] = useState(
    isSupabaseConfigured ? "supabase" : "local-fallback"
  );
  const [error, setError] = useState(null);

  const refreshData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjects(fallbackProjects);
      setPublications(fallbackPublications);
      setDesigns(fallbackDesigns);
      setArticles([]);
      setDataSource("local-fallback");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    const results = await Promise.allSettled([
      fetchProjects(),
      fetchPublications(),
      fetchDesigns(),
      fetchArticles(),
    ]);
    const setters = [setProjects, setPublications, setDesigns, setArticles];
    let firstError = null;

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        setters[index](result.value);
      } else if (!firstError) {
        firstError = result.reason;
      }
    });

    if (firstError) {
      setError(firstError.message || "Some live portfolio content could not be loaded.");
      setDataSource("partial");
    } else {
      setDataSource("supabase");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <SiteDataContext.Provider
      value={{
        projects,
        publications,
        designs,
        articles,
        loading,
        dataSource,
        error,
        refreshData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used inside SiteDataProvider");
  }
  return ctx;
}
