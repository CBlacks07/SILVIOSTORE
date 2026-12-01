import Link from "next/link";
import {
  Truck, ShieldCheck, CreditCard, Headset, Package,
  Star, Heart, Gift, Tag, Zap, Globe, Phone, Mail,
  MapPin, Clock, Award, Shield, Sparkles, type LucideIcon,
} from "lucide-react";
import lazy from "next/dynamic";
import { sql } from "@/lib/db";
import { Hero } from "@/components/home/Hero";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { Reveal } from "@/components/ui/Reveal";
import { CategoriesMarquee } from "@/components/home/CategoriesMarquee";
import { getFeaturedProducts } from "@/lib/queries";
import { getSetting, listActiveBanners, listActiveBrands } from "@/lib/settings";
import type { Category } from "@/lib/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Truck, ShieldCheck, CreditCard, Headset, Package,
  Star, Heart, Gift, Tag, Zap, Globe, Phone, Mail,
  MapPin, Clock, Award, Shield, Sparkles,
};

const SelectionStrip = lazy(() => import("@/components/home/SelectionStrip").then(m => ({ default: m.SelectionStrip })), { ssr: false, loading: () => <div className="h-72 rounded-2xl skeleton-shimmer" /> });
const BannerSlider   = lazy(() => import("@/components/ui/BannerSlider").then(m => ({ default: m.BannerSlider })), { ssr: false, loading: () => <div className="h-48 sm:h-64 rounded-2xl skeleton-shimmer" /> });
const BrandLogo      = lazy(() => import("@/components/home/BrandLogo").then(m => ({ default: m.BrandLogo })), { ssr: false });
const WhySilvioStore = lazy(() => import("@/components/home/WhySilvioStore").then(m => ({ default: m.WhySilvioStore })), { ssr: false, loading: () => <div className="h-40 rounded-2xl skeleton-shimmer" /> });
const Testimonials   = lazy(() => import("@/components/home/Testimonials").then(m => ({ default: m.Testimonials })), { ssr: false, loading: () => <div className="h-40 rounded-2xl skeleton-shimmer" /> });

export const revalidate = 60;

export default async function HomePage() {
  const [featured, categories, hero, cta, topBanners, brands, features, testimonials, midBanners] = await Promise.all([
    getFeaturedProducts(8),
    sql<Pick<Category, "slug" | "name">[]>`
      select slug, name from categories
      order by
        case
          when lower(slug) like '%smartphone%' or lower(name) like '%smartphone%' then 1
          when lower(slug) like '%telephone%' or lower(name) like '%telephone%' then 1
          else 0
        end asc,
        sort_order asc,
        name asc
    `,
    getSetting("home_hero"),
    getSetting("home_cta"),
    listActiveBanners("home_hero"),
    listActiveBrands(),
    getSetting("features"),
    getSetting("testimonials"),
    listActiveBanners("home_mid")
  ]);

  const heroExtraImages: string[] = []; // bannières affichées dans BannerSlider, pas dans le hero

  return (
    <>
      <Hero hero={hero} extraImages={heroExtraImages} />
      <MarqueeStrip />

      {/* ── 01 · SÉLECTION ── */}
      <Reveal as="section" className="container-page" style={{ paddingTop: "clamp(56px,8vw,88px)", paddingBottom: "clamp(56px,8vw,88px)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(14px,2.5vw,22px)", marginBottom: "clamp(32px,5vw,48px)" }}>
          <span style={{ fontFamily: "Georgia,serif", fontSize: "clamp(60px,10vw,100px)", fontWeight: 900, color: "transparent", WebkitTextStroke: "1.5px rgba(217,119,6,0.18)", lineHeight: 0.85, letterSpacing: "-0.04em", flexShrink: 0, userSelect: "none" }} aria-hidden>01</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: "10px", fontWeight: 800, letterSpacing: "0.28em", textTransform: "uppercase", color: "#d97706", margin: "0 0 6px" }}>Sélection</p>
            <h2 style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(22px,3.5vw,44px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#1a1008", margin: 0, lineHeight: 1.1 }}>Notre sélection du moment</h2>
          </div>
          <Link href="/catalogue" className="hidden sm:inline-flex btn-hero-outline" style={{ flexShrink: 0 }}>Tout voir</Link>
        </div>
        {featured.length === 0 ? (
          <div className="card p-10 text-center text-sm text-brand-500">
            Aucun produit vedette pour le moment. Connectez-vous à l'admin pour en ajouter.
          </div>
        ) : (
          <SelectionStrip products={featured} />
        )}
      </Reveal>

      {/* ── 02 · CATÉGORIES ── */}
      <section style={{ paddingTop: "clamp(48px,7vw,80px)", paddingBottom: "clamp(48px,7vw,80px)", background: "rgba(26,16,8,0.025)" }}>
        <div className="container-page">
          <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(14px,2.5vw,22px)", marginBottom: "clamp(28px,4vw,40px)" }}>
            <span style={{ fontFamily: "Georgia,serif", fontSize: "clamp(60px,10vw,100px)", fontWeight: 900, color: "transparent", WebkitTextStroke: "1.5px rgba(217,119,6,0.18)", lineHeight: 0.85, letterSpacing: "-0.04em", flexShrink: 0, userSelect: "none" }} aria-hidden>02</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: "10px", fontWeight: 800, letterSpacing: "0.28em", textTransform: "uppercase", color: "#d97706", margin: "0 0 6px" }}>Catalogue</p>
              <h2 style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(22px,3.5vw,44px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#1a1008", margin: 0, lineHeight: 1.1 }}>Explorer par catégorie</h2>
            </div>
            <Link href="/catalogue" className="hidden sm:inline-flex btn-hero-outline" style={{ flexShrink: 0 }}>Catalogue</Link>
          </div>
          <CategoriesMarquee categories={categories} />
        </div>
      </section>

      {/* Bannières admin */}
      {topBanners.filter(b => b.image_url || b.title).length > 0 && (
        <div style={{ marginTop: "0" }}>
          <BannerSlider banners={topBanners.filter(b => b.image_url || b.title)} />
        </div>
      )}

      {/* ── FEATURES ── */}
      {features?.enabled && (
        <Reveal as="section" className="container-page" style={{ paddingTop: "clamp(48px,7vw,72px)", paddingBottom: "clamp(48px,7vw,72px)" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {(features.items || []).map((item: any) => {
              const Icon = ICON_MAP[item.icon] || Package;
              return (
                <div key={item.title} className="card card-hover px-4 py-3 flex items-center gap-3" style={{ borderColor: "rgba(217,119,6,0.15)" }}>
                  <div className="rounded-lg bg-gradient-to-br from-accent/15 to-accent/5 p-2 text-accent ring-1 ring-accent/15 shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-brand-950 text-sm">{item.title}</p>
                    <p className="text-xs text-brand-600 truncate">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      )}

      {/* ── 03 · MARQUES ── */}
      {brands.length > 0 && (
        <section style={{ paddingTop: "clamp(48px,7vw,80px)", paddingBottom: "clamp(48px,7vw,80px)", borderTop: "1px solid rgba(217,119,6,0.09)", borderBottom: "1px solid rgba(217,119,6,0.09)" }}>
          <div className="container-page" style={{ marginBottom: "clamp(28px,4vw,40px)" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(14px,2.5vw,22px)" }}>
              <span style={{ fontFamily: "Georgia,serif", fontSize: "clamp(60px,10vw,100px)", fontWeight: 900, color: "transparent", WebkitTextStroke: "1.5px rgba(217,119,6,0.18)", lineHeight: 0.85, letterSpacing: "-0.04em", flexShrink: 0, userSelect: "none" }} aria-hidden>03</span>
              <div>
                <p style={{ fontSize: "10px", fontWeight: 800, letterSpacing: "0.28em", textTransform: "uppercase", color: "#d97706", margin: "0 0 6px" }}>Marques</p>
                <h2 style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(22px,3.5vw,44px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#1a1008", margin: 0, lineHeight: 1.1 }}>Les grandes marques, à portée de main.</h2>
              </div>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "60px", background: "linear-gradient(to right, rgb(250,248,245), transparent)", zIndex: 1, pointerEvents: "none" }} />
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "60px", background: "linear-gradient(to left, rgb(250,248,245), transparent)", zIndex: 1, pointerEvents: "none" }} />
            <style>{`.brands-scroll::-webkit-scrollbar{display:none}`}</style>
            <div className="brands-scroll" style={{ display: "flex", alignItems: "center", gap: "clamp(32px,5vw,64px)", overflowX: "auto", scrollbarWidth: "none", padding: "8px 60px", WebkitOverflowScrolling: "touch" as any }}>
              {brands.map((b) => (
                <div key={b.id} style={{ flexShrink: 0 }}>
                  <BrandLogo name={b.name} logo_url={b.logo_url} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <WhySilvioStore />

      <Testimonials data={testimonials} />

      {/* Bannières milieu */}
      {midBanners.filter(b => b.image_url || b.title).length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <BannerSlider banners={midBanners.filter(b => b.image_url || b.title)} />
        </div>
      )}

      {/* CTA + SEO — full width */}
      <section className="mt-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a1008 0%, #2c1c06 60%, #1a1008 100%)" }}
      >
          {/* Gold glow */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 5% 30%, rgba(217,119,6,0.18) 0%, transparent 55%), radial-gradient(ellipse at 95% 70%, rgba(217,119,6,0.10) 0%, transparent 55%)" }} />

          {/* Top — CTA */}
          {cta.enabled && (
            <div className="container-page" style={{ paddingTop: "clamp(40px, 6vw, 64px)", paddingBottom: "32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
              <div className="flex-1">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white">{cta.title}</h3>
                <p className="mt-2 text-sm leading-relaxed max-w-xl" style={{ color: "rgba(253,230,138,0.85)" }}>{cta.text}</p>
              </div>
              {cta.cta_label && cta.cta_link && (
                <Link href={cta.cta_link} className="btn-accent shrink-0 self-start sm:self-auto">{cta.cta_label}</Link>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="container-page"><div style={{ height: "1px", background: "rgba(217,119,6,0.20)" }} /></div>

          {/* Bottom — SEO 3 colonnes */}
          <div className="container-page" style={{ paddingTop: "32px", paddingBottom: "clamp(40px, 6vw, 56px)", display: "grid", gap: "32px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {[
              { title: "Pochettes de luxe & coques originales", text: "Sélection premium de pochettes et coques pour iPhone, Samsung et tous modèles. Designs exclusifs, matériaux haut de gamme — protection et style réunis." },
              { title: "Accessoires authentiques & garantis", text: "Bracelets Apple Watch cuir, chargeurs rapides USB-C, verres trempés — chaque accessoire est vérifié, original et garanti avant expédition." },
              { title: "Livraison dans toute la sous région", text: "Lomé-Nukafu, Togo. Livraison au Bénin, Ghana, Côte d'Ivoire, Sénégal, Burkina Faso et plus. Paiement Mobile Money accepté." },
            ].map(({ title, text }) => (
              <div key={title}>
                <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#d97706", margin: "0 0 8px", letterSpacing: "0.01em" }}>{title}</h3>
                <p style={{ fontSize: "13px", color: "rgba(253,230,138,0.70)", lineHeight: 1.65, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>

        {/* FAQ Schema pour Google */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Où acheter des pochettes de luxe pour téléphone au Togo ?",
              "acceptedAnswer": { "@type": "Answer", "text": "SILVIO STORE à Lomé-Nukafu propose une large sélection de pochettes de luxe et coques originales pour iPhone et Samsung. Commandez en ligne sur silviostore.com avec livraison partout dans la sous région." }
            },
            {
              "@type": "Question",
              "name": "Les accessoires téléphone de SILVIO STORE sont-ils originaux ?",
              "acceptedAnswer": { "@type": "Answer", "text": "Oui, tous les accessoires téléphone vendus sur SILVIO STORE sont authentiques et originaux. Coques, pochettes, bracelets Apple Watch, chargeurs — chaque produit est vérifié avant expédition." }
            },
            {
              "@type": "Question",
              "name": "Peut-on payer en Mobile Money sur SILVIO STORE ?",
              "acceptedAnswer": { "@type": "Answer", "text": "Oui, SILVIO STORE accepte le paiement Mobile Money (MTN, Moov, Orange, Togocel) via FedaPay. Livraison dans toute la sous région." }
            },
            {
              "@type": "Question",
              "name": "SILVIO STORE livre-t-il en dehors du Togo ?",
              "acceptedAnswer": { "@type": "Answer", "text": "Oui, SILVIO STORE livre dans toute la sous région : Togo, Bénin, Ghana, Côte d'Ivoire, Sénégal, Burkina Faso, Mali, Niger, Guinée et Nigeria." }
            }
          ]
        })}} />
      </section>
    </>
  );
}
