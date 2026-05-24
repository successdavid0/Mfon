"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const categories = [
  "All",
  "X / Twitter",
  "Graphics & Memes",
  "AI Video",
  "Community",
  "Ambassador",
  "Testing",
  "Articles",
];

const projects = [
  {
    id: 1,
    category: "X / Twitter",
    title: "DeFi Explained: A Beginner's Thread",
    desc: "A 15-part educational thread breaking down decentralised finance for newcomers. Generated massive organic reach and became a pinned resource in three communities.",
    metrics: "48K impressions · 1.2K reposts · 320 bookmarks",
    tags: ["Educational", "DeFi", "Thread"],
    link: "#",
  },
  {
    id: 2,
    category: "X / Twitter",
    title: "Why Web3 Onboarding is Broken",
    desc: "Opinion thread dissecting UX failures in Web3 onboarding flows. Sparked conversation among founders and led to two direct client introductions.",
    metrics: "32K impressions · 890 reposts · 210 bookmarks",
    tags: ["Opinion", "UX", "Viral"],
    link: "#",
  },
  {
    id: 3,
    category: "X / Twitter",
    title: "Ambassador Programme Deep Dive",
    desc: "Behind-the-scenes thread on how to structure and scale a Web3 ambassador programme — from recruitment to incentive design.",
    metrics: "27K impressions · 750 reposts",
    tags: ["Strategy", "Community", "Thread"],
    link: "#",
  },
  {
    id: 4,
    category: "X / Twitter",
    title: "NFT Community Building 101",
    desc: "Step-by-step thread on building an engaged NFT community from scratch, covering Discord setup, moderation, events, and retention.",
    metrics: "22K impressions · 630 reposts",
    tags: ["NFT", "Community", "Thread"],
    link: "#",
  },
  {
    id: 5,
    category: "Graphics & Memes",
    title: "Layer 2 Launch Campaign Visuals",
    desc: "Full set of launch campaign graphics for a Layer 2 blockchain — including announcement banners, social cards, and meme series.",
    metrics: "Campaign reach: 120K+ · 18% engagement rate",
    tags: ["Design", "Campaign", "L2"],
    link: "#",
  },
  {
    id: 6,
    category: "Graphics & Memes",
    title: "Governance Vote Awareness Meme Pack",
    desc: "Meme series created to drive participation in a DAO governance vote. Humorous, shareable, and directly contributed to a record voter turnout.",
    metrics: "45K organic shares · Record turnout",
    tags: ["DAO", "Memes", "Governance"],
    link: "#",
  },
  {
    id: 7,
    category: "Graphics & Memes",
    title: "Testnet Launch Visual Assets",
    desc: "Complete visual package for a testnet launch — countdown cards, infographics, and celebration graphics post-launch.",
    metrics: "Campaign: 80K impressions",
    tags: ["Testnet", "Design", "Blockchain"],
    link: "#",
  },
  {
    id: 8,
    category: "AI Video",
    title: "Web3 Explainer Series — Episode 1",
    desc: "AI-generated explainer video covering blockchain fundamentals. Produced with AI voiceover, motion graphics, and script written by Mfon.",
    metrics: "22K views · 4.8 min avg watch time",
    tags: ["AI Video", "Education", "Blockchain"],
    link: "#",
  },
  {
    id: 9,
    category: "AI Video",
    title: "Ambassador Programme Promo Video",
    desc: "Short-form promo video for a Web3 ambassador recruitment drive. AI-enhanced visuals with custom script and CTA integration.",
    metrics: "15K views · 38% click-through rate",
    tags: ["AI Video", "Ambassador", "Promo"],
    link: "#",
  },
  {
    id: 10,
    category: "Community",
    title: "DeFi Protocol — Discord Growth & Moderation",
    desc: "Grew and managed a DeFi protocol Discord from 2,000 to 18,000 members over 6 months. Implemented community guidelines, mod structure, and weekly event cadence.",
    metrics: "2K → 18K members · 72% DAU retention",
    tags: ["Discord", "DeFi", "Moderation"],
    link: "#",
  },
  {
    id: 11,
    category: "Community",
    title: "NFT Project — Launch Community Management",
    desc: "Managed the full community lifecycle for an NFT project from pre-launch hype to post-mint engagement. Maintained a 68% active member rate 90 days post-mint.",
    metrics: "12K members · 68% active post-mint",
    tags: ["NFT", "Discord", "Launch"],
    link: "#",
  },
  {
    id: 12,
    category: "Ambassador",
    title: "Layer 1 Blockchain Ambassador Programme",
    desc: "Designed and managed an ambassador programme recruiting 80+ ambassadors across 12 countries. Responsible for onboarding, KPIs, and monthly reporting.",
    metrics: "80+ ambassadors · 12 countries · 3× growth",
    tags: ["Ambassador", "Global", "L1"],
    link: "#",
  },
  {
    id: 13,
    category: "Ambassador",
    title: "Ecosystem Onboarding Campaign",
    desc: "Led an onboarding campaign targeting non-crypto-native users. Created guides, hosted live sessions, and managed a dedicated Telegram support group.",
    metrics: "3,200 new users onboarded in 30 days",
    tags: ["Onboarding", "Campaign", "Growth"],
    link: "#",
  },
  {
    id: 14,
    category: "Testing",
    title: "Web3 Wallet — UX Audit & Bug Report",
    desc: "Comprehensive UX audit and bug report for a non-custodial Web3 wallet. Identified 24 issues across mobile and desktop, with severity ratings and reproduction steps.",
    metrics: "24 issues found · 20 resolved pre-launch",
    tags: ["QA", "UX", "Wallet"],
    link: "#",
  },
  {
    id: 15,
    category: "Testing",
    title: "DeFi Testnet — Functional Testing",
    desc: "Functional testing of a DeFi protocol testnet including swap flows, liquidity provision, and error state handling. Submitted structured bug reports to the dev team.",
    metrics: "40+ test cases · Critical bug found",
    tags: ["DeFi", "Testnet", "QA"],
    link: "#",
  },
  {
    id: 16,
    category: "Articles",
    title: "The State of Web3 Community Management in 2024",
    desc: "Long-form analysis of community management trends, tooling, and best practices across Web3 in 2024. Published on Mirror and republished by 3 DAOs.",
    metrics: "8.2K reads · 3 republications",
    tags: ["Long-form", "Analysis", "Community"],
    link: "#",
  },
  {
    id: 17,
    category: "Articles",
    title: "How to Onboard Your First 1,000 Web3 Users",
    desc: "Practical guide covering onboarding strategy, messaging, tooling, and metrics for early-stage Web3 projects. Widely shared among founders.",
    metrics: "6.5K reads · Top article on Mirror that week",
    tags: ["Guide", "Onboarding", "Founders"],
    link: "#",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <>
      {/* ── HEADER ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#0A84FF] opacity-[0.06] blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Portfolio</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            The work speaks
            <br />
            <span className="text-[#0A84FF]">for itself.</span>
          </h1>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            Threads, campaigns, case studies, and content across seven areas of Web3 specialisation.
          </p>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <section className="sticky top-16 lg:top-20 z-30 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active === cat
                    ? "bg-[#0A84FF] text-white shadow-[0_0_15px_rgba(10,132,255,0.4)]"
                    : "glass text-[#888] hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS GRID ── */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-6 text-sm text-[#555]">
            Showing {filtered.length} project{filtered.length !== 1 ? "s" : ""}{active !== "All" ? ` in ${active}` : ""}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <div key={project.id} className="glass rounded-2xl p-7 card-hover flex flex-col group">
                {/* Category tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="tag-pill">{project.category}</span>
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="text-[#555] hover:text-[#0A84FF] transition-colors">
                    <ExternalLink size={14} />
                  </a>
                </div>

                {/* Title */}
                <h3 className="font-bold text-white text-lg mb-3 group-hover:text-[#0A84FF] transition-colors leading-snug">
                  {project.title}
                </h3>

                {/* Desc */}
                <p className="text-[#666] text-sm leading-relaxed mb-5 flex-1">{project.desc}</p>

                {/* Metrics */}
                <div className="glass-blue rounded-xl px-4 py-3 mb-4">
                  <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-wider mb-1">Results</p>
                  <p className="text-sm text-white font-semibold">{project.metrics}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-[#666] border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 text-center glass rounded-3xl p-12">
            <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Interested?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let&apos;s create your next
              <span className="text-[#0A84FF]"> success story.</span>
            </h2>
            <p className="text-[#888] mb-8 max-w-lg mx-auto">
              Every entry here is a real outcome from real work. Your project could be next.
            </p>
            <Link href="/contact" className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_25px_rgba(10,132,255,0.45)]">
              Work With Me <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
