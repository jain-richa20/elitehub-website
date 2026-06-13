import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";
import BlogRelatedCard from "@/components/BlogRelatedCard";

export function generateStaticParams() {
  return posts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === id);
  if (!post) return {};
  return { title: `${post.title} — EliteHub Blog` };
}

function ContentBlock({ block }) {
  if (block.type === "intro") return (
    <p style={{
      fontSize: "18px", fontWeight: "500", color: "#374151",
      lineHeight: "1.85", margin: 0,
      borderLeft: "5px solid #7c3aed",
      paddingLeft: "20px",
    }}>{block.text}</p>
  );

  if (block.type === "heading") return (
    <h2 style={{
      fontSize: "clamp(18px, 2.5vw, 24px)", fontWeight: "800",
      color: "#1a1a2e", margin: "12px 0 0",
      fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
    }}>{block.text}</h2>
  );

  if (block.type === "paragraph") return (
    <p style={{
      fontSize: "16px", color: "#4b5563",
      lineHeight: "1.9", margin: 0,
    }}>{block.text}</p>
  );

  if (block.type === "list") return (
    <div>
      {block.heading && (
        <h2 style={{
          fontSize: "clamp(18px, 2.5vw, 24px)", fontWeight: "800",
          color: "#1a1a2e", margin: "12px 0 16px",
          fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
        }}>{block.heading}</h2>
      )}
      <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
        {block.items.map((item, j) => (
          <li key={j} style={{
            display: "flex", alignItems: "flex-start", gap: "14px",
            fontSize: "16px", color: "#4b5563", lineHeight: "1.75",
          }}>
            <span style={{
              width: "26px", height: "26px", borderRadius: "50%",
              background: "#f3e8ff", color: "#7c3aed",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "12px", fontWeight: "700", flexShrink: 0, marginTop: "2px",
            }}>{j + 1}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );

  if (block.type === "callout") return (
    <div style={{
      background: "linear-gradient(135deg, #f3e8ff, #ede9fe)",
      borderRadius: "16px", padding: "24px 28px",
      borderLeft: "6px solid #7c3aed",
    }}>
      <p style={{
        fontSize: "16px", fontWeight: "600", color: "#5b21b6",
        lineHeight: "1.75", margin: 0, fontStyle: "italic",
      }}>{block.text}</p>
    </div>
  );

  return null;
}


export default async function BlogPost({ params }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === id);
  if (!post) notFound();

  const related = posts.filter((p) => p.id !== post.id);

  return (
    <div style={{ background: "linear-gradient(160deg, #ffffff 0%, #f5f0ff 100%)", minHeight: "100vh" }}>

      {/* Hero image */}
      <div style={{ position: "relative", width: "100%" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: "21/7", minHeight: "280px" }}>
          <Image src={post.image} alt={post.title} fill style={{ objectFit: "cover" }} priority />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, rgba(10,5,30,0.15) 0%, rgba(10,5,30,0.70) 100%)",
          }} />
        </div>

        {/* Back button */}
        <Link
          href="/#blog"
          style={{
            position: "absolute", top: "24px", left: "24px",
            display: "inline-flex", alignItems: "center", gap: "8px",
            fontSize: "13px", fontWeight: "700", color: "white",
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
            padding: "9px 18px", borderRadius: "30px", textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          ← Back to Blog
        </Link>

        {/* Title overlay */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "clamp(24px, 4vw, 48px) clamp(20px, 6vw, 80px)",
        }}>
          <span style={{
            fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em",
            color: "white", background: "#7c3aed",
            padding: "5px 14px", borderRadius: "20px",
            marginBottom: "14px", display: "inline-block",
          }}>{post.category.toUpperCase()}</span>
          <h1 style={{
            fontSize: "clamp(22px, 4vw, 42px)", fontWeight: "800",
            color: "white", lineHeight: "1.25", margin: "0 0 12px",
            fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
            maxWidth: "780px",
          }}>{post.title}</h1>
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{post.readTime}</span>
        </div>
      </div>

      {/* Article body */}
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "clamp(32px, 5vw, 64px) clamp(20px, 4vw, 40px)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {post.content.map((block, i) => (
            <ContentBlock key={i} block={block} />
          ))}
        </div>
      </div>

      {/* Related posts */}
      <div style={{
        borderTop: "1px solid rgba(124,58,237,0.1)",
        background: "linear-gradient(135deg, #faf5ff, #ede9fe)",
        padding: "clamp(48px, 6vw, 80px) clamp(20px, 5vw, 60px)",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ marginBottom: "40px" }}>
            <span style={{
              fontSize: "11px", fontWeight: "700", letterSpacing: "0.12em",
              color: "#7c3aed", background: "#f3e8ff",
              padding: "6px 18px", borderRadius: "20px",
              marginBottom: "14px", display: "inline-block",
            }}>KEEP READING</span>
            <h2 style={{
              fontSize: "clamp(22px, 3vw, 32px)", fontWeight: "800", color: "#1a1a2e",
              margin: 0, lineHeight: "1.2",
              fontFamily: "var(--font-readex, 'Readex Pro', sans-serif)",
            }}>More from the Blog</h2>
          </div>

          <div className="grid sm:grid-cols-2" style={{ gap: "28px" }}>
            {related.map((p) => (
              <BlogRelatedCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
