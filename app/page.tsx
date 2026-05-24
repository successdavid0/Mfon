"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FaXTwitter, FaTelegram, FaLinkedin, FaDiscord } from "react-icons/fa6";

const roles = [
  "Web3 Growth Contributor",
  "Community Manager",
  "Content Strategist",
  "Data Analyst",
  "Software Tester",
  "Onboarder",
  "Moderator",
];

const stats = [
  { value: "7+", label: "Core Specialisms" },
  { value: "20+", label: "Projects Contributed" },
  { value: "50K+", label: "Community Members" },
  { value: "3+", label: "Years in Web3" },
];

const services = [
  { emoji: "🌐", title: "Community Management", desc: "Building & moderating thriving Web3 communities" },
  { emoji: "✍️", title: "Content Strategy", desc: "Threads, articles, and campaign writing that convert" },
  { emoji: "📈", title: "Growth Campaigns", desc: "Ambassador programmes & ecosystem development" },
  { emoji: "🎨", title: "Graphic & Video", desc: "Meme campaigns, AI video, visual storytelling" },
  { emoji: "🔬", title: "Software Testing", desc: "Product QA, bug reporting & UX feedback" },
  { emoji: "📊", title: "Data Analysis", desc: "Community metrics & campaign performance reporting" },
  { emoji: "🚀", title: "Onboarding", desc: "Guiding new users into Web3 projects & ecosystems" },
];

const socials = [
  { icon: FaXTwitter, href: "https://x.com/mfonusoro", label: "Twitter/X" },
  { icon: FaTelegram, href: "https://t.me/deprofus", label: "Telegram" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/mfon-u-881647189", label: "LinkedIn" },
  { icon: FaDiscord, href: "https://discord.com/users/mfonusoro", label: "Discord" },
];

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setRoleIdx((i) => (i + 1) % roles.length);
        setFade(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#0A84FF] opacity-[0.06] blur-[140px] pointer-events-none" />
        <div className="absolute top-24 right-24 w-48 h-48 rounded-full bg-[#0A84FF] opacity-[0.04] blur-[60px] float pointer-events-none" />
        <div className="absolute bottom-32 left-16 w-32 h-32 rounded-full bg-[#0A84FF] opacity-[0.05] blur-[40px] float pointer-events-none" style={{ animationDelay: "2s" }} />

        <div className={`relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue mb-8">
            <span className="w-2 h-2 rounded-full bg-[#0A84FF] animate-pulse" />
            <span className="text-xs font-semibold text-[#0A84FF] tracking-widest uppercase">Available for new projects</span>
          </div>

          {/* Profile photo */}
          <div className="flex justify-center mb-8">
            <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden ring-4 ring-[#0A84FF]/40 glow-blue float">
              <Image src="/profile.jpg" alt="Mfon Usoro" fill className="object-cover" priority />
            </div>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-4">
            <span className="text-white">Mfon </span>
            <span className="text-[#0A84FF] glow-text">Usoro</span>
          </h1>

          {/* Cycling role */}
          <div className="h-10 flex items-center justify-center mb-6">
            <p className={`text-lg md:text-2xl font-medium text-[#aaa] transition-all duration-300 ${fade ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}`}>
              <span className="text-[#0A84FF] font-bold">— </span>
              {roles[roleIdx]}
            </p>
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-3xl font-bold text-white max-w-3xl mx-auto mb-4 leading-snug">
            Seven specialisms. One vision.{" "}
            <span className="text-[#0A84FF]">Zero compromises.</span>
          </p>
          <p className="text-base md:text-lg text-[#888] max-w-2xl mx-auto mb-10 leading-relaxed">
            Building Web3 communities, crafting content that converts, and driving measurable growth for projects that matter.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/portfolio" className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold text-base hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_30px_rgba(10,132,255,0.5)] active:scale-95">
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/15 text-white font-semibold text-base hover:bg-white/5 hover:border-[#0A84FF]/50 transition-all duration-200 active:scale-95">
              Get in Touch
            </Link>
          </div>

          {/* Socials */}
          <div className="flex items-center justify-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-10 h-10 rounded-xl flex items-center justify-center glass text-[#888] hover:text-[#0A84FF] hover:border-[#0A84FF]/30 transition-all duration-200 hover:scale-110">
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Scroll */}
          <div className="mt-16 flex justify-center">
            <a href="#stats" className="flex flex-col items-center gap-2 text-[#444] hover:text-[#0A84FF] transition-colors">
              <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
              <ChevronDown size={20} className="animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" className="py-16 border-y border-white/5 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, label }) => (
              <div key={label} className="group">
                <p className="text-4xl md:text-5xl font-bold text-white group-hover:text-[#0A84FF] transition-colors duration-300 mb-1">{value}</p>
                <p className="text-sm text-[#666] font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden ring-1 ring-white/10">
                  <Image src="/profile.jpg" alt="Mfon Usoro" fill className="object-cover" />
                </div>
                <div className="absolute -bottom-6 -right-6 glass-blue rounded-2xl p-4 max-w-[190px]">
                  <p className="text-xs text-[#0A84FF] font-bold mb-2 uppercase tracking-wider">Specialisms</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Web3", "Community", "Content", "Growth", "Testing"].map((r) => (
                      <span key={r} className="tag-pill" style={{ fontSize: "10px", padding: "2px 8px" }}>{r}</span>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-3xl ring-1 ring-[#0A84FF]/15 pointer-events-none" />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">About Mfon</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Not just a contributor.
                <br />
                <span className="gradient-text">A force multiplier.</span>
              </h2>
              <p className="text-[#888] text-lg leading-relaxed mb-6">
                Mfon Usoro operates across seven disciplines in the Web3 space — bringing depth where others offer breadth, and results where others offer promises.
              </p>
              <p className="text-[#666] leading-relaxed mb-8">
                From building and moderating communities of tens of thousands, to crafting viral threads and executing ambassador campaigns — Mfon doesn&apos;t pick one lane. She masters them all.
              </p>
              <Link href="/about" className="group inline-flex items-center gap-2 text-[#0A84FF] font-bold hover:gap-3 transition-all duration-200">
                Learn more about me
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">What I Offer</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Seven specialisms.
              <br />
              <span className="text-[#0A84FF]">Infinite impact.</span>
            </h2>
            <p className="text-[#888] max-w-xl mx-auto">Every service area is backed by real results — not theory.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <div key={s.title} className="glass rounded-2xl p-6 card-hover cursor-default">
                <div className="text-3xl mb-4">{s.emoji}</div>
                <h3 className="font-bold text-white mb-2 text-sm">{s.title}</h3>
                <p className="text-[#666] text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
            <div className="glass-blue rounded-2xl p-6 card-hover flex flex-col items-start justify-between">
              <div>
                <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-wider mb-2">Ready to start?</p>
                <p className="text-white font-bold text-sm">Let&apos;s build something remarkable together.</p>
              </div>
              <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-[#0A84FF] text-sm font-bold hover:gap-3 transition-all duration-200">
                See all services <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-28 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A84FF]/5 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Work With Mfon</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your next great
            <br />
            <span className="text-[#0A84FF]">hire is here.</span>
          </h2>
          <p className="text-[#888] text-lg mb-10 leading-relaxed">
            Whether you need a community lead, content strategist, or full-stack Web3 contributor — let&apos;s talk.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="group flex items-center gap-2 px-10 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold text-base hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_40px_rgba(10,132,255,0.5)] active:scale-95">
              Start a Conversation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/portfolio" className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/15 text-white font-semibold hover:bg-white/5 transition-all duration-200">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
