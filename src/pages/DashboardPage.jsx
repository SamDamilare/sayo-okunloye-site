import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FlaskConical,
  BookOpen,
  Compass,
  Mail,
  ArrowLeft,
  RefreshCw,
  LogOut,
  Lock,
  Database,
  Newspaper,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { useSiteData } from "../context/SiteDataContext";
import { fetchDashboardArticles, fetchMessages } from "../services/supabaseApi";
import OverviewTab from "../components/dashboard/OverviewTab";
import ProjectsManager from "../components/dashboard/ProjectsManager";
import PublicationsManager from "../components/dashboard/PublicationsManager";
import DesignsManager from "../components/dashboard/DesignsManager";
import MessagesInbox from "../components/dashboard/MessagesInbox";
import ArticlesManager from "../components/dashboard/ArticlesManager";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Research Projects", icon: FlaskConical },
  { id: "publications", label: "Publications", icon: BookOpen },
  { id: "articles", label: "Articles", icon: Newspaper },
  { id: "designs", label: "Research Designs", icon: Compass },
  { id: "messages", label: "Messages", icon: Mail },
];

export default function DashboardPage() {
  const { projects, publications, designs, refreshData } = useSiteData();
  const [activeTab, setActiveTab] = useState("overview");
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [messages, setMessages] = useState([]);
  const [articles, setArticles] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = useCallback(async () => {
    if (!isSupabaseConfigured || !session) return;
    setRefreshing(true);
    try {
      await refreshData();
      const [messageResult, articleResult] = await Promise.allSettled([
        fetchMessages(),
        fetchDashboardArticles(),
      ]);
      if (messageResult.status === "fulfilled") setMessages(messageResult.value);
      if (articleResult.status === "fulfilled") setArticles(articleResult.value);
      if (messageResult.status === "rejected") console.error("Inbox load error:", messageResult.reason);
      if (articleResult.status === "rejected") console.error("Article load error:", articleResult.reason);
    } catch (err) {
      console.error("Dashboard load error:", err);
    } finally {
      setRefreshing(false);
    }
  }, [session, refreshData]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadDashboardData();
    }
  }, [session, loadDashboardData]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError("");
    setSigningIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
    } catch (err) {
      setAuthError(err.message || "Invalid email or password.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setMessages([]);
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  // 1. Setup guide when Supabase env vars are missing
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#111827] flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8C1D24]/10 text-[#8C1D24] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-medium text-[#111827]">
                Connect Your Supabase Backend
              </h1>
              <p className="text-xs text-[#64748B]">
                Researcher Dashboard · Dr. Sayo Okunloye
              </p>
            </div>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed">
            The public portfolio is running with local fallback data. To enable live storage
            for research projects, publications, research designs, and contact messages,
            connect your Supabase project:
          </p>

          <ol className="space-y-3 text-sm text-[#334155] list-decimal list-inside bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl p-4">
            <li>
              Copy <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">.env.example</code> to{" "}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">.env</code> and add your{" "}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">VITE_SUPABASE_URL</code> and{" "}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">VITE_SUPABASE_ANON_KEY</code>.
            </li>
            <li>
              Run <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">supabase/schema.sql</code> inside your Supabase Dashboard → SQL Editor to create all 5 tables and RLS policies.
            </li>
            <li>
              In Supabase → Authentication → Users, click <strong>Add User</strong> to create your researcher login email &amp; password, then restart <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E6E2DA]">npm run dev</code>.
            </li>
          </ol>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827] text-white text-sm font-medium hover:bg-[#8C1D24] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Site</span>
          </Link>
        </div>
      </div>
    );
  }

  // 2. Loading auth state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#8C1D24]" />
      </div>
    );
  }

  // 3. Sign-in screen (Supabase Auth)
  if (!session) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#111827] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-[#E6E2DA] text-[11px] font-mono uppercase tracking-wider text-[#0F5C6E]">
              <Lock className="w-3.5 h-3.5" />
              <span>Supabase Authenticated Portal</span>
            </div>
            <h1 className="font-serif text-3xl font-medium text-[#111827]">
              Researcher Dashboard
            </h1>
            <p className="text-sm text-[#475569]">
              Sign in with your Supabase account to manage research projects,
              publications, designs, and inbox messages.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label
                htmlFor="dash-email"
                className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
              >
                Email
              </label>
              <input
                id="dash-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="oluwabusayo.okunloye@ttu.edu"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] text-sm focus:outline-none focus:border-[#8C1D24]"
              />
            </div>

            <div>
              <label
                htmlFor="dash-password"
                className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
              >
                Password
              </label>
              <input
                id="dash-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] text-sm focus:outline-none focus:border-[#8C1D24]"
              />
            </div>

            {authError && (
              <p className="text-xs text-[#8C1D24] bg-[#8C1D24]/10 border border-[#8C1D24]/20 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C1D24] text-white text-sm font-medium hover:bg-[#72151B] transition-colors cursor-pointer disabled:opacity-60"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Sign In to Dashboard</span>
            </button>
          </form>

          <div className="pt-2 border-t border-[#E6E2DA] flex items-center justify-between text-xs text-[#64748B]">
            <Link to="/" className="hover:text-[#111827] inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Portfolio</span>
            </Link>
            <span>Dr. Sayo Okunloye</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. Authenticated Researcher Dashboard
  return (
    <div className="dashboard-shell min-h-screen bg-[#FAF9F6] text-[#111827] flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#8C1D24] text-white font-serif font-semibold flex items-center justify-center">
              SO
            </span>
            <div>
              <span className="block font-serif text-lg font-medium text-[#111827] leading-tight">
                Researcher Dashboard
              </span>
              <span className="block text-[11px] font-mono text-[#64748B]">
                {session.user?.email}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadDashboardData}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] text-xs font-medium text-[#334155] hover:text-[#111827] cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E2DA] bg-white text-xs font-medium text-[#334155] hover:text-[#8C1D24]"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] text-white text-xs font-medium hover:bg-[#8C1D24] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#F1EFEA] flex items-center gap-1 overflow-x-auto py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-[#8C1D24] text-white"
                    : "text-[#475569] hover:text-[#111827] hover:bg-[#FAF9F6]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === "messages" && unreadCount > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-white text-[#8C1D24]"
                        : "bg-[#8C1D24] text-white"
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <OverviewTab
            projects={projects}
            publications={publications}
            designs={designs}
            articles={articles}
            messages={messages}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === "projects" && (
          <ProjectsManager projects={projects} onChanged={loadDashboardData} />
        )}
        {activeTab === "publications" && (
          <PublicationsManager
            publications={publications}
            onChanged={loadDashboardData}
          />
        )}
        {activeTab === "articles" && (
          <ArticlesManager articles={articles} onChanged={loadDashboardData} />
        )}
        {activeTab === "designs" && (
          <DesignsManager designs={designs} onChanged={loadDashboardData} />
        )}
        {activeTab === "messages" && (
          <MessagesInbox messages={messages} onChanged={loadDashboardData} />
        )}
      </main>
    </div>
  );
}
