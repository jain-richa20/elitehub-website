import Link from "next/link";

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="8" cy="8" r="8" fill="#6b21d9" fillOpacity="0.14" />
      <path d="M5 8.5l2 2 4-4" stroke="#6b21d9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 14.5L8 9l3.5 3.5L17 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 6H17v3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashboardCard() {
  return (
    <div style={{
      background: "white",
      borderRadius: "24px",
      boxShadow: "0 40px 100px rgba(107,33,217,0.18), 0 8px 20px rgba(0,0,0,0.06)",
      padding: "28px",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "22px" }}>
        <div>
          <div style={{ fontSize: "10px", color: "#9ca3af", fontWeight: "700", letterSpacing: "0.1em", marginBottom: "5px" }}>CAMPAIGN OVERVIEW</div>
          <div style={{ fontSize: "19px", fontWeight: "800", color: "#1a1a2e", fontFamily: "var(--font-readex, sans-serif)" }}>Growth Analytics</div>
        </div>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "5px",
          fontSize: "12px", color: "#059669", background: "#ecfdf5",
          padding: "6px 14px", borderRadius: "20px", fontWeight: "700",
        }}>
          ▲ 42% This Month
        </div>
      </div>

      {/* Chart */}
      <svg viewBox="0 0 360 150" width="100%" style={{ display: "block", marginBottom: "20px" }}>
        <defs>
          <linearGradient id="heroAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="37"  x2="360" y2="37"  stroke="#f3f4f6" strokeWidth="1" />
        <line x1="0" y1="74"  x2="360" y2="74"  stroke="#f3f4f6" strokeWidth="1" />
        <line x1="0" y1="111" x2="360" y2="111" stroke="#f3f4f6" strokeWidth="1" />
        <path
          d="M0 132 C60 122,100 106,150 86 C200 66,248 48,300 29 L360 14 L360 150 L0 150 Z"
          fill="url(#heroAreaGrad)"
        />
        <path
          d="M0 132 C60 122,100 106,150 86 C200 66,248 48,300 29 L360 14"
          fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round"
        />
        <circle cx="300" cy="29" r="5.5" fill="#7c3aed" stroke="white" strokeWidth="2.5" />
        <rect x="252" y="4" width="94" height="36" rx="9" fill="#1a1a2e" />
        <text x="299" y="18" fill="rgba(255,255,255,0.5)" fontSize="9" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">REVENUE</text>
        <text x="299" y="34" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">₹18.4L</text>
      </svg>

      {/* Metric tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
        {[
          { label: "ROAS",  value: "9×",   trend: "+180%", color: "#7c3aed", bg: "#f5f0ff" },
          { label: "Leads", value: "2.4K", trend: "+64%",  color: "#059669", bg: "#f0fdf4" },
          { label: "CTR",   value: "8.2%", trend: "+41%",  color: "#0284c7", bg: "#f0f9ff" },
        ].map(m => (
          <div key={m.label} style={{ background: m.bg, borderRadius: "12px", padding: "12px 14px" }}>
            <div style={{ fontSize: "10px", color: "#9ca3af", fontWeight: "700", letterSpacing: "0.06em", marginBottom: "5px" }}>{m.label}</div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: m.color, lineHeight: 1.1 }}>{m.value}</div>
            <div style={{ fontSize: "11px", color: m.color, fontWeight: "600", marginTop: "3px", opacity: 0.75 }}>{m.trend}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #ffffff 0%, #f5eeff 40%, #e4ccff 70%, #d4b0fa 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div className="hidden sm:block" style={{
        position: "absolute", top: "-150px", right: "8%",
        width: "560px", height: "560px", borderRadius: "50%",
        background: "rgba(139,92,246,0.12)", filter: "blur(90px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-100px", left: "3%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "rgba(196,181,253,0.2)", filter: "blur(70px)",
        pointerEvents: "none",
      }} />
      <div className="hidden lg:block" style={{
        position: "absolute", top: "35%", left: "42%",
        width: "220px", height: "220px", borderRadius: "50%",
        background: "rgba(167,139,250,0.1)", filter: "blur(45px)",
        pointerEvents: "none",
      }} />

      {/* Body */}
      <div
        className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-12"
        style={{ paddingTop: "20px", minHeight: "100vh", display: "flex", alignItems: "center" }}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center py-10 lg:py-16">

          {/* ── Left: Copy ── */}
          <div>

            {/* Trust badge */}
            <div className="mb-5 lg:mb-7 hero-badge">
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "7px",
                fontSize: "11px", fontWeight: "700", color: "#5b21b6",
                background: "rgba(91,33,182,0.07)",
                border: "1.5px solid rgba(91,33,182,0.18)",
                padding: "7px 14px", borderRadius: "24px",
                letterSpacing: "0.03em",
              }}>
                <CheckIcon />
                Trusted by 200+ Growing Businesses
              </span>
            </div>

            {/* Headline */}
            <h1
              className="hero-h1"
              style={{
                fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
                fontSize: "clamp(2rem, 6.5vw, 4.4rem)",
                fontWeight: "800",
                lineHeight: 1.07,
                letterSpacing: "-0.025em",
                color: "#0f0a1e",
                marginBottom: "20px",
              }}
            >
              We Build Brands
              <br />
              That Drive
              <br />
              <span style={{
                background: "linear-gradient(90deg, #6b21d9 0%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Real Growth.
              </span>
            </h1>

            {/* Subtext */}
            <p
              className="text-sm sm:text-base hero-sub"
              style={{
                lineHeight: "1.8",
                color: "#64748b",
                maxWidth: "460px",
                marginBottom: "32px",
                fontFamily: "var(--font-inter, 'Inter', sans-serif)",
              }}
            >
              At ElliteHub, we don&apos;t just run campaigns — we craft
              strategies that connect, convert, and create long-term
              impact for your business.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-8 lg:mb-12 hero-ctas">
              <Link
                href="#contact"
                className="transition-all duration-200 hover:scale-[1.04] hover:brightness-110 active:scale-[0.97]"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "linear-gradient(135deg, #6b21d9, #8b5cf6)",
                  color: "white",
                  fontSize: "14px", fontWeight: "600",
                  padding: "13px 26px", borderRadius: "12px",
                  textDecoration: "none",
                  boxShadow: "0 8px 28px rgba(107,33,217,0.38)",
                  fontFamily: "var(--font-inter, sans-serif)",
                }}
              >
                Let&apos;s Grow Together
                <span style={{ fontSize: "16px" }}>→</span>
              </Link>
              <Link
                href="#services"
                className="transition-all duration-200 hover:scale-[1.04] hover:bg-purple-50 hover:border-purple-400 active:scale-[0.97]"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "white",
                  color: "#6b21d9",
                  fontSize: "14px", fontWeight: "600",
                  padding: "13px 22px", borderRadius: "12px",
                  textDecoration: "none",
                  border: "1.5px solid rgba(107,33,217,0.22)",
                  fontFamily: "var(--font-inter, sans-serif)",
                }}
              >
                Explore Services
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap border-t border-purple-100 hero-stats">
              {[
                { value: "200+", label: "Brands Built" },
                { value: "98%",  label: "Client Retention" },
                { value: "4.9★", label: "Average Rating" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`pt-4 pb-2 ${i < 2 ? "border-r border-purple-100" : ""} ${i === 0 ? "pr-4 sm:pr-7" : i === 2 ? "pl-4 sm:pl-7" : "px-4 sm:px-7"}`}
                >
                  <div style={{
                    fontSize: "clamp(18px, 3.5vw, 28px)",
                    fontWeight: "800",
                    color: "#6b21d9",
                    fontFamily: "var(--font-readex, sans-serif)",
                    lineHeight: 1.1,
                    marginBottom: "4px",
                  }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: "500" }}>{stat.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* ── Right: Dashboard ── */}
          <div className="hidden lg:block relative hero-card">

            {/* Floating badge — Revenue Growth */}
            <div style={{
              position: "absolute", top: "-28px", left: "-24px", zIndex: 20,
              background: "white", borderRadius: "16px",
              boxShadow: "0 10px 36px rgba(107,33,217,0.14)",
              padding: "14px 18px",
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "12px",
                background: "linear-gradient(135deg, #6b21d9, #a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <TrendIcon />
              </div>
              <div>
                <div style={{ fontSize: "11px", color: "#9ca3af", fontWeight: "500", marginBottom: "2px" }}>Revenue Growth</div>
                <div style={{ fontSize: "17px", fontWeight: "800", color: "#1a1a2e" }}>+240%</div>
              </div>
            </div>

            <DashboardCard />

            {/* Floating badge — Rating */}
            <div style={{
              position: "absolute", bottom: "-22px", right: "-18px", zIndex: 20,
              background: "white", borderRadius: "16px",
              boxShadow: "0 10px 36px rgba(107,33,217,0.14)",
              padding: "14px 20px",
              display: "flex", alignItems: "center", gap: "12px",
            }}>
              <div style={{ fontSize: "28px", color: "#f59e0b", lineHeight: 1, flexShrink: 0 }}>★</div>
              <div>
                <div style={{ fontSize: "17px", fontWeight: "800", color: "#1a1a2e" }}>4.9 / 5.0</div>
                <div style={{ fontSize: "11px", color: "#9ca3af", fontWeight: "500" }}>150+ Client Reviews</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
