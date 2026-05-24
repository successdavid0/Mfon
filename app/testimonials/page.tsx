import Link from "next/link";
import { ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Alex K.",
    role: "Founder, DeFi Protocol",
    quote: "Mfon completely transformed our Discord. She didn't just moderate — she built a culture. Within three months, our active member rate doubled and the quality of conversation improved dramatically.",
    category: "Community Management",
  },
  {
    name: "Sarah M.",
    role: "Marketing Lead, Layer 1 Blockchain",
    quote: "The ambassador programme Mfon designed for us was best-in-class. Her attention to KPIs, onboarding, and monthly reporting made it easy to justify the investment and scale the programme.",
    category: "Ambassador Programme",
  },
  {
    name: "James T.",
    role: "CEO, Web3 Startup",
    quote: "Her content strategy elevated our entire social presence. The threads she wrote consistently outperformed anything we'd done before — and the educational guides she produced became our most-shared resources.",
    category: "Content Strategy",
  },
  {
    name: "Priya D.",
    role: "Community Lead, NFT Project",
    quote: "Mfon's work on our testnet was exceptional. The bug reports were structured, prioritised clearly, and her UX feedback helped us catch three critical issues before launch. Worth every bit of the investment.",
    category: "Software Testing",
  },
  {
    name: "Kwame O.",
    role: "Ecosystem Manager, L2 Network",
    quote: "We brought Mfon in to lead our onboarding initiative and she exceeded every expectation. Over 3,000 new users onboarded in the first month with an impressive retention rate.",
    category: "Onboarding",
  },
  {
    name: "Lin W.",
    role: "Growth Director, Crypto Exchange",
    quote: "The meme campaign Mfon ran for our launch was a masterclass in viral marketing. Organic reach was 5× what we projected, and the brand awareness impact was measurable for months after.",
    category: "Graphic & Video",
  },
  {
    name: "Michael R.",
    role: "DAO Operations, Governance Platform",
    quote: "The data analysis reports Mfon produced gave us clarity we'd never had before. We finally understood which channels were driving real engagement and where to redirect resources.",
    category: "Data Analysis",
  },
  {
    name: "Fatima A.",
    role: "Community Manager, Web3 Gaming",
    quote: "Working alongside Mfon was a privilege. Her professionalism, responsiveness, and ability to juggle multiple deliverables without dropping quality is genuinely rare in this space.",
    category: "Community Management",
  },
];

const categoryColors: Record<string, string> = {
  "Community Management": "bg-blue-500/10 border-blue-500/20 text-blue-400",
  "Ambassador Programme": "bg-purple-500/10 border-purple-500/20 text-purple-400",
  "Content Strategy": "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  "Software Testing": "bg-orange-500/10 border-orange-500/20 text-orange-400",
  "Onboarding": "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  "Graphic & Video": "bg-pink-500/10 border-pink-500/20 text-pink-400",
  "Data Analysis": "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
};

export default function Testimonials() {
  return (
    <>
      {/* ── HEADER ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#0A84FF] opacity-[0.06] blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Testimonials</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Don&apos;t take
            <br />
            <span className="text-[#0A84FF]">my word for it.</span>
          </h1>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            Here&apos;s what collaborators, founders, and project leads have to say about working with Mfon.
          </p>
        </div>
      </section>

      {/* ── TESTIMONIALS GRID ── */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
            {testimonials.map((t, i) => (
              <div key={i} className="break-inside-avoid glass rounded-2xl p-7 card-hover group mb-6">
                {/* Quote mark */}
                <div className="text-5xl text-[#0A84FF] font-serif leading-none mb-4 opacity-40">&ldquo;</div>

                {/* Quote */}
                <blockquote className="text-[#ccc] leading-relaxed mb-6 text-sm md:text-base">
                  {t.quote}
                </blockquote>

                <div className="neon-line mb-5" />

                {/* Attribution */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {/* Avatar placeholder */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-[#0A84FF]/20 border border-[#0A84FF]/30 flex items-center justify-center">
                        <span className="text-[#0A84FF] font-bold text-sm">{t.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">{t.name}</p>
                        <p className="text-[#666] text-xs">{t.role}</p>
                      </div>
                    </div>
                  </div>
                  <span className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border ${categoryColors[t.category] || "bg-white/5 border-white/10 text-[#888]"}`}>
                    {t.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder notice */}
          <div className="mt-16 glass-blue rounded-3xl p-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#0A84FF]/20 flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">More testimonials coming soon</h3>
            <p className="text-[#888] max-w-lg mx-auto mb-6 text-sm leading-relaxed">
              This page grows with every project and collaboration. If you&apos;ve worked with Mfon and would like to share your experience, get in touch.
            </p>
            <a
              href="mailto:successdavidpraise99@gmail.com?subject=Testimonial for Mfon Usoro"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A84FF] text-white font-bold text-sm hover:bg-[#0066CC] transition-all duration-200"
            >
              Submit a testimonial <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS ── */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">By the numbers</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Trust built on results.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "100%", label: "Client satisfaction" },
              { value: "20+", label: "Projects delivered" },
              { value: "0", label: "Missed deadlines" },
              { value: "8+", label: "Long-term clients" },
            ].map(({ value, label }) => (
              <div key={label} className="group">
                <p className="text-4xl font-bold text-white group-hover:text-[#0A84FF] transition-colors mb-1">{value}</p>
                <p className="text-sm text-[#666]">{label}</p>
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
            Become the next
            <span className="text-[#0A84FF]"> success story.</span>
          </h2>
          <p className="text-[#888] text-lg mb-10">
            Open to new projects, roles, and collaborations. Let&apos;s build something great together.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-[#0A84FF] text-white font-bold text-base hover:bg-[#0066CC] transition-all duration-200 hover:shadow-[0_0_30px_rgba(10,132,255,0.5)]"
          >
            Start a Conversation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
