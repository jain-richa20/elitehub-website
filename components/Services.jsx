import Image from "next/image";
import AnimateIn from "./AnimateIn";

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0, marginTop: "2px" }}>
      <circle cx="7.5" cy="7.5" r="7.5" fill="#6b21d9" opacity="0.15" />
      <circle cx="7.5" cy="7.5" r="5.5" fill="#6b21d9" />
      <path d="M4.5 7.5l2.2 2.2 3.8-3.8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PerformanceIllustration() {
  return (
    <div style={{ width: "100px", height: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <circle cx="48" cy="48" r="44" fill="url(#perfGrad)" opacity="0.18" />
        <circle cx="44" cy="44" r="26" stroke="#7c3aed" strokeWidth="2" fill="none" />
        <circle cx="44" cy="44" r="17" stroke="#a78bfa" strokeWidth="1.5" fill="none" />
        <circle cx="44" cy="44" r="8" stroke="#7c3aed" strokeWidth="1.5" fill="none" />
        <circle cx="44" cy="44" r="3.5" fill="#7c3aed" />
        <line x1="44" y1="18" x2="44" y2="26" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="62" x2="44" y2="70" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="44" x2="26" y2="44" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
        <line x1="62" y1="44" x2="70" y2="44" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
        <rect x="70" y="58" width="6" height="20" rx="3" fill="#7c3aed" opacity="0.5" />
        <rect x="79" y="50" width="6" height="28" rx="3" fill="#7c3aed" opacity="0.75" />
        <rect x="88" y="42" width="6" height="36" rx="3" fill="#6b21d9" />
        <polyline points="71,56 80,48 89,40" stroke="#6b21d9" strokeWidth="2" strokeLinecap="round" fill="none" />
        <defs>
          <linearGradient id="perfGrad" x1="0" y1="0" x2="96" y2="96">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#6b21d9" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

const services = [
  {
    number: "01.",
    titleMain: "Social Media",
    titleAccent: "Marketing",
    image: "/social_marketing.svg",
    description:
      "Your audience sees hundreds of brands every single day. We make sure yours is the one they remember.",
    focuses: [
      "Instagram Growth Strategy",
      "Content Planning & Scheduling",
      "Viral Reels & Short-Form Content",
      "Audience Engagement",
      "Creative Social Media Designs",
      "Brand Positioning",
    ],
  },
  {
    number: "02.",
    titleMain: "Performance",
    titleAccent: "Marketing",
    image: "/performance.svg",
    description:
      "Running ads is easy. Running profitable campaigns consistently is where strategy matters.",
    focuses: [
      "Meta Ads (Facebook & Instagram)",
      "Retargeting Strategies",
      "Google Ads Campaigns",
      "Conversion Optimization",
      "Lead Generation Funnels",
      "ROAS Scaling Systems",
    ],
  },
  {
    number: "03.",
    titleMain: "Website Design &",
    titleAccent: "Development",
    image: "/website_design.svg",
    description:
      "Your website should do more than just exist online. It should represent your brand, build trust and turn visitors into customers.",
    focuses: [
      "Speed & Performance Optimization",
      "Premium UI/UX Design",
      "Responsive Development",
      "Brand-Focused Design Systems",
      "High-Converting Landing Pages",
      "Conversion-Based Layout Strategy",
    ],
  },
  {
    number: "04.",
    titleMain: "Branding &",
    titleAccent: "Creative Strategy",
    image: "/branding_image.svg",
    description:
      "People don't connect with random businesses. They connect with brands that feel memorable, trustworthy, and emotionally clear.",
    focuses: [
      "Brand Identity Design",
      "Brand Messaging",
      "Creative Direction",
      "Strategic Positioning",
      "Visual Brand System",
      "Audience Perception Building",
    ],
  },
  {
    number: "05.",
    titleMain: "SEO & Organic",
    titleAccent: "Growth",
    image: "/seo_image.svg",
    description:
      "Your audience is already searching for services like yours. The question is — will they find your brand first?",
    focuses: [
      "Technical SEO",
      "Content Strategy",
      "Keyword Research",
      "Local SEO",
      "On-Page Optimization",
      "Organic Traffic Growth",
    ],
  },
  {
    number: "06.",
    titleMain: "Content",
    titleAccent: "Creation",
    image: "/content_creation.svg",
    description:
      "Content is no longer optional. It's the foundation of modern digital growth.",
    focuses: [
      "Content Strategy",
      "Short-Form Videos",
      "Social Media Content",
      "Brand Awareness Campaigns",
      "Quality Content",
      "Organic Traffic Growth",
    ],
  },
];

function DataIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="3" y="14" width="5" height="11" rx="2" fill="#6b21d9" opacity="0.6" />
      <rect x="10" y="10" width="5" height="15" rx="2" fill="#6b21d9" opacity="0.8" />
      <rect x="17" y="6" width="5" height="19" rx="2" fill="#6b21d9" />
      <path d="M3 13l7-5 7 4 8-7" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
function TransparentIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M5 8h18a2 2 0 012 2v8a2 2 0 01-2 2H9l-4 3V10a2 2 0 012-2z" stroke="#6b21d9" strokeWidth="1.5" fill="#ede9fe" strokeLinejoin="round" />
      <line x1="9" y1="13" x2="19" y2="13" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="17" x2="15" y2="17" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ResultIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="13" cy="13" r="10" stroke="#6b21d9" strokeWidth="1.5" fill="#ede9fe" />
      <circle cx="13" cy="13" r="6" stroke="#a78bfa" strokeWidth="1.2" fill="none" />
      <circle cx="13" cy="13" r="2.5" fill="#6b21d9" />
      <line x1="13" y1="3" x2="13" y2="6" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="20" x2="13" y2="23" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3" y1="13" x2="6" y2="13" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="20" y1="13" x2="23" y2="13" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function SupportIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M6 14a8 8 0 1116 0" stroke="#6b21d9" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <rect x="4" y="13" width="4" height="7" rx="2" fill="#6b21d9" opacity="0.7" />
      <rect x="20" y="13" width="4" height="7" rx="2" fill="#6b21d9" opacity="0.7" />
      <path d="M22 20v1a4 4 0 01-4 4h-2" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="14" cy="25" r="1.5" fill="#6b21d9" />
    </svg>
  );
}
function PartnerIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M4 15l3-3 3 3 3-3 3 3 3-3 3 3" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M7 15v4a1 1 0 001 1h3v-3h4v3h3a1 1 0 001-1v-4" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="#ede9fe" />
      <path d="M10 9l4-4 4 4" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="14" y1="5" x2="14" y2="10" stroke="#6b21d9" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const valueProps = [
  { icon: <DataIcon />, title: "Data-Driven Strategies", description: "Every decision is backed by insights and analytics." },
  { icon: <TransparentIcon />, title: "Transparent Communication", description: "Clear updates, regular reports and complete visibility." },
  { icon: <ResultIcon />, title: "Result-Oriented Approach", description: "We focus on outcomes that drive real business growth." },
  { icon: <SupportIcon />, title: "Dedicated Support", description: "We're with you at every step of your growth journey." },
  { icon: <PartnerIcon />, title: "Long-term Partnership", description: "We grow with you. Your success is our success." },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-14 lg:py-20"
      style={{ background: "linear-gradient(160deg, #f8f4ff 0%, #ede5ff 50%, #e4d4ff 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <AnimateIn direction="up">
          <div className="text-center mb-16">
            <span style={{
              display: "inline-block",
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#6b21d9",
              background: "#ede9fe",
              padding: "6px 18px",
              borderRadius: "20px",
              marginBottom: "20px",
            }}>
              OUR SERVICES
            </span>
            <h2 className="font-bold text-gray-950 mb-5" style={{
              fontFamily: "var(--font-readex)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.1,
            }}>
              Solutions Designed For{" "}
              <span style={{ color: "#6b21d9" }}>Real Business Growth.</span>
            </h2>
            <p className="text-gray-500 mx-auto" style={{
              fontFamily: "var(--font-inter)",
              fontSize: "14.5px",
              lineHeight: 1.9,
              maxWidth: "740px",
            }}>
              We don&apos;t believe in random marketing or one-size-fits-all strategies.
              Every business is different — and that&apos;s exactly why our approach is
              built around understanding your goals, audience, and brand identity before
              creating a growth system that actually delivers results.
            </p>
          </div>
        </AnimateIn>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, i) => (
            <AnimateIn key={service.number} direction="up" delay={i * 80} className="h-full">
              <div
                className="service-card rounded-2xl p-6 flex flex-col h-full"
                style={{
                  background: "linear-gradient(145deg, #f0e8ff 0%, #e8d8ff 50%, #dfc8ff 100%)",
                  border: "1px solid rgba(124,58,237,0.12)",
                  boxShadow: "0 2px 20px rgba(107,33,217,0.07)",
                }}
              >
                {/* Top row: [number + title] left | [image] right */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
                  <div style={{ flex: 1 }}>
                    <span style={{
                      display: "block",
                      fontFamily: "var(--font-inter)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#7c3aed",
                      letterSpacing: "0.04em",
                      marginBottom: "6px",
                    }}>
                      {service.number}
                    </span>
                    <h3 style={{
                      fontFamily: "var(--font-readex)",
                      fontSize: "18px",
                      fontWeight: 800,
                      lineHeight: 1.25,
                      color: "#1a1a2e",
                      margin: 0,
                    }}>
                      {service.titleMain}{" "}
                      <span style={{ color: "#7c3aed" }}>{service.titleAccent}</span>
                    </h3>
                  </div>

                  {service.image ? (
                    <div style={{ width: "90px", height: "85px", flexShrink: 0, position: "relative" }}>
                      <Image
                        src={service.image}
                        alt={`${service.titleMain} ${service.titleAccent}`}
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                  ) : (
                    <PerformanceIllustration />
                  )}
                </div>

                {/* Description */}
                <p style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "13px",
                  color: "#4b5563",
                  lineHeight: 1.85,
                  marginBottom: "16px",
                }}>
                  {service.description}
                </p>

                {/* Divider */}
                <div style={{ borderTop: "1px solid rgba(124,58,237,0.2)", marginBottom: "14px" }} />

                {/* Focus label */}
                <p style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#7c3aed",
                  textTransform: "uppercase",
                  marginBottom: "12px",
                }}>
                  What We Focus On:
                </p>

                {/* Focus items 2-col grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 10px" }}>
                  {service.focuses.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "7px" }}>
                      <CheckIcon />
                      <span style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "10.5px",
                        color: "#374151",
                        lineHeight: 1.55,
                      }}>
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Value Props Bar */}
        <AnimateIn direction="up">
          <div
            className="rounded-2xl px-8 py-7"
            style={{
              background: "linear-gradient(135deg, #ede0ff 0%, #ddd0ff 100%)",
              border: "1px solid rgba(124,58,237,0.15)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {valueProps.map((vp) => (
                <div key={vp.title} className="flex items-start gap-3">
                  <div className="rounded-xl flex items-center justify-center shrink-0" style={{
                    width: "44px",
                    height: "44px",
                    background: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(124,58,237,0.15)",
                  }}>
                    {vp.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 mb-1" style={{
                      fontFamily: "var(--font-readex)",
                      fontSize: "12.5px",
                      lineHeight: 1.3,
                    }}>
                      {vp.title}
                    </p>
                    <p className="text-gray-500" style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "11px",
                      lineHeight: 1.6,
                    }}>
                      {vp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

      </div>
    </section>
  );
}
