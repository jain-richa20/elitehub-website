import Link from "next/link";
import AnimateIn from "./AnimateIn";

function SearchIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <circle cx="14" cy="14" r="9" stroke="white" strokeWidth="2" fill="none" />
      <line x1="21" y1="21" x2="28" y2="28" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="10" y1="14" x2="18" y2="14" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      <line x1="14" y1="10" x2="14" y2="18" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

function StrategyIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <rect x="3" y="5" width="22" height="16" rx="2.5" stroke="white" strokeWidth="1.8" fill="none" />
      <path d="M7 16l4-4 4 3 5-7" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="14" y1="21" x2="14" y2="25" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="9" y1="25" x2="19" y2="25" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 4l5 5-9 9H15v-5z" stroke="white" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <path d="M22 5l7 7L11 30H4v-7z" stroke="white" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <line x1="18" y1="9" x2="25" y2="16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="4" y1="23" x2="11" y2="30" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <rect x="3" y="18" width="6" height="12" rx="2" fill="white" opacity="0.6" />
      <rect x="12" y="12" width="6" height="18" rx="2" fill="white" opacity="0.8" />
      <rect x="21" y="6" width="6" height="24" rx="2" fill="white" />
      <polyline points="5,16 15,10 24,5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points="22,4 27,4 27,9" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const steps = [
  {
    number: "1",
    title: "Research",
    description:
      "We understand your business, target audience and market before we create a strategy.",
    icon: <SearchIcon />,
  },
  {
    number: "2",
    title: "Strategy Planning",
    description:
      "We plan the right strategy based on data, research and your goals.",
    icon: <StrategyIcon />,
  },
  {
    number: "3",
    title: "Designing",
    description:
      "Our team creates content, designs and campaigns that represent your brand.",
    icon: <DesignIcon />,
  },
  {
    number: "4",
    title: "Growth & Optimization",
    description:
      "We analyze performance and optimize to get better results.",
    icon: <GrowthIcon />,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-14 lg:py-20"
      style={{
        background:
          "linear-gradient(to right, #ffffff 0%, #f8f3ff 55%, #f0e6ff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Section Header ── */}
        <AnimateIn direction="up">
          <div className="text-center mb-16 lg:mb-20">
            <p className="uppercase font-semibold mb-4" style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.22em", color: "#6b21d9" }}>
              Our Process
            </p>
            <h2 className="font-bold text-gray-950 mb-4" style={{ fontFamily: "var(--font-readex)", fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)", lineHeight: 1.1 }}>
              Our Simple{" "}
              <span style={{ color: "#6b21d9" }}>4-Step</span>{" "}
              process
            </h2>
            <p className="text-gray-500" style={{ fontFamily: "var(--font-inter)", fontSize: "14.5px", lineHeight: 1.7 }}>
              A clear and proven process that helps us deliver consistent results.
            </p>
          </div>
        </AnimateIn>

        {/* ── Steps ── */}
        <div className="relative">
          <div className="hidden lg:block absolute" style={{ top: "40px", left: "12.5%", right: "12.5%", height: "1.5px", background: "linear-gradient(to right, #c4b5fd, #a78bfa, #c4b5fd)" }} />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map((step, i) => (
              <AnimateIn key={step.number} direction="up" delay={i * 120}>
                <div className="flex flex-col items-center text-center">
                  <div className="rounded-full flex items-center justify-center mb-4 relative z-10" style={{ width: "80px", height: "80px", background: "#7c3aed", boxShadow: "0 4px 20px rgba(124,58,237,0.3)" }}>
                    {step.icon}
                  </div>
                  <span className="font-semibold mb-1" style={{ fontFamily: "var(--font-inter)", fontSize: "13px", color: "#6b21d9" }}>
                    {step.number}
                  </span>
                  <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-readex)", fontSize: "17px", lineHeight: 1.25 }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-500" style={{ fontFamily: "var(--font-inter)", fontSize: "13px", lineHeight: 1.75, maxWidth: "180px" }}>
                    {step.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        {/* ── CTA Banner ── */}
        <AnimateIn direction="up" delay={100}>
          <div className="mt-16 rounded-3xl py-10 px-8 text-center" style={{ background: "linear-gradient(135deg, #dbb8ff 0%, #c084fc 45%, #a855f7 100%)" }}>
            <h2 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-readex)", fontSize: "clamp(1.5rem, 3vw, 2.1rem)", lineHeight: 1.2 }}>
              Ready To Build Something Great ?
            </h2>
            <p className="text-gray-800 mb-7" style={{ fontFamily: "var(--font-inter)", fontSize: "14.5px", lineHeight: 1.6 }}>
              Let&apos;s turn your ideas into a powerful online presence.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-3 font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{ fontFamily: "var(--font-inter)", fontSize: "13.5px", background: "#ffffff", color: "#1a1a2e", padding: "12px 28px", borderRadius: "10px" }}
            >
              Schedule a Free Consulation
              <span aria-hidden="true" style={{ fontSize: "15px" }}>→</span>
            </Link>
          </div>
        </AnimateIn>

      </div>
    </section>
  );
}
