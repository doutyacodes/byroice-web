import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PAGE_SEO, SITE } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const HOME = PAGE_SEO["/"];

// Defaults for the whole site; each page overrides its own title, description,
// keywords, canonical URL and sharing tags (see lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: HOME.title,
  description: HOME.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  publisher: SITE.publisher,
  category: "business",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
  },
  twitter: { card: "summary_large_image" },
  other: {
    copyright: SITE.copyright,
    "geo.region": SITE.regionCode,
    "geo.placename": SITE.city,
    "geo.country": SITE.countryCode,
  },
};

// Company details that have no standard meta tag, published as structured data.
const organisationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/assets/logo-black.png`,
      description: HOME.description,
      founder: { "@type": "Person", name: SITE.founder },
      identifier: {
        "@type": "PropertyValue",
        propertyID: "CIN",
        value: SITE.cin,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.streetAddress,
        addressLocality: SITE.city,
        addressRegion: SITE.state,
        postalCode: SITE.postalCode,
        addressCountry: SITE.countryCode,
      },
      contactPoint: SITE.phones.map((telephone) => ({
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE.email,
        telephone,
        areaServed: SITE.countryCode,
        availableLanguage: "English",
      })),
      sameAs: SITE.social,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: SITE.language,
      publisher: { "@id": `${SITE.url}/#organization` },
      copyrightHolder: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={SITE.language}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-black">
        <script
          type="application/ld+json"
          // "<" is escaped so the data can never close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
