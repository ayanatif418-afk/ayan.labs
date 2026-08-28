import type { Metadata } from "next";
import { bebasNeue, inter, fraunces, generalSans } from "./fonts";
import { Grain } from "@/components/Grain";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Ayan Atif | Creative Developer & Graphic Designer`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Ayan Atif",
    "Ayan Labs",
    "Creative Developer",
    "Graphic Designer",
    "Brand Builder",
    "Karachi",
    "Portfolio",
    "Web Design",
    "Branding",
  ],
  authors: [{ name: "Ayan Atif", url: SITE_URL }],
  creator: "Ayan Atif",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${SITE_NAME} — Ayan Atif`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [{ url: "/images/brand/logo.png", width: 1254, height: 1254, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Ayan Atif`,
    description: SITE_DESCRIPTION,
    images: ["/images/brand/logo.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayan Atif",
  alternateName: "Ayan Labs",
  jobTitle: ["Creative Developer", "Graphic Designer", "Brand Builder"],
  url: SITE_URL,
  image: `${SITE_URL}/images/brand/logo.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: ["https://instagram.com/ayan.labs"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} ${fraunces.variable} ${generalSans.variable}`}
    >
      <body className="font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Grain />
        {children}
      </body>
    </html>
  );
}
