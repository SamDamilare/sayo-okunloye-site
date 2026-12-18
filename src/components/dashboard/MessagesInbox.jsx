import { useState } from "react";
import { Mail, Check, MailOpen, Trash2, Building2 } from "lucide-react";
import { toggleMessageRead, deleteMessage } from "../../services/supabaseApi";

export default function MessagesInbox({ messages, onChanged }) {
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const visibleMessages =
    filter === "All"
      ? messages
      : filter === "Unread"
      ? messages.filter((m) => !m.isRead)
      : messages.filter((m) => m.isRead);

  const handleToggleRead = async (msg) => {
    setError("");
    try {
      await toggleMessageRead(msg.id, !msg.isRead);
      await onChanged();
    } catch (err) {
      setError(err.message || "Unable to update message status.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteMessage(id);
      await onChanged();
    } catch (err) {
      setError(err.message || "Unable to delete message.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {["All", "Unread", "Read"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                filter === tab
                  ? "bg-[#111827] text-white border-[#111827]"
                  : "bg-white text-[#475569] border-[#E6E2DA]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[#64748B]">
          Showing {visibleMessages.length} of {messages.length} inquiries
        </span>
      </div>

      {error && (
        <p className="text-xs text-[#8C1D24] bg-[#8C1D24]/10 border border-[#8C1D24]/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {visibleMessages.length === 0 ? (
        <div className="bg-white border border-[#E6E2DA] rounded-2xl p-12 text-center space-y-2">
          <Mail className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="font-serif text-lg text-[#111827]">
            No messages in this view
          </p>
          <p className="text-xs text-[#64748B]">
            Inquiries submitted through the public site contact form are stored in Supabase and appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMessages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-white border rounded-2xl p-5 sm:p-6 transition-colors ${
                msg.isRead
                  ? "border-[#E6E2DA]"
                  : "border-[#8C1D24]/45 shadow-2xs"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-serif text-xl font-medium text-[#111827]">
                      {msg.name}
                    </h4>
                    {!msg.isRead && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#8C1D24] text-white">
                        Unread
                      </span>
                    )}
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E6E2DA] text-[#0F5C6E]">
                      {msg.topic}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: ${msg.topic}`
                      )}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#8C1D24] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{msg.email}</span>
                    </a>
                    {msg.organization && (
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#64748B]" />
                        <span>{msg.organization}</span>
                      </span>
                    )}
                    <span className="font-mono text-[#64748B]">
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="text-sm text-[#334155] leading-relaxed bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl p-4 whitespace-pre-wrap">
                    {msg.message}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleRead(msg)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] hover:bg-white text-xs font-medium text-[#334155] cursor-pointer"
                  >
                    {msg.isRead ? (
                      <>
                        <MailOpen className="w-3.5 h-3.5" />
                        <span>Mark Unread</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Mark Read</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E2DA] text-xs font-medium text-[#8C1D24] hover:bg-[#8C1D24]/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
