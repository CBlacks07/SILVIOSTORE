"use client";

import Link from "next/link";

type Category = { slug: string; name: string };

const VARIANTS = [
  { bg: "#1a1008",                                                             border: "transparent",          text: "#fff",    arrow: "#d97706" },
  { bg: "linear-gradient(135deg,rgba(217,119,6,0.11),rgba(217,119,6,0.04))",  border: "rgba(217,119,6,0.28)", text: "#1a1008", arrow: "#d97706" },
  { bg: "rgba(26,16,8,0.04)",                                                  border: "rgba(26,16,8,0.10)",   text: "#1a1008", arrow: "#1a1008" },
  { bg: "rgba(26,16,8,0.04)",                                                  border: "rgba(26,16,8,0.10)",   text: "#1a1008", arrow: "#1a1008" },
  { bg: "linear-gradient(135deg,rgba(217,119,6,0.11),rgba(217,119,6,0.04))",  border: "rgba(217,119,6,0.28)", text: "#1a1008", arrow: "#d97706" },
];

export function CategoriesMarquee({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 60,
          background: "linear-gradient(to right, #faf8f5, transparent)",
          zIndex: 1, pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 60,
          background: "linear-gradient(to left, #faf8f5, transparent)",
          zIndex: 1, pointerEvents: "none",
        }}
      />
      <style>{`.cat-scroll::-webkit-scrollbar{display:none}`}</style>
      <div
        className="cat-scroll"
        style={{
          display: "flex",
          gap: 10,
          overflowX: "auto",
          scrollbarWidth: "none",
          padding: "4px 60px 8px",
          WebkitOverflowScrolling: "touch" as any,
        }}
      >
        {categories.map((c, i) => {
          const v = VARIANTS[i % VARIANTS.length];
          return (
            <Link
              key={c.slug}
              href={"/catalogue?categorie=" + c.slug}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                padding: "16px 22px",
                minWidth: "clamp(170px,20vw,230px)",
                flexShrink: 0,
                borderRadius: 8,
                textDecoration: "none",
                background: v.bg,
                border: `1.5px solid ${v.border}`,
                transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
              }}
              onMouseOver={e => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.11)";
              }}
              onMouseOut={e => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              <span
                style={{
                  fontFamily: "Georgia,'Times New Roman',serif",
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  color: v.text,
                  lineHeight: 1.3,
                }}
              >
                {c.name}
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background:
                    v.text === "#fff"
                      ? "rgba(217,119,6,0.18)"
                      : "rgba(26,16,8,0.08)",
                  color: v.arrow,
                  fontSize: 13,
                  flexShrink: 0,
                  transition: "transform 0.2s ease",
                }}
                aria-hidden
              >
                →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
