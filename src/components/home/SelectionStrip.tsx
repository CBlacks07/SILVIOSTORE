"use client";

import Link from "next/link";
import Image from "next/image";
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
  if (!products.length) return null;

  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 48, background: "linear-gradient(to right, #faf8f5, transparent)", zIndex: 1, pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 48, background: "linear-gradient(to left,  #faf8f5, transparent)", zIndex: 1, pointerEvents: "none" }} />
      <style>{`.feat-scroll::-webkit-scrollbar{display:none}`}</style>
      <div
        className="feat-scroll"
        style={{
          display: "flex",
          gap: 14,
          overflowX: "auto",
          scrollbarWidth: "none",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch" as any,
          padding: "6px 48px 16px",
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
      </div>
    </div>
  );
}
