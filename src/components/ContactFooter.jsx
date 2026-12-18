import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Send, MapPin, ArrowUpRight, LayoutDashboard, Loader2 } from "lucide-react";
import { profile } from "../data/researcherData";
import { isSupabaseConfigured } from "../lib/supabase";
import { submitContactMessage } from "../services/supabaseApi";

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState(null); // "supabase" | "mailto" | null
  const [submitError, setSubmitError] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    organization: "",
    topic: "Research Collaboration",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!isSupabaseConfigured) {
      setSubmittedMode("mailto");
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage(formState);
      setSubmittedMode("supabase");
    } catch (err) {
      setSubmitError(err.message || "Unable to send message right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedMode(null);
    setSubmitError("");
    setFormState({
      name: "",
      email: "",
      organization: "",
      topic: "Research Collaboration",
      message: "",
    });
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${formState.topic}] Inquiry from ${formState.name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `${formState.message}\n\n— ${formState.name} (${formState.email})${
      formState.organization ? ` · ${formState.organization}` : ""
    }`
  )}`;

  return (
    <>
      <section id="contact" className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#8C1D24] font-medium">
                  Connect
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111827] mt-2 tracking-tight">
                  Research Inquiries &amp; Collaborations
                </h2>
                <p className="text-[#475569] mt-3 leading-relaxed">
                  Available for faculty and postdoctoral opportunities, interdisciplinary
                  research grants, invited talks, and audience &amp; crisis communication
                  advisory.
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-[#E6E2DA] rounded-2xl p-5 space-y-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Direct Academic Email
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#111827] hover:text-[#8C1D24] transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-[#8C1D24] shrink-0" />
                      <span>{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E6E2DA] text-xs font-medium text-[#475569] hover:text-[#111827] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-700" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E2DA] flex items-center gap-2 text-sm text-[#475569]">
                  <MapPin className="w-4 h-4 text-[#0F5C6E] shrink-0" />
                  <span>{profile.affiliation} · Lubbock, Texas</span>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 bg-[#FAF9F6] border border-[#E6E2DA] rounded-2xl p-6 sm:p-8"
            >
              {submittedMode === "supabase" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#111827]">
                    Inquiry Sent Successfully
                  </h3>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    Thank you, <span className="font-semibold">{formState.name}</span>. Your
                    message has been delivered to Dr. Okunloye&apos;s researcher dashboard inbox.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2.5 rounded-xl border border-[#E6E2DA] bg-white text-sm font-medium text-[#334155] hover:text-[#111827] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : submittedMode === "mailto" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#111827]">
                    Message Draft Ready
                  </h3>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    Supabase environment variables are not connected yet, so click below to
                    send your prepared inquiry directly via your email client to{" "}
                    <span className="font-semibold">{profile.email}</span>.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8C1D24] text-white text-sm font-medium hover:bg-[#72151B]"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedMode(null)}
                      className="px-4 py-2.5 rounded-xl border border-[#E6E2DA] bg-white text-sm font-medium text-[#334155] cursor-pointer"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Dr. Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#111827] focus:outline-none focus:border-[#8C1D24]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="alex.morgan@university.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#111827] focus:outline-none focus:border-[#8C1D24]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
                      >
                        Institution / Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            organization: e.target.value,
                          }))
                        }
                        placeholder="University or Research Lab"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#111827] focus:outline-none focus:border-[#8C1D24]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
                      >
                        Inquiry Focus
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, topic: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#111827] focus:outline-none focus:border-[#8C1D24]"
                      >
                        <option>Research Collaboration</option>
                        <option>Academic Position / Postdoctoral Inquiry</option>
                        <option>Speaking / Invited Lecture</option>
                        <option>Audience &amp; Crisis Insights Consulting</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-[#475569] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Share details on your research question, role, or timeline..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E2DA] text-sm text-[#111827] focus:outline-none focus:border-[#8C1D24]"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-[#8C1D24] bg-[#8C1D24]/10 border border-[#8C1D24]/20 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] text-white text-sm font-medium hover:bg-[#8C1D24] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {isSupabaseConfigured ? "Send Message" : "Prepare Inquiry Email"}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E6E2DA] bg-[#FAF9F6] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            <span className="font-serif text-sm font-medium text-[#111827]">
              {profile.fullName}
            </span>{" "}
            · {profile.credentials}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[#8C1D24] transition-colors"
            >
              {profile.email}
            </a>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#8C1D24] transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Researcher Dashboard</span>
            </Link>
            <a href="#overview" className="hover:text-[#111827] transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
