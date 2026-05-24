import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const services = [
  {
    emoji: "🌐",
    title: "Community Management",
    desc: "Building, moderating, and growing project communities from the ground up. I create structured, engaged spaces where members become long-term advocates.",
    deliverables: [
      "Discord & Telegram setup and moderation",
      "Community guidelines and governance structure",
      "Daily/weekly engagement campaigns",
      "Moderation team training and management",
      "Member retention strategies and events",
      "Monthly community health reports",
    ],
    cta: "Build your community",
  },
  {
    emoji: "✍️",
    title: "Content Strategy",
    desc: "Creating content that educates, builds authority, and converts — from viral X threads to long-form educational articles and campaign copy.",
    deliverables: [
      "X/Twitter thread writing and scheduling",
      "Long-form articles and educational guides",
      "Newsletter copy and email campaigns",
      "Content calendar and editorial planning",
      "Brand voice development and guidelines",
      "Performance tracking and optimisation",
    ],
    cta: "Elevate your content",
  },
  {
    emoji: "📈",
    title: "Growth Campaigns",
    desc: "Designing and executing ambassador programmes, onboarding drives, and ecosystem development initiatives that deliver measurable results.",
    deliverables: [
      "Ambassador programme design and management",
      "KPI framework and performance reporting",
      "Referral and incentive programme design",
      "Partnership and ecosystem outreach",
      "Campaign execution and optimisation",
      "Post-campaign analysis and insights",
    ],
    cta: "Grow your ecosystem",
  },
  {
    emoji: "🎨",
    title: "Graphic & Video Content",
    desc: "Visual storytelling that stops the scroll — meme campaigns, AI video projects, social graphics, and campaign visual assets.",
    deliverables: [
      "Meme campaign creation and distribution",
      "AI-generated explainer and promo videos",
      "Social media graphics and banners",
      "Launch campaign visual packages",
      "Infographic design for complex concepts",
      "Brand-aligned visual style development",
    ],
    cta: "Create visual impact",
  },
  {
    emoji: "🔬",
    title: "Software Testing",
    desc: "Rigorous QA testing for Web3 products — identifying bugs, documenting issues, and providing structured UX feedback before and after launch.",
    deliverables: [
      "Functional and UX testing across platforms",
      "Bug identification and severity reporting",
      "Testnet participation and structured feedback",
      "Regression testing across product updates",
      "Test case design and documentation",
      "Pre-launch QA and sign-off reporting",
    ],
    cta: "Ship with confidence",
  },
  {
    emoji: "📊",
    title: "Data Analysis",
    desc: "Turning community and campaign data into clear, actionable insights — so teams can make smarter decisions and track real growth.",
    deliverables: [
      "Community metrics tracking and dashboards",
      "Campaign performance analysis",
      "Growth trend identification and reporting",
      "Engagement rate and retention modelling",
      "Monthly and quarterly growth reports",
      "Data-driven strategic recommendations",
    ],
    cta: "Unlock your data",
  },
  {
    emoji: "🚀",
    title: "Onboarding",
    desc: "Guiding new users through the complexity of Web3 with clarity, patience, and structured resources that stick.",
    deliverables: [
      "User onboarding flow design and execution",
      "Educational guide and FAQ creation",
      "Live onboarding sessions and workshops",
      "Telegram/Discord onboarding support channels",
      "New user experience feedback reporting",
      "Onboarding metric tracking and improvement",
    ],
    cta: "Onboard better",
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "We align on goals, timelines, audience, and KPIs before any work begins." },
  { step: "02", title: "Strategy", desc: "I build a clear plan tailored to your project's stage, budget, and objectives." },
  { step: "03", title: "Execution", desc: "Consistent, professional delivery — with clear communication at every stage." },
  { step: "04", title: "Reporting", desc: "Results-focused updates so you always know what's working and what's next." },
];

export default function Services() {
  return (
    <>
      {/* ── HEADER ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#0A84FF] opacity-[0.06] blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Services</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            What I bring
            <br />
            <span className="text-[#0A84FF]">to the table.</span>
          </h1>
          <p className="text-[#888] text-lg max-w-2xl mx-auto">
            Seven service areas. One contributor. Real results across every discipline.
          </p>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-6">
            {services.map((s, i) => (
              <div key={s.title} className="glass rounded-3xl p-8 md:p-10 card-hover group">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Left */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-4xl">{s.emoji}</span>
                      <div>
                        <span className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest">Service {String(i + 1).padStart(2, "0")}</span>
                        <h2 className="text-2xl font-bold text-white group-hover:text-[#0A84FF] transition-colors">{s.title}</h2>
                      </div>
                    </div>
                    <p className="text-[#888] leading-relaxed mb-6">{s.desc}</p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A84FF]/10 border border-[#0A84FF]/30 text-[#0A84FF] text-sm font-semibold hover:bg-[#0A84FF] hover:text-white transition-all duration-200"
                    >
                      {s.cta} <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Right — deliverables */}
                  <div>
                    <p className="text-xs font-bold text-[#555] uppercase tracking-widest mb-4">What&apos;s included</p>
                    <ul className="space-y-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3">
                          <Check size={14} className="text-[#0A84FF] mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-[#888]">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">How It Works</p>
            <h2 className="text-4xl font-bold text-white">Simple. Professional. Effective.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {process.map((p) => (
              <div key={p.step} className="text-center group">
                <div className="w-14 h-14 rounded-2xl glass-blue flex items-center justify-center mx-auto mb-5 group-hover:glow-blue transition-all">
                  <span className="text-[#0A84FF] font-bold text-lg">{p.step}</span>
                </div>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A84FF]/5 to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-[#0A84FF] uppercase tracking-widest mb-4">Let&apos;s Go</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to get started?
          </h2>
          <p className="text-[#888] text-lg mb-10">
            Pick one service or combine several. Whether it&apos;s a short sprint or a long-term partnership — I&apos;m ready.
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
