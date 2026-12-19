import {
  FlaskConical,
  BookOpen,
  Compass,
  Mail,
  Plus,
  ArrowRight,
  Database,
  Newspaper,
} from "lucide-react";

export default function OverviewTab({
  projects,
  publications,
  designs,
  articles,
  messages,
  onNavigateTab,
}) {
  const unreadCount = messages.filter((m) => !m.isRead).length;

  const projectsByCategory = projects.reduce((acc, item) => {
    const key = item.category || "Uncategorized";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const pubsByType = publications.reduce((acc, item) => {
    const key = item.type || "Other";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const kpis = [
    {
      label: "Research Projects",
      value: projects.length,
      sub: "Live on portfolio",
      icon: FlaskConical,
      accent: "text-[#8C1D24] bg-[#8C1D24]/10",
      tab: "projects",
    },
    {
      label: "Publications",
      value: publications.length,
      sub: "Peer-reviewed & academic",
      icon: BookOpen,
      accent: "text-[#0F5C6E] bg-[#0F5C6E]/10",
      tab: "publications",
    },
    {
      label: "Research Designs",
      value: designs.length,
      sub: "Methodological modules",
      icon: Compass,
      accent: "text-[#111827] bg-[#111827]/10",
      tab: "designs",
    },
    {
      label: "Articles",
      value: articles.length,
      sub: "Drafts and published writing",
      icon: Newspaper,
      accent: "text-[#8C1D24] bg-[#8C1D24]/10",
      tab: "articles",
    },
    {
      label: "Messages Inbox",
      value: messages.length,
      sub: unreadCount > 0 ? `${unreadCount} unread inquiry` : "All caught up",
      icon: Mail,
      accent:
        unreadCount > 0
          ? "text-[#8C1D24] bg-[#8C1D24]/10"
          : "text-emerald-700 bg-emerald-100",
      tab: "messages",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      <div className="bg-white border border-[#E6E2DA] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-medium text-[#111827]">
              Supabase Live Workspace Connected
            </h2>
            <p className="text-xs text-[#64748B]">
              Updates made here are stored in Supabase and reflected immediately on the public site.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab("projects")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#8C1D24] text-white text-xs font-medium hover:bg-[#72151B] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Project</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("publications")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F5C6E] text-white text-xs font-medium hover:bg-[#0B4756] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Publication</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("designs")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#111827] text-white text-xs font-medium hover:bg-[#334155] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Design</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("articles")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E6E2DA] bg-white text-[#111827] text-xs font-medium hover:border-[#8C1D24] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Write Article</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="text-left bg-white border border-[#E6E2DA] rounded-2xl p-5 hover:border-[#8C1D24]/40 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`p-2 rounded-xl ${card.accent}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#8C1D24] transition-colors" />
              </div>
              <div className="font-serif text-3xl font-semibold text-[#111827]">
                {card.value}
              </div>
              <div className="text-sm font-medium text-[#111827] mt-0.5">
                {card.label}
              </div>
              <div className="text-xs text-[#64748B] mt-0.5">{card.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Breakdown & Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E6E2DA] rounded-2xl p-5">
            <h3 className="font-serif text-lg font-medium text-[#111827] mb-3">
              Projects by Domain
            </h3>
            <div className="space-y-2">
              {Object.entries(projectsByCategory).map(([cat, count]) => (
                <div
                  key={cat}
                  className="flex items-center justify-between text-sm py-1.5 border-b border-[#F1EFEA] last:border-0"
                >
                  <span className="text-[#334155]">{cat}</span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#111827]">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E6E2DA] rounded-2xl p-5">
            <h3 className="font-serif text-lg font-medium text-[#111827] mb-3">
              Publications by Venue Type
            </h3>
            <div className="space-y-2">
              {Object.entries(pubsByType).map(([type, count]) => (
                <div
                  key={type}
                  className="flex items-center justify-between text-sm py-1.5 border-b border-[#F1EFEA] last:border-0"
                >
                  <span className="text-[#334155]">{type}</span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#111827]">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E6E2DA] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-medium text-[#111827]">
              Recent Messages
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("messages")}
              className="text-xs font-semibold text-[#8C1D24] hover:underline cursor-pointer"
            >
              Open Inbox →
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B] bg-[#FAF9F6] rounded-xl border border-dashed border-[#E6E2DA]">
              No inquiries received yet. Messages sent from the public Contact form will appear here.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg.id}
                  className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#111827] truncate">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#8C1D24] text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#0F5C6E] font-mono mt-0.5">
                      {msg.topic} · {msg.email}
                    </p>
                    <p className="text-xs text-[#475569] mt-1 line-clamp-2">
                      {msg.message}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-[#64748B] shrink-0">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
