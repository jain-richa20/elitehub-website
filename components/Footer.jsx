import Image from "next/image";
import Link from "next/link";
import AnimateIn from "./AnimateIn";

function RingingPhoneIcon() {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
      {/* Wave arcs */}
      <path d="M32 8 C36 12, 38 17, 38 23" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M35 5 C41 11, 44 17, 44 23" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3" />
      {/* Phone body */}
      <path
        d="M10.6 17.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V27c0 .55-.45 1-1 1C14.61 28 7 20.39 7 11c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.01L10.6 17.8z"
        fill="white"
      />
    </svg>
  );
}

const quickLinks = ["Home", "About Us", "Services", "Contact"];
const serviceLinks = [
  "Social Media Marketing",
  "Graphic Design",
  "Website Development",
  "Digital Marketing",
  "Video Editing",
  "Brand Strategy",
];
const industries = [
  "Gyms & Fitness",
  "Restaurants",
  "Real Estate",
  "Healthcare",
  "Education",
  "E-Commerce",
  "Local Businesses",
];

export default function Footer() {
  return (
    <footer>

      {/* ── Strategy Call Banner ── */}
      <AnimateIn direction="up">
        <div
          className="py-5 px-6 lg:px-12"
          style={{ background: "#4c1d95" }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-5">
              <RingingPhoneIcon />
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: 1.4,
                  }}
                >
                  Need a quick discussion?
                </p>
                <h3
                  className="font-bold text-white"
                  style={{
                    fontFamily: "var(--font-readex)",
                    fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
                    lineHeight: 1.25,
                  }}
                >
                  Book a free strategy call
                </h3>
              </div>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
                background: "#ffffff",
                color: "#1a1a2e",
                padding: "11px 26px",
                borderRadius: "8px",
                border: "2px solid rgba(255,255,255,0.9)",
              }}
            >
              Book Now
              <span style={{ fontSize: "15px" }}>→</span>
            </Link>
          </div>
        </div>
      </AnimateIn>

      {/* ── Main Footer ── */}
      <AnimateIn direction="up" delay={80}>
      <div
        className="py-16 px-6 lg:px-12"
        style={{
          background:
            "linear-gradient(135deg, #f5f0ff 0%, #ede0ff 60%, #e4d0ff 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Col 1: Brand ── */}
          <div className="lg:pr-6">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.svg"
                alt="ElliteHub logo"
                width={52}
                height={52}
              />
              <span
                className="font-bold tracking-widest"
                style={{
                  fontFamily: "var(--font-readex)",
                  fontSize: "16px",
                  color: "#1a1a2e",
                  letterSpacing: "0.18em",
                }}
              >
                ELLITEHUB
              </span>
            </div>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "13.5px",
                lineHeight: 1.8,
                color: "#4b5563",
                maxWidth: "230px",
              }}
            >
              We help businesses grow through creative strategies, stunning
              designs and result-driven marketing.
            </p>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <h4
              className="font-bold mb-5"
              style={{
                fontFamily: "var(--font-readex)",
                fontSize: "15.5px",
                color: "#111827",
              }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((item) => (
                <li key={item}>
                  <Link
                    href={`/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "13.5px",
                      color: "#374151",
                      textDecoration: "none",
                    }}
                    className="hover:text-purple-700 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Services ── */}
          <div>
            <h4
              className="font-bold mb-5"
              style={{
                fontFamily: "var(--font-readex)",
                fontSize: "15.5px",
                color: "#111827",
              }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((item) => (
                <li key={item}>
                  <Link
                    href="/#services"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "13.5px",
                      color: "#374151",
                      textDecoration: "none",
                    }}
                    className="hover:text-purple-700 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Industries ── */}
          <div>
            <h4
              className="font-bold mb-5"
              style={{
                fontFamily: "var(--font-readex)",
                fontSize: "15.5px",
                color: "#111827",
              }}
            >
              Industries We Help
            </h4>
            <ul className="flex flex-col gap-3">
              {industries.map((item) => (
                <li
                  key={item}
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "13.5px",
                    color: "#374151",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div
          className="max-w-7xl mx-auto mt-12 pt-6"
          style={{ borderTop: "1px solid rgba(107,33,217,0.15)" }}
        >
          <p
            className="text-center"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "12.5px",
              color: "#6b7280",
            }}
          >
            © 2025 ElliteHub. All rights reserved.
          </p>
        </div>
      </div>
      </AnimateIn>

    </footer>
  );
}
