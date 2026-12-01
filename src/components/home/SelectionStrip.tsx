"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compare_at_price?: number | null;
  images?: string[];
  brand?: string | null;
};

export function SelectionStrip({ products }: { products: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!products.length) return null;

  const scroll = (dir: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <div style={{ position: "relative" }}>
      {/* Fade edges */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 16, width: 48, background: "linear-gradient(to right, #faf8f5, transparent)", zIndex: 2, pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 16, width: 48, background: "linear-gradient(to left, #faf8f5, transparent)", zIndex: 2, pointerEvents: "none" }} />

      {/* Nav arrows */}
      <button
        onClick={() => scroll(-1)}
        aria-label="Précédent"
        style={{
          position: "absolute", left: -16, top: "50%", transform: "translateY(-60%)",
          zIndex: 3, width: 36, height: 36, borderRadius: "50%",
          background: "#fff", border: "1.5px solid rgba(217,119,6,0.25)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.10)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#1a1008", transition: "all 0.18s ease",
        }}
        onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = "#d97706"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(217,119,6,0.18)"; }}
        onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(217,119,6,0.25)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.10)"; }}
      >
        <ChevronLeft size={16} strokeWidth={2.5} />
      </button>
      <button
        onClick={() => scroll(1)}
        aria-label="Suivant"
        style={{
          position: "absolute", right: -16, top: "50%", transform: "translateY(-60%)",
          zIndex: 3, width: 36, height: 36, borderRadius: "50%",
          background: "#fff", border: "1.5px solid rgba(217,119,6,0.25)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.10)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#1a1008", transition: "all 0.18s ease",
        }}
        onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = "#d97706"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(217,119,6,0.18)"; }}
        onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(217,119,6,0.25)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.10)"; }}
      >
        <ChevronRight size={16} strokeWidth={2.5} />
      </button>

      <style>{`.feat-scroll::-webkit-scrollbar{display:none}`}</style>
      <div
        ref={scrollRef}
        className="feat-scroll"
        style={{
          display: "flex",
          gap: 14,
          overflowX: "auto",
          scrollbarWidth: "none",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch" as any,
          padding: "6px 24px 16px",
        }}
      >
        {products.map((p, i) => {
          const img = p.images?.[0];
          const discount =
            p.compare_at_price && p.compare_at_price > p.price
              ? Math.round(((p.compare_at_price - p.price) / p.compare_at_price) * 100)
              : null;

          return (
            <Link
              key={p.id}
              href={"/produit/" + p.slug}
              className="group"
              style={{
                display: "flex",
                flexDirection: "column",
                flexShrink: 0,
                width: "clamp(190px,22vw,260px)",
                scrollSnapAlign: "start",
                borderRadius: 10,
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
                textDecoration: "none",
                transition: "box-shadow 0.25s ease, transform 0.25s ease",
              }}
              onMouseOver={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(0,0,0,0.13)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.07)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "clamp(190px,22vw,280px)", background: "#f5f3f0", overflow: "hidden", flexShrink: 0 }}>
                {img ? (
                  <Image
                    src={img}
                    alt={p.name}
                    fill
                    sizes="(min-width:1024px) 20vw, (min-width:640px) 30vw, 55vw"
                    priority={i < 3}
                    style={{ objectFit: "cover", transition: "transform 0.45s ease" }}
                    className="group-hover:scale-105"
                  />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#9ca3af" }}>
                    Aucune image
                  </div>
                )}
                {discount && (
                  <span style={{ position: "absolute", top: 10, left: 10, background: "#d97706", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999 }}>
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: "11px 13px 13px", flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                {p.brand && (
                  <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#d97706", margin: 0 }}>
                    {p.brand}
                  </p>
                )}
                <p style={{ fontSize: 12, fontWeight: 700, color: "#1a1008", margin: 0, lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any, overflow: "hidden" }}>
                  {p.name}
                </p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginTop: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 900, color: "#1a1008", fontVariantNumeric: "tabular-nums" }}>
                    {formatPrice(p.price)}
                  </span>
                  {p.compare_at_price && p.compare_at_price > p.price && (
                    <span style={{ fontSize: 10, fontWeight: 500, color: "#9ca3af", textDecoration: "line-through", fontVariantNumeric: "tabular-nums" }}>
                      {formatPrice(p.compare_at_price)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}

        {/* "Voir tout" card */}
        <Link
          href="/catalogue"
          style={{
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            flexShrink: 0, width: "clamp(130px,14vw,160px)", scrollSnapAlign: "start",
            borderRadius: 10, border: "1.5px dashed rgba(217,119,6,0.30)",
            textDecoration: "none", gap: 10, color: "#d97706",
            transition: "border-color 0.2s, background 0.2s",
          }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = "#d97706"; (e.currentTarget as HTMLElement).style.background = "rgba(217,119,6,0.04)"; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(217,119,6,0.30)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid rgba(217,119,6,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ChevronRight size={18} />
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", textAlign: "center", padding: "0 12px" }}>
            Tout le catalogue
          </span>
        </Link>
      </div>

      {/* Scroll hint — mobile only */}
      <p style={{ textAlign: "center", fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(26,16,8,0.35)", margin: "0 0 4px" }}>
        Glisser pour voir plus &nbsp;→
      </p>
    </div>
  );
}
