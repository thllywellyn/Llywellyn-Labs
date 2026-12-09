import type { Metadata } from "next";
import Script from "next/script";
import "boxicons/css/boxicons.min.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { siteDescription, siteName, siteUrl } from "./site-config";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: `${siteName} — Digital, clearly done.`,
  description: siteDescription,
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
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
