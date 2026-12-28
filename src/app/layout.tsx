import type { Metadata, Viewport } from "next";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { NAV, SERVICES, SITE } from "@/content/site";
import { PROJECTS } from "@/content/work";
import "./globals.css";

const sans = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Tamston | Custom software, web & mobile apps, AI automation", template: "%s · Tamston" },
  description: SITE.description,
  openGraph: { title: "Tamston", description: SITE.description, url: SITE.url, siteName: "Tamston", type: "website" },
  twitter: { card: "summary_large_image", title: "Tamston", description: SITE.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

// Entity facts for search engines and AI answers. Only what the site states visibly.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      logo: `${SITE.url}/icon.svg`,
      description: SITE.description,
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      areaServed: ["GB", "EU", "US"],
      knowsAbout: ["Custom software development", "Web application development", "SaaS development", "Mobile app development", "AI automation", "API integrations", "Data analytics", "Business dashboards"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software development services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: `${SITE.url}/services#${s.id}` },
        })),
      },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

/** What the curtain says on the way to each page. */
const PAGE_NAMES = Object.fromEntries([
  ["/", "Tamston."],
  ["/contact", "Let’s talk."],
  ["/privacy", "Privacy."],
  ...NAV.map((n) => [n.href, `${n.label}.`]),
  ...PROJECTS.map((p) => [`/work/${p.slug}`, `${p.name}.`]),
]);

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <PageTransition names={PAGE_NAMES} />
      </body>
    </html>
  );
}
