import type { Metadata } from "next";
import Script from "next/script";
import "boxicons/css/boxicons.min.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import {
  siteDefaultTitle,
  siteDescription,
  siteName,
  siteTagline,
  siteUrl,
} from "./site-config";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteName,
  title: {
    default: siteDefaultTitle,
    template: "%s | Llywellyn Labs",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: siteDefaultTitle,
    description: siteDescription,
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteName} — ${siteTagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteDefaultTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://lsanalab.xyz/#website",
        name: siteName,
        url: "https://lsanalab.xyz/",
        inLanguage: "en-IN",
        publisher: {
          "@id": "https://lsanalab.xyz/#organization",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://lsanalab.xyz/#organization",
        name: siteName,
        url: "https://lsanalab.xyz/",
        logo: {
          "@type": "ImageObject",
          url: "https://lsanalab.xyz/logo.png",
        },
        founder: {
          "@id": "https://lsanalab.xyz/#person",
        },
      },
      {
        "@type": "Person",
        "@id": "https://lsanalab.xyz/#person",
        name: "Llywellyn Sana",
        url: "https://lsanalab.xyz/",
        jobTitle: "Independent digital studio founder",
      },
    ],
  };

  const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script id="gtm-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              "gtm.start": new Date().getTime(),
              event: "gtm.js",
            });
            function gtag(){window.dataLayer.push(arguments);}
            gtag("js", new Date());
          `}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KZVHM9H9"
          strategy="afterInteractive"
        />
      </body>
      <Analytics/>
    </html>
  );
}
