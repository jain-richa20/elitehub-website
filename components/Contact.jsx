"use client";
import { useRef, useState } from "react";
import AnimateIn from "./AnimateIn";


function EmailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" />
      <path d="M2 7l10 7 10-7" stroke="white" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="18" cy="5" r="3" fill="currentColor" />
      <circle cx="6" cy="12" r="3" fill="currentColor" />
      <circle cx="18" cy="19" r="3" fill="currentColor" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="currentColor" strokeWidth="2" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const contactItems = [
  {
    icon: <EmailIcon />,
    key: "email",
    label: "contact@ellitehub.in",
    href: "mailto:contact@ellitehub.in",
  },
  {
    icon: <LocationIcon />,
    key: "location",
    label: "121/9E Pragati Nagar, Behind LIC Office,\nMeerut 250001",
    href: null,
  },
  {
    icon: <ShareIcon />,
    key: "share",
    label: "instagram.com/ellitehub",
    href: "https://www.instagram.com/ellitehub",
  },
];

const serviceOptions = [
  "Social Media Management",
  "Performance Marketing",
  "Website Design & Development",
  "Branding",
  "SEO",
  "Content Creation",
];

const inputStyle = {
  border: "1.5px solid #e5e7eb",
  fontFamily: "var(--font-inter)",
  fontSize: "13.5px",
  borderRadius: "8px",
  padding: "12px 16px",
  width: "100%",
  outline: "none",
  color: "#374151",
  background: "#ffffff",
};

function SuccessState({ onReset }) {
  return (
    <div
      className="flex flex-col items-center justify-center text-center"
      style={{ minHeight: "360px", gap: "16px" }}
    >
      <div
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#f0fdf4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#16a34a" />
          <polyline
            points="7,12 10.5,15.5 17,9"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3
        style={{
          fontFamily: "var(--font-readex)",
          fontSize: "22px",
          fontWeight: 700,
          color: "#111827",
        }}
      >
        Message Sent!
      </h3>
      <p
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "14px",
          color: "#6b7280",
          maxWidth: "280px",
          lineHeight: 1.7,
        }}
      >
        Thanks for reaching out. We&apos;ll get back to you within 24 hours.
      </p>
      <button
        onClick={onReset}
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "13.5px",
          color: "#6b21d9",
          background: "none",
          border: "none",
          cursor: "pointer",
          textDecoration: "underline",
          marginTop: "8px",
        }}
      >
        Send another message
      </button>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  async function handleSubmit() {
    if (!formRef.current.reportValidity()) return;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xnjyopnp", {
        method: "POST",
        body: new FormData(formRef.current),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        formRef.current.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="py-14 lg:py-20"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #f5eeff 50%, #ede0ff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column */}
          <AnimateIn direction="left">
            <div>
              <p
                className="uppercase font-semibold mb-5"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  color: "#6b21d9",
                }}
              >
                Contact Us
              </p>

              <h2
                className="font-bold mb-6"
                style={{
                  fontFamily: "var(--font-readex)",
                  fontSize: "clamp(2.6rem, 5vw, 3.8rem)",
                  lineHeight: 1.1,
                  color: "#111827",
                }}
              >
                Let&apos;s Grow
                <br />
                <span style={{ color: "#6b21d9" }}>Together.</span>
              </h2>

              <p
                className="font-semibold mb-10"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  color: "#374151",
                  maxWidth: "390px",
                }}
              >
                Whether you&apos;re launching a new business or looking to scale
                an existing one, we&apos;d love to hear from you.
              </p>

              <div className="flex flex-col gap-5">
                {contactItems.map(({ icon, key, label, href }) => (
                  <div key={key} className="flex items-start gap-3">
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{ width: "40px", height: "40px", color: "#6b21d9" }}
                    >
                      {icon}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: "14px",
                          color: "#374151",
                          lineHeight: 1.7,
                          alignSelf: "center",
                          textDecoration: "none",
                        }}
                      >
                        {label}
                      </a>
                    ) : (
                      <p
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: "14px",
                          color: "#374151",
                          lineHeight: 1.7,
                          alignSelf: "center",
                          whiteSpace: "pre-line",
                        }}
                      >
                        {label}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>

          {/* Right Column — Form Card */}
          <AnimateIn direction="right">
            <div
              className="rounded-2xl"
              style={{
                background: "#ffffff",
                padding: "36px 32px",
                boxShadow: "0 8px 48px rgba(107, 33, 217, 0.1)",
              }}
            >
              {status === "success" && (
                <SuccessState onReset={() => setStatus("idle")} />
              )}

              {status !== "success" && (
                <form ref={formRef} className="flex flex-col gap-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      suppressHydrationWarning
                      type="text"
                      name="from_name"
                      placeholder="Full Name"
                      required
                      style={inputStyle}
                    />
                    <input
                      suppressHydrationWarning
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      required
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      title="Enter a valid phone number (10–15 digits)"
                      onInput={(e) => { e.target.value = e.target.value.replace(/\D/g, ""); }}
                      style={inputStyle}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      suppressHydrationWarning
                      type="email"
                      name="reply_to"
                      placeholder="Email"
                      required
                      style={inputStyle}
                    />
                    <input
                      suppressHydrationWarning
                      type="text"
                      name="business_name"
                      placeholder="Business Name"
                      style={inputStyle}
                    />
                  </div>

                  <div className="relative">
                    <select
                      suppressHydrationWarning
                      name="service"
                      defaultValue=""
                      style={{
                        ...inputStyle,
                        appearance: "none",
                        color: "#9ca3af",
                        cursor: "pointer",
                      }}
                    >
                      <option value="" disabled>
                        Services Required
                      </option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} style={{ color: "#374151" }}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <div
                      className="pointer-events-none absolute inset-y-0 right-4 flex items-center"
                      style={{ color: "#6b7280" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <polyline
                          points="6,9 12,15 18,9"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  <textarea
                    suppressHydrationWarning
                    name="message"
                    placeholder="Your Message"
                    rows={5}
                    style={{ ...inputStyle, resize: "none", lineHeight: "1.6" }}
                  />

                  {status === "error" && (
                    <p style={{ color: "#dc2626", fontSize: "13.5px", fontFamily: "var(--font-inter)" }}>
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={handleSubmit}
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-3 font-semibold transition-opacity hover:opacity-90"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "15px",
                      background: "#6b21d9",
                      color: "#ffffff",
                      padding: "15px 28px",
                      borderRadius: "10px",
                      border: "none",
                      cursor: status === "sending" ? "not-allowed" : "pointer",
                      opacity: status === "sending" ? 0.7 : 1,
                    }}
                  >
                    {status === "sending" ? "Sending…" : "Send Message"}
                    {status !== "sending" && <span style={{ fontSize: "17px" }}>→</span>}
                  </button>

                </form>
              )}
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
