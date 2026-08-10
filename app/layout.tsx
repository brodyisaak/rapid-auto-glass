import type { Metadata, Viewport } from "next";
import "./globals.css";
import { business } from "@/config/business";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { JsonLd } from "@/components/seo/json-ld";
import { globalGraph } from "@/lib/seo/schema";

export const metadata: Metadata = {
  metadataBase: new URL(business.canonicalOrigin),
  title: {
    default: "Rapid Auto Glass | Repair & Replacement in Coquitlam",
    template: "%s | Rapid Auto Glass",
  },
  description: "Clear, careful guidance for windshield and vehicle-glass service from Rapid Auto Glass in Coquitlam.",
  applicationName: business.displayName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: business.displayName,
    title: "Rapid Auto Glass",
    description: "Clear help for damaged vehicle glass in Coquitlam.",
  },
  twitter: { card: "summary", title: "Rapid Auto Glass", description: "Clear help for damaged vehicle glass in Coquitlam." },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <JsonLd data={globalGraph()} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
