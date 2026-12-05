import { FloatingWhatsApp } from "@/components/ui/WhatsAppLink";
import { MobileSectionNav } from "@/components/layout/MobileSectionNav";
import { DocumentLayout } from "@/components/layout/DocumentLayout";
import { VisitorTracker } from "@/components/layout/VisitorTracker";
import pageCopy from "@/content/copy-app-layout.json";
import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/site";
import { Navbar } from "@/components/layout/Navbar";
import { services } from "@/lib/content/services";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/layout/Analytics";
import { ScrollJourney } from "@/components/motion/ScrollJourney";
import { SiteMotion } from "@/components/motion/SiteMotion";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { personSchema, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Digital Growth Partner`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: ["/og-default.jpg"],
  },
  twitter: { card: "summary_large_image" },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#f2f3f0",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocumentLayout>
      <div className="site-v2 flex min-h-dvh flex-col">
        <a
          href={pageCopy.text_001}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {pageCopy.text_002}
        </a>
        <MotionProvider>
          <Navbar serviceLinks={services.map(service => ({ href: `/services/${service.slug}`, label: service.name, description: service.summary }))} />
          <main id="main" tabIndex={-1} className="min-w-0 flex-1">
            {children}
          <FloatingWhatsApp /></main>
          <Footer />
          <SiteMotion />
          <ScrollJourney />
          <MobileSectionNav key="mobile-section-navigation" />
        </MotionProvider>
        <JsonLd data={[personSchema(), websiteSchema()]} />
        <Analytics />
        <VisitorTracker />
      </div>
    </DocumentLayout>
  );
}
