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
} from "../services/supabaseApi";

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [projects, setProjects] = useState(fallbackProjects);
  const [publications, setPublications] = useState(fallbackPublications);
  const [designs, setDesigns] = useState(fallbackDesigns);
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
      setDataSource("local-fallback");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const [projData, pubData, designData] = await Promise.all([
        fetchProjects(),
        fetchPublications(),
        fetchDesigns(),
      ]);

      setProjects(projData);
      setPublications(pubData);
      setDesigns(designData);
      setDataSource("supabase");
    } catch (err) {
      console.error("Failed to fetch data from Supabase, using fallback:", err);
      setError(err.message || "Unable to load live Supabase data.");
      setDataSource("local-fallback");
    } finally {
      setLoading(false);
    }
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
