import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const roles = [
  {
    emoji: "🌐",
    title: "Web3 Growth Contributor",
    desc: "Driving ecosystem growth through strategic campaigns, ambassador programmes, and community-led initiatives. I understand the mechanics of Web3 growth — and I execute them.",
  },
  {
    emoji: "👥",
    title: "Community Manager",
    desc: "Building, moderating, and nurturing communities that actually stick. I create environments where members engage, contribute, and become advocates for the project.",
  },
  {
    emoji: "📝",
    title: "Content Strategist",
    desc: "From high-performing X threads to long-form educational articles, I produce content that educates, converts, and builds brand authority in the Web3 space.",
  },
  {
    emoji: "📊",
    title: "Data Analyst",
    desc: "Turning community and campaign data into actionable insights. I track what matters, report clearly, and help teams make smarter decisions based on real numbers.",
  },
  {
    emoji: "🔬",
    title: "Software Tester",
    desc: "Bringing a rigorous QA lens to Web3 products — identifying bugs, documenting issues, and providing UX feedback that makes products better before they reach users.",
  },
  {
    emoji: "🤝",
    title: "Moderator",
    desc: "Maintaining the tone, safety, and quality of online communities. I enforce standards while fostering an inclusive, engaged atmosphere that retains members long-term.",
  },
  {
    emoji: "🚀",
    title: "Onboarder",
    desc: "Guiding new users through the complexity of Web3 projects with clarity and patience. Effective onboarding reduces churn and builds lasting user confidence.",
  },
];

const values = [
  { label: "Depth over Breadth", desc: "Every specialism is backed by real experience and real results." },
  { label: "Results First", desc: "I measure success in outcomes — growth, engagement, retention, and impact." },
  { label: "Web3 Native", desc: "I live and breathe this space — and that context shows in everything I produce." },
  { label: "Clear Communication", desc: "No jargon, no fluff. Just honest, professional communication at every stage." },
];

export default function About() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#0A84FF] opacity-[0.06] blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">About</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            The person behind
            <br />
            <span className="text-[#0A84FF]">the work.</span>
          </h1>
          <p className="text-[#888] text-lg max-w-2xl mx-auto leading-relaxed">
            Web3 multi-specialist, community builder, and results-driven contributor with a track record that speaks for itself.
          </p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Editorial photo */}
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto lg:mx-0">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-white/10">
                  <Image src="/profile.jpg" alt="Mfon Usoro" fill className="object-cover object-top" />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
                </div>
                {/* Name overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-2xl font-bold text-white">Mfon Usoro</p>
                  <p className="text-[#0A84FF] text-sm font-semibold mt-1">Web3 Growth Contributor & Community Lead</p>
                </div>
                {/* Decorative border glow */}
                <div className="absolute -inset-px rounded-3xl ring-1 ring-[#0A84FF]/20 pointer-events-none" />
                {/* Blue accent dot */}
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#0A84FF] glow-blue pulse-glow" />
              </div>
            </div>

            {/* Story text */}
            <div>
              <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-6">My Story</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                From curious learner to
                <br />
                <span className="gradient-text">multi-skilled Web3 force.</span>
              </h2>
              <div className="space-y-5 text-[#888] leading-relaxed">
                <p>
                  My journey into Web3 wasn&apos;t accidental — it was driven by curiosity, a desire to be at the frontier of technology, and a genuine belief that decentralised systems can reshape how the world operates.
                </p>
                <p>
                  What started as community participation quickly evolved into active contribution. I began moderating, then managing, then strategising. Each role taught me something new, and I refused to stay in one box.
                </p>
                <p>
                  Today, I operate across seven distinct disciplines — not because I couldn&apos;t choose one, but because the most valuable contributors are those who can see the full picture. Community growth requires content. Content requires data. Data requires testing. Everything connects.
                </p>
                <p>
                  I work with Web3 founders, exchanges, marketing teams, and ecosystem builders who need more than a single-function hire — they need someone who can move fast, think strategically, and deliver consistently.
                </p>
                <p className="text-white font-semibold">
                  That&apos;s what I do.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/portfolio" className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0A84FF] text-white font-bold text-sm hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_20px_rgba(10,132,255,0.4)]">
                  View My Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/contact" className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-white font-semibold text-sm hover:bg-white/5 transition-all duration-200">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROLE BREAKDOWN ── */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Specialisms</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Range is the
              <span className="text-[#0A84FF]"> edge.</span>
            </h2>
            <p className="text-[#888] max-w-2xl mx-auto leading-relaxed">
              Each role I hold isn&apos;t a label — it&apos;s a lived discipline with real deliverables behind it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {roles.map((role) => (
              <div key={role.title} className="glass rounded-2xl p-7 card-hover group">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{role.emoji}</div>
                  <div>
                    <h3 className="font-bold text-white mb-3 group-hover:text-[#0A84FF] transition-colors">{role.title}</h3>
                    <p className="text-[#666] text-sm leading-relaxed">{role.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">How I Work</p>
            <h2 className="text-4xl font-bold text-white">Principles that drive everything.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.label} className="glass-blue rounded-2xl p-7 card-hover">
                <div className="w-2 h-2 rounded-full bg-[#0A84FF] mb-4" />
                <h3 className="font-bold text-white text-lg mb-2">{v.label}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A84FF]/5 to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to collaborate?
          </h2>
          <p className="text-[#888] text-lg mb-10">
            Open to new projects, roles, and collaborations across all seven service areas.
          </p>
          <Link href="/contact" className="group inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold text-base hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_30px_rgba(10,132,255,0.5)]">
            Start a Conversation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
