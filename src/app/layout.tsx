import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { FEATURES, SITE, SITE_URL, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  creator: SITE.author.name,
  category: "health",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: "/",
    locale: "en_US",
    // images come from app/opengraph-image.png
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    // images come from app/twitter-image.png
  },
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: "default" },
  formatDetection: { telephone: false },
  icons: { icon: "/favicon.ico", apple: "/icons/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

/** Describes the app to search engines and AI assistants (schema.org). */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE.name,
      url: SITE_URL,
      description: SITE.description,
      applicationCategory: "HealthApplication",
      applicationSubCategory: "Hydration tracker",
      operatingSystem: "iOS, Android, Windows, macOS, Linux (any modern browser)",
      browserRequirements: "Requires a modern browser. Reminders on iPhone need iOS 16.4 or newer.",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: FEATURES.map((f) => f.name),
      image: `${SITE_URL}/opengraph-image.png`,
      screenshot: `${SITE_URL}/opengraph-image.png`,
      author: { "@type": "Person", name: SITE.author.name, url: SITE.author.url },
      sameAs: [SITE.repo],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
        {children}
        {/* Anonymous, cookieless page-view counts (Vercel Web Analytics). Never sees what you log in the app. */}
        <Analytics />
      </body>
    </html>
  );
}
