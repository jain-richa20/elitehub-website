"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function BlogRelatedCard({ post }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/blog/${post.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        textDecoration: "none",
        display: "flex",
        flexDirection: "column",
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: hovered
          ? "0 16px 44px rgba(124,58,237,0.20)"
          : "0 4px 24px rgba(91,39,190,0.09)",
        border: "1px solid rgba(124,58,237,0.08)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden" }}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          style={{
            objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        {/* Hover overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(91,39,190,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}>
          <span style={{
            color: "white", fontSize: "13px", fontWeight: "700",
            letterSpacing: "0.08em",
            border: "2px solid rgba(255,255,255,0.75)",
            padding: "9px 20px", borderRadius: "30px",
            backdropFilter: "blur(4px)",
          }}>
            READ ARTICLE →
          </span>
        </div>
      </div>

      <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{
          alignSelf: "flex-start",
          fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em",
          color: "#7c3aed", background: "#f3e8ff",
          padding: "4px 12px", borderRadius: "20px",
        }}>
          {post.category.toUpperCase()}
        </span>

        <h3 style={{
          fontSize: "16px", fontWeight: "700",
          color: hovered ? "#7c3aed" : "#1a1a2e",
          lineHeight: "1.45", margin: 0,
          fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
          transition: "color 0.25s ease",
        }}>
          {post.title}
        </h3>

        <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: "1.7", margin: 0 }}>
          {post.excerpt}
        </p>

        <span style={{
          fontSize: "13px", fontWeight: "700", color: "#7c3aed",
          display: "flex", alignItems: "center", gap: "5px", marginTop: "4px",
          opacity: hovered ? 1 : 0.5,
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "opacity 0.25s ease, transform 0.25s ease",
        }}>
          Read Article →
        </span>
      </div>
    </Link>
  );
}
