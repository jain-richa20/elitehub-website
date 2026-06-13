import Link from "next/link";
import AnimateIn from "./AnimateIn";

export default function CTA() {
  return (
    <section className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <AnimateIn direction="up">
        <div
          className="rounded-3xl py-16 lg:py-20 px-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, #dbb8ff 0%, #c084fc 45%, #a855f7 100%)",
          }}
        >
          <h2
            className="font-bold text-gray-900 mb-4"
            style={{
              fontFamily: "var(--font-readex)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              lineHeight: 1.15,
            }}
          >
            Ready To Build Something Great ?
          </h2>

          <p
            className="text-gray-800 mb-10"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "15px",
              lineHeight: 1.7,
            }}
          >
            Let&apos;s turn your ideas into a powerful online presence.
          </p>

          <Link
            href="#contact"
            className="inline-flex items-center gap-3 font-semibold transition-opacity hover:opacity-90"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "13.5px",
              letterSpacing: "0.02em",
              background: "#ffffff",
              color: "#1a1a2e",
              padding: "14px 32px",
              borderRadius: "10px",
              border: "1.5px solid rgba(255,255,255,0.8)",
            }}
          >
            Schedule a Free Consulation
            <span aria-hidden="true" style={{ fontSize: "16px" }}>→</span>
          </Link>
        </div>
        </AnimateIn>
      </div>
    </section>
  );
}
