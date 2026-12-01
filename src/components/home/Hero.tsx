"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star, Truck, ShieldCheck } from "lucide-react";

type Slide = {
  image_url: string;
  title?: string;
  subtitle?: string;
  badge_text?: string;
  cta_label?: string;
  cta_link?: string;
  cta2_label?: string;
  cta2_link?: string;
  product_name?: string;
  price?: string;
};

const AUTOPLAY_MS = 7000;

const CSS = `
.hero-section {
  position: relative;
  background: #0d0804;
  overflow: hidden;
}
.hero-grid {
  display: flex;
  flex-direction: column;
}
@media (min-width: 1024px) {
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: clamp(640px, 90vh, 920px);
    max-width: 1920px;
    margin: 0 auto;
  }
}

/* ── LEFT PANEL ── */
.hero-left {
  position: relative;
  padding: clamp(48px,8vh,96px) clamp(24px,5vw,80px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(24px,3.5vh,40px);
  overflow: hidden;
  background: linear-gradient(135deg, #0d0804 0%, #1a1008 60%, #110b04 100%);
}
.hero-ghost {
  position: absolute;
  bottom: -0.08em;
  left: -0.04em;
  font-family: Georgia,'Times New Roman',serif;
  font-size: clamp(100px,18vw,200px);
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1px rgba(217,119,6,0.06);
  line-height: 1;
  letter-spacing: -0.04em;
  pointer-events: none;
  user-select: none;
  z-index: 0;
}
.hero-left-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(18px,2.5vh,28px);
}

@keyframes heroIn {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: none; }
}
@keyframes heroImgIn {
  from { opacity: 0; transform: scale(1.05); }
  to   { opacity: 1; transform: scale(1); }
}
.hero-anim      { animation: heroIn    0.65s cubic-bezier(0.22,1,0.36,1) both; }
.hero-img-anim  { animation: heroImgIn 0.80s cubic-bezier(0.22,1,0.36,1) both; }
@media (prefers-reduced-motion: reduce) {
  .hero-anim, .hero-img-anim { animation: none; }
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #d97706;
}
.hero-eyebrow-line {
  display: block;
  width: 24px;
  height: 1.5px;
  background: #d97706;
  flex-shrink: 0;
}

.hero-title {
  font-family: Georgia,'Times New Roman',serif;
  font-size: clamp(44px,8vw,108px);
  font-weight: 700;
  line-height: 1.0;
  letter-spacing: -0.03em;
  color: #fff;
  margin: 0;
}
.hero-title em {
  color: #d97706;
  font-style: italic;
}

.hero-sub {
  font-size: clamp(14px,1.5vw,16px);
  line-height: 1.75;
  color: rgba(255,255,255,0.58);
  max-width: 460px;
  margin: 0;
}

.hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; }

.hero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  background: #d97706;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-decoration: none;
  border-radius: 3px;
  transition: all 0.2s ease;
}
.hero-btn-primary:hover {
  background: #b45309;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(217,119,6,0.30);
}
.hero-btn-arrow { font-size: 16px; transition: transform 0.2s ease; }
.hero-btn-primary:hover .hero-btn-arrow { transform: translateX(4px); }

.hero-btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 14px 24px;
  color: rgba(255,255,255,0.68);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(255,255,255,0.14);
  border-radius: 3px;
  transition: all 0.2s ease;
}
.hero-btn-ghost:hover {
  color: #fff;
  border-color: rgba(255,255,255,0.38);
  background: rgba(255,255,255,0.05);
}

.hero-trust {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
  padding-top: clamp(20px,3vh,32px);
  border-top: 1px solid rgba(255,255,255,0.07);
}
.hero-trust-item { display: flex; align-items: center; gap: 10px; }
.hero-trust-icon {
  width: 34px; height: 34px;
  border-radius: 7px;
  background: rgba(217,119,6,0.12);
  color: #d97706;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.hero-trust-num  { font-size: 13px; font-weight: 800; color: #fff; line-height: 1.2; }
.hero-trust-lbl  { font-size: 11px; color: rgba(255,255,255,0.38); margin-top: 1px; }

/* ── RIGHT PANEL ── */
.hero-right {
  position: relative;
  overflow: hidden;
  background: #080503;
  min-height: clamp(300px,55vw,920px);
}
@media (max-width: 1023px) {
  .hero-right { order: -1; min-height: clamp(260px,55vw,420px); }
}
.hero-img-frame {
  position: absolute;
  inset: 0;
}
.hero-img-frame::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(8,5,3,0.70) 0%, rgba(8,5,3,0.12) 40%, transparent 60%);
  pointer-events: none;
}

.hero-caption {
  position: absolute;
  bottom: clamp(16px,2.5vw,28px);
  left: clamp(16px,3.5vw,36px);
  right: clamp(72px,10vw,96px);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  background: rgba(8,5,3,0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(217,119,6,0.15);
  border-radius: 8px;
  padding: 14px 18px;
  z-index: 3;
}
.hero-caption-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #d97706;
  margin-bottom: 5px;
}
.hero-caption-name {
  font-family: Georgia,serif;
  font-size: clamp(15px,1.6vw,20px);
  font-weight: 700;
  color: #fff;
  line-height: 1.25;
  max-width: 220px;
}
.hero-caption-price {
  font-size: clamp(18px,2vw,26px);
  font-weight: 900;
  color: #f59e0b;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  flex-shrink: 0;
}
@media (max-width: 640px) {
  .hero-caption { flex-direction: column; align-items: flex-start; }
}

.hero-nav-top {
  position: absolute;
  top: clamp(14px,2.5vw,24px);
  left: clamp(14px,3vw,32px);
  display: flex;
  gap: 8px;
  z-index: 3;
}
.hero-nav-btn {
  width: 38px; height: 38px;
  display: grid;
  place-items: center;
  background: rgba(8,5,3,0.55);
  backdrop-filter: blur(8px);
  color: rgba(255,255,255,0.80);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.hero-nav-btn:hover {
  background: rgba(217,119,6,0.30);
  border-color: #d97706;
  color: #fff;
}

.hero-counter {
  position: absolute;
  top: clamp(14px,2.5vw,24px);
  right: clamp(14px,3vw,32px);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(255,255,255,0.40);
  z-index: 3;
  font-variant-numeric: tabular-nums;
}
.hero-counter strong { color: rgba(255,255,255,0.88); }

.hero-vert-nav {
  position: absolute;
  right: clamp(14px,2vw,22px);
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  z-index: 3;
}
.hero-vert-dot {
  width: 2px;
  height: 20px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  padding: 0;
  background: rgba(255,255,255,0.22);
  transition: all 0.3s ease;
}
.hero-vert-dot-active { height: 40px; background: #d97706; }

@media (max-width: 1023px) {
  .hero-vert-nav { display: none; }
  .hero-counter  { font-size: 10px; }
}
`;

export function Hero({ hero, extraImages = [] }: any) {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const pausedRef = useRef(false);

  const slides = useMemo<Slide[]>(() => {
    const arr: Slide[] = [];
    if (Array.isArray(hero?.slides)) {
      hero.slides.forEach((s: any) => {
        if (s?.image_url || s?.title) arr.push(s);
      });
    }
    if (arr.length === 0) {
      arr.push({
        image_url:  hero?.image_url  || hero?.image || "",
        title:      hero?.title      || "Le luxe au bout des doigts",
        subtitle:   hero?.subtitle   || "La référence des accessoires premium dans la sous région.",
        badge_text: hero?.badge_text || "SILVIO STORE",
        cta_label:  hero?.cta_label  || "Découvrir la collection",
        cta_link:   hero?.cta_link   || "/catalogue",
        cta2_label: hero?.cta2_label || "",
        cta2_link:  hero?.cta2_link  || "",
      });
    }
    if (Array.isArray(extraImages)) {
      extraImages.forEach((url: string) => {
        if (url && !arr.find(s => s.image_url === url)) {
          arr.push({ image_url: url, title: hero?.title || "Le luxe au bout des doigts", subtitle: hero?.subtitle || "" });
        }
      });
    }
    return arr;
  }, [hero, extraImages]);

  const navigate = (dir: 1 | -1) => {
    setAnimKey(k => k + 1);
    setCurrent(i => dir > 0 ? (i + 1) % slides.length : (i === 0 ? slides.length - 1 : i - 1));
  };

  const goTo = (i: number) => {
    setAnimKey(k => k + 1);
    setCurrent(i);
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      if (!pausedRef.current) navigate(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [slides.length]);

  if (!slides.length) return null;

  const slide   = slides[current];
  const hasMany = slides.length > 1;
  const titleParts = (slide.title || "Le luxe au bout des doigts").split(/\s*\/\s*/);

  return (
    <section
      className="hero-section"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="hero-grid">

        {/* ── LEFT ── */}
        <div className="hero-left">
          <div className="hero-ghost" aria-hidden>SILVIO</div>

          <div key={animKey} className="hero-anim hero-left-inner">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              {slide.badge_text || "Collection · 2026"}
            </div>

            <h1 className="hero-title">
              {titleParts.length > 1 ? (
                titleParts.map((part, i) => (
                  <span key={i} style={{ display: "block" }}>
                    {i === titleParts.length - 1 ? <em>{part}</em> : part}
                  </span>
                ))
              ) : (
                <>Le luxe<br />au bout<br /><em>des doigts.</em></>
              )}
            </h1>

            <p className="hero-sub">
              {slide.subtitle || "Accessoires premium — coques, pochettes, bracelets. Livrés dans toute la sous région."}
            </p>

            <div className="hero-ctas">
              <Link href={slide.cta_link || "/catalogue"} className="hero-btn-primary">
                <span>{slide.cta_label || "Explorer le catalogue"}</span>
                <span className="hero-btn-arrow" aria-hidden>→</span>
              </Link>
              <Link
                href={slide.cta2_link || "/catalogue?categorie=nouveautes"}
                className="hero-btn-ghost"
              >
                {slide.cta2_label || "Voir les nouveautés"}
              </Link>
            </div>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-item">
              <div className="hero-trust-icon"><Star className="h-4 w-4" fill="currentColor" /></div>
              <div>
                <div className="hero-trust-num">4,9 / 5</div>
                <div className="hero-trust-lbl">200+ avis vérifiés</div>
              </div>
            </div>
            <div className="hero-trust-item">
              <div className="hero-trust-icon"><Truck className="h-4 w-4" /></div>
              <div>
                <div className="hero-trust-num">Livraison &lt; 72h</div>
                <div className="hero-trust-lbl">Dans toute la sous région</div>
              </div>
            </div>
            <div className="hero-trust-item">
              <div className="hero-trust-icon"><ShieldCheck className="h-4 w-4" /></div>
              <div>
                <div className="hero-trust-num">Garantie 30j</div>
                <div className="hero-trust-lbl">Échange ou remboursement</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="hero-right">
          {slide.image_url ? (
            <div key={"img-" + animKey} className="hero-img-anim hero-img-frame">
              <Image
                src={slide.image_url}
                alt={slide.product_name || slide.title || "Produit vedette"}
                fill
                priority={current === 0}
                sizes="(max-width: 1023px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          ) : (
            <div className="hero-img-frame" style={{ background: "linear-gradient(135deg,#1a1008,#0d0804)" }} />
          )}

          {hasMany && (
            <div className="hero-nav-top">
              <button className="hero-nav-btn" onClick={() => navigate(-1)} aria-label="Slide précédent">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button className="hero-nav-btn" onClick={() => navigate(1)} aria-label="Slide suivant">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {hasMany && (
            <div className="hero-counter">
              <strong>{String(current + 1).padStart(2, "0")}</strong>
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </div>
          )}

          {hasMany && (
            <div className="hero-vert-nav">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`hero-vert-dot${i === current ? " hero-vert-dot-active" : ""}`}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}

          {(slide.product_name || slide.title) && (
            <div key={"cap-" + animKey} className="hero-caption hero-anim">
              <div>
                <div className="hero-caption-label">En vedette</div>
                <div className="hero-caption-name">{slide.product_name || slide.title}</div>
              </div>
              {slide.price && <div className="hero-caption-price">{slide.price}</div>}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
