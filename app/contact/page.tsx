"use client";
import { useState } from "react";
import { Send, Mail } from "lucide-react";
import { FaXTwitter, FaTelegram, FaLinkedin, FaDiscord } from "react-icons/fa6";

const socials = [
  {
    icon: FaXTwitter,
    label: "X / Twitter",
    handle: "@mfonusoro",
    href: "https://x.com/mfonusoro",
    desc: "Follow for threads, insights, and Web3 content.",
    color: "hover:border-white/30 hover:text-white",
  },
  {
    icon: FaTelegram,
    label: "Telegram",
    handle: "@mfonusoro",
    href: "https://t.me/mfonusoro",
    desc: "Best for quick conversations and project discussions.",
    color: "hover:border-[#29B6F6]/30 hover:text-[#29B6F6]",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    handle: "Mfon Usoro",
    href: "https://linkedin.com/in/mfonusoro",
    desc: "Professional profile and work history.",
    color: "hover:border-[#0A66C2]/30 hover:text-[#0A66C2]",
  },
  {
    icon: FaDiscord,
    label: "Discord",
    handle: "mfonusoro",
    href: "https://discord.com/users/mfonusoro",
    desc: "Reach out for community or moderation enquiries.",
    color: "hover:border-[#5865F2]/30 hover:text-[#5865F2]",
  },
];

const subjects = [
  "Community Management",
  "Content Strategy",
  "Growth Campaigns",
  "Ambassador Programme",
  "Software Testing",
  "Data Analysis",
  "Onboarding",
  "Other / General",
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate submission (replace with real API route or Formspree endpoint)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <>
      {/* ── HEADER ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#0A84FF] opacity-[0.06] blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Contact</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Let&apos;s build something
            <br />
            <span className="text-[#0A84FF]">great together.</span>
          </h1>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            Open to new projects, roles, and collaborations. Drop a message and I&apos;ll get back to you promptly.
          </p>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* ── LEFT: Info ── */}
            <div className="lg:col-span-2 space-y-8">
              {/* Direct email */}
              <div className="glass-blue rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Mail size={18} className="text-[#0A84FF]" />
                  <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-wider">Direct Email</p>
                </div>
                <a
                  href="mailto:successdavidpraise99@gmail.com"
                  className="text-white font-semibold text-sm hover:text-[#0A84FF] transition-colors break-all"
                >
                  successdavidpraise99@gmail.com
                </a>
                <p className="text-[#666] text-xs mt-2 leading-relaxed">
                  For collaboration proposals, hire enquiries, or project briefs — email is the fastest route.
                </p>
              </div>

              {/* Social links */}
              <div>
                <p className="text-xs font-bold text-[#555] uppercase tracking-widest mb-4">Connect</p>
                <div className="space-y-3">
                  {socials.map(({ icon: Icon, label, handle, href, desc, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-start gap-4 glass rounded-xl p-4 text-[#888] border border-white/5 transition-all duration-200 group ${color}`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm group-hover:text-inherit transition-colors">{label}</p>
                        <p className="text-xs text-[#666] mb-1">{handle}</p>
                        <p className="text-xs text-[#555] leading-relaxed">{desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Available</span>
                </div>
                <p className="text-white font-semibold text-sm mb-1">Open to new projects & roles</p>
                <p className="text-[#666] text-xs leading-relaxed">
                  Currently taking on new clients across all seven service areas. Typical response time: under 24 hours.
                </p>
              </div>
            </div>

            {/* ── RIGHT: Form ── */}
            <div className="lg:col-span-3">
              <div className="glass rounded-3xl p-8 md:p-10">
                {status === "sent" ? (
                  <div className="text-center py-12">
                    <div className="text-5xl mb-6">🎉</div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message received!</h3>
                    <p className="text-[#888] mb-8">
                      Thanks for reaching out. I&apos;ll be in touch within 24 hours.
                    </p>
                    <button
                      onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                      className="px-6 py-3 rounded-xl bg-[#0A84FF] text-white font-bold text-sm hover:bg-[#0066CC] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-1">Send a message</p>
                      <p className="text-[#888] text-sm">Fill in the form below and I&apos;ll get back to you promptly.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-[#888] mb-2 uppercase tracking-wider">Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#0A84FF] focus:bg-[#0A84FF]/5 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#888] mb-2 uppercase tracking-wider">Email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#0A84FF] focus:bg-[#0A84FF]/5 transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-[#888] mb-2 uppercase tracking-wider">Service Area</label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#0A84FF] focus:bg-[#0A84FF]/5 transition-all duration-200 appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#111]">Select a service area...</option>
                        {subjects.map((s) => (
                          <option key={s} value={s} className="bg-[#111]">{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-[#888] mb-2 uppercase tracking-wider">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        placeholder="Tell me about your project, goals, and what you need help with..."
                        value={form.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#555] text-sm focus:outline-none focus:border-[#0A84FF] focus:bg-[#0A84FF]/5 transition-all duration-200 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold text-base hover:bg-[#0066CC] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-[0_0_25px_rgba(10,132,255,0.4)] active:scale-[0.99]"
                    >
                      {status === "sending" ? (
                        <>
                          <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={18} />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[#555] text-center">
                      Your information is kept private and never shared.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
