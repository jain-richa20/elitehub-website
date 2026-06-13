import Image from "next/image";
import AnimateIn from "./AnimateIn";

function TargetIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="18" stroke="#6b21d9" strokeWidth="1.8" />
      <circle cx="20" cy="20" r="11" stroke="#6b21d9" strokeWidth="1.8" />
      <circle cx="20" cy="20" r="4.5" fill="#6b21d9" />
      <line x1="20" y1="2" x2="20" y2="9" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="31" x2="20" y2="38" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="2" y1="20" x2="9" y2="20" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="31" y1="20" x2="38" y2="20" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function VisionIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="18" r="8" stroke="#6b21d9" strokeWidth="1.8" />
      <path d="M20 10V7M20 29v-3M10 18H7M33 18h-3" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 13L11 11M27 13L29 11M13 23L11 25M27 23L29 25" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 30h6M18 33h4" stroke="#6b21d9" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-14 lg:py-20"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #f5eeff 50%, #ede0ff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Top: Two-column row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">

          {/* Left: Text */}
          <AnimateIn direction="left">
            <div>
              <p
                className="uppercase font-semibold mb-4"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  color: "#6b21d9",
                }}
              >
                About Us
              </p>

              <h2
                className="font-bold mb-8 text-gray-950"
                style={{
                  fontFamily: "var(--font-readex)",
                  fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                  lineHeight: 1.1,
                }}
              >
                Building Brands
                <br />
                With{" "}
                <span style={{ color: "#6b21d9" }}>Purpose.</span>
              </h2>

              <p
                className="mb-6 text-gray-600"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "15px",
                  lineHeight: 1.85,
                }}
              >
                ELLITEHUB was created with&nbsp; a simple vision-
                Helping Businesses establish a powerful online identity. We
                believe every business deserves a strong digital presence
                regardless of its size.
              </p>

              <p
                className="text-gray-600"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "15px",
                  lineHeight: 1.85,
                }}
              >
                Our team focuses on creativity, innovation, and measurable growth
                to help brands stands out in today&apos;s competitive market.
              </p>
            </div>
          </AnimateIn>

          {/* Right: Image + Quote card */}
          <AnimateIn direction="right">
            <div className="relative" style={{ paddingBottom: "90px" }}>
              <div
                className="rounded-3xl overflow-hidden"
                style={{
                  width: "100%",
                  maxWidth: "500px",
                  height: "300px",
                  border: "3px solid #7dd3fc",
                }}
              >
                <Image
                  src="/about_team.svg"
                  alt="ElliteHub team collaborating"
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Purple quote card — bottom-right */}
              <div
                className="absolute rounded-2xl p-5"
                style={{
                  background: "#6b21d9",
                  bottom: "0px",
                  right: "0px",
                  width: "210px",
                }}
              >
                <Image
                  src="/arrow_tick.svg"
                  alt=""
                  width={200}
                  height={350}
                  className="absolute"
                  style={{ bottom: "-60px", right: "135px" }}
                />
                <p
                  className="text-white font-bold uppercase"
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "12px",
                    lineHeight: 1.75,
                    letterSpacing: "0.06em",
                  }}
                >
                  We don&apos;t follow trends, we create strategies that works
                  for you.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* ── Bottom: Mission & Vision cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <AnimateIn direction="up" delay={0}>
            <div
              className="rounded-2xl p-8"
              style={{ background: "#e8d5ff" }}
            >
              <p
                className="font-bold mb-5 text-gray-900 text-center"
                style={{ fontFamily: "var(--font-readex)", fontSize: "18px" }}
              >
                Our Mission
              </p>
              <div className="flex items-start gap-4">
                <div className="shrink-0"><TargetIcon /></div>
                <p
                  className="text-gray-600"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.8 }}
                >
                  To help business to grow through impactfull digital solutions
                  and meaningful customer connections.
                </p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn direction="up" delay={160}>
            <div
              className="rounded-2xl p-8"
              style={{ background: "#e8d5ff" }}
            >
              <p
                className="font-bold mb-5 text-gray-900 text-center"
                style={{ fontFamily: "var(--font-readex)", fontSize: "18px" }}
              >
                Our Vision
              </p>
              <div className="flex items-start gap-4">
                <div className="shrink-0"><VisionIcon /></div>
                <p
                  className="text-gray-600"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "14px", lineHeight: 1.8 }}
                >
                  Our vision is to become a trusted partner for businesses
                  looking to build their presence online and connect with the
                  right audience.
                </p>
              </div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
