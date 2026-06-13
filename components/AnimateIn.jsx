"use client";
import { useEffect, useRef, useState } from "react";

export default function AnimateIn({ children, className = "", delay = 0, direction = "up" }) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    // Delay hiding until after observer has had a chance to fire for
    // elements already in the viewport — avoids a flash on sections
    // that are visible on load.
    const t = setTimeout(() => setMounted(true), 60);

    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, []);

  const hiddenTransform = {
    up:    "translateY(30px)",
    left:  "translateX(-30px)",
    right: "translateX(30px)",
    in:    "translateY(0)",
  }[direction] ?? "translateY(30px)";

  // Before JS mounts: no inline style — content stays visible (SSR fallback).
  // This prevents a blank page when JS is slow or fails to load on a remote device.
  if (!mounted) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0)" : hiddenTransform,
        transition: "opacity 0.65s ease, transform 0.65s ease",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
