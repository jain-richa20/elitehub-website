"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { posts } from "@/lib/posts";
import AnimateIn from "./AnimateIn";

function BlogCard({ post }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/blog/${post.id}`}
      style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "20px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={{
        borderRadius: "20px",
        overflow: "hidden",
        width: "100%",
        aspectRatio: "4/3",
        position: "relative",
        boxShadow: hovered
          ? "0 20px 50px rgba(124,58,237,0.22)"
          : "0 4px 20px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.3s ease",
      }}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          style={{
            objectFit: "cover",
            transition: "transform 0.45s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(91,39,190,0.55)",
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}>
          <span style={{
            color: "white", fontSize: "14px", fontWeight: "700",
            letterSpacing: "0.08em",
            border: "2px solid rgba(255,255,255,0.7)",
            padding: "10px 22px", borderRadius: "30px",
            backdropFilter: "blur(4px)",
          }}>
            READ ARTICLE →
          </span>
        </div>
      </div>

      {/* Category pill */}
      <span style={{
        alignSelf: "flex-start",
        fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em",
        color: "#7c3aed", background: "#f3e8ff",
        padding: "4px 14px", borderRadius: "20px",
      }}>{post.category.toUpperCase()}</span>

      {/* Title */}
      <h3 style={{
        fontSize: "clamp(16px, 1.6vw, 20px)",
        fontWeight: "800",
        color: hovered ? "#7c3aed" : "#1a1a2e",
        lineHeight: "1.4",
        margin: 0,
        fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
        transition: "color 0.25s ease",
      }}>
        {post.title}
      </h3>

      {/* Excerpt */}
      <p style={{ fontSize: "14px", color: "#6b7280", lineHeight: "1.7", margin: 0 }}>
        {post.excerpt}
      </p>

      {/* Read more */}
      <span style={{
        fontSize: "13px", fontWeight: "700",
        color: "#7c3aed", display: "flex", alignItems: "center", gap: "6px",
        opacity: hovered ? 1 : 0.4,
        transform: hovered ? "translateX(4px)" : "translateX(0)",
        transition: "opacity 0.25s ease, transform 0.25s ease",
      }}>
        Read Full Article <span style={{ fontSize: "16px" }}>→</span>
      </span>
    </Link>
  );
}

export default function Blog() {
  return (
    <section
      id="blog"
      style={{
        background: "linear-gradient(120deg, #ffffff 0%, #ede9fe 60%, #ddd6fe 100%)",
        padding: "80px 0",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        <AnimateIn direction="up">
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{
              display: "inline-block",
              fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em",
              color: "#7c3aed", background: "#f3e8ff",
              padding: "6px 18px", borderRadius: "20px",
              marginBottom: "16px",
            }}>INSIGHTS &amp; RESOURCES</span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "800", color: "#1a1a2e",
              margin: "0 0 14px", lineHeight: "1.2",
              fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
            }}>
              Latest From Our{" "}
              <span style={{ color: "#7c3aed" }}>Blog</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#6b7280", maxWidth: "520px", margin: "0 auto", lineHeight: "1.75" }}>
              Strategies, case studies, and insights from the EliteHub team to help your brand grow faster.
            </p>
          </div>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "36px" }}>
          {posts.map((post, i) => (
            <AnimateIn key={post.id} direction="up" delay={i * 90}>
              <BlogCard post={post} />
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  );
}
