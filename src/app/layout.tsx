import type { Metadata } from "next";
import { getSetting } from "@/lib/settings";
import { sanitizeSiteName } from "@/lib/siteBrand";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthSync } from "@/components/auth/AuthSync";
import { PageAnimations } from "@/components/layout/PageAnimations";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MarketingProvider } from "@/components/marketing/MarketingProvider";
import { CompareBar } from "@/components/product/CompareBar";
import { CartToast } from "@/components/cart/CartToast";
import { FontLoader } from "@/components/layout/FontLoader";
import { BackToTop } from "@/components/ui/BackToTop";
import { FestiveSnow } from "@/components/ui/FestiveSnow";
import "./globals.css";
import "./theme.css";
import "./typography.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:wght@300;400;500;700&display=swap";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://silviostore.com";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSetting("site");
  const brandName = sanitizeSiteName(site.name) || "SILVIO STORE";
  const logoUrl = `${SITE_URL}/logo-03.png`;

  return {
    title: { default: `${brandName} | Coques, pochettes & accessoires téléphone premium`, template: `%s | ${brandName}` },
    description: `${brandName} — Pochettes de luxe, coques originales, accessoires téléphone authentiques. Bracelets Apple Watch, protections écran, chargeurs rapides. Livraison dans toute la sous région. Paiement Mobile Money.`,
    keywords: ["pochette de luxe", "coque téléphone", "pochette originale", "accessoires téléphone originaux", "coque iPhone", "bracelet Apple Watch", "protection écran", "chargeur rapide", "accessoires mobile Togo", "boutique accessoires Lomé", "SILVIO STORE", "accessoires premium sous région"],
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || "",
    },
    metadataBase: new URL(SITE_URL),
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/icon-192.png",
      shortcut: "/icon-192.png",
    },
    openGraph: {
      type: "website",
      siteName: brandName,
      locale: "fr_FR",
      images: [{ url: logoUrl, width: 1200, height: 630, alt: brandName }],
    },
    twitter: {
      card: "summary",
      site: "@silviostore",
      images: [logoUrl],
    },
  };
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "SILVIO STORE",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: `${SITE_URL}/logo-04.png`,
    width: 573,
    height: 537,
    caption: "SILVIO STORE",
  },
  image: `${SITE_URL}/logo-04.png`,
  description: "Boutique en ligne d'accessoires premium pour téléphone au Togo. Pochettes de luxe, coques originales, bracelets Apple Watch, protections écran et chargeurs rapides. Livraison dans toute la sous région. Paiement Mobile Money.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nukafu",
    addressLocality: "Lomé",
    addressRegion: "Maritime",
    addressCountry: "TG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "6.1319",
    longitude: "1.2228",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+22892602519",
      contactType: "customer service",
      availableLanguage: "French",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
    },
  ],
  sameAs: [
    "https://www.facebook.com/silviostore",
    "https://www.instagram.com/silviostore",
  ],
  priceRange: "XOF",
  currenciesAccepted: "XOF",
  paymentAccepted: "Mobile Money, Espèces",
  openingHours: ["Mo-Fr 08:00-19:00", "Sa 09:00-18:00"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SILVIO STORE",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/catalogue?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const marketing = await getSetting("marketing");
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Fonts chargées en async via FontLoader (client) pour ne pas bloquer le rendu */}
        <style dangerouslySetInnerHTML={{ __html: `:root{--font-inter:Inter,system-ui,sans-serif;--font-playfair:'Playfair Display',Georgia,serif;--font-roboto:Roboto,system-ui,sans-serif}` }} />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <FontLoader href={GOOGLE_FONTS_URL} />
        <a href="#main-content" className="skip-to-content">Aller au contenu</a>
        <AuthSync />
        <PageAnimations />
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <CartToast />
        <BackToTop />
        <CompareBar />
        <MarketingProvider settings={marketing} />
        <FestiveSnow />
      </body>
    </html>
  );
}
