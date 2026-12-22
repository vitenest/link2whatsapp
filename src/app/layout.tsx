import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VisibilityWrapper } from "@/components/layout/VisibilityWrapper";
import AuthProvider from "@/components/auth/AuthProvider";
import { ViteNestLoader } from "@/components/ads/ViteNestLoader";
import { TagManager } from "@/components/shared/TagManager";
import { getGtmId } from "@/lib/gtm";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMcpTools } from "@/components/seo/WebMcpTools";
import { prisma } from "@/lib/prisma";
import { siteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Free WhatsApp Link Generator & Tools`,
  description:
    "Create free WhatsApp links, QR codes, chat widgets and buttons. Unlimited, no signup. Track clicks in a free dashboard.",
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#075E54",
};

// Pages are served prebuilt and refreshed in the background every 5 minutes, so
// SEO changes saved in the database still appear without a deploy.
export const revalidate = 300;

async function getSiteCode() {
  if (!process.env.DATABASE_URL) return {};
  try {
    const [code, gtmId] = await Promise.all([prisma.siteSettings.findUnique({ where: { id: "global" } }), getGtmId()]);
    const headerCode = code?.headerCode;
    const footerCode = code?.footerCode;
    // The same container may already be in code saved by the previous admin panel.
    const loaded = gtmId && `${headerCode}${footerCode}`.includes(gtmId);
    return { headerCode, footerCode, gtmId: loaded ? null : gtmId };
  } catch {
    console.error("Site settings could not be read from the database.");
    return {};
  }
}

function RawCode({ html }: { html?: string | null }) {
  const code = html?.trim();
  return code ? <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: code }} /> : null;
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteCode = await getSiteCode();

  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-gray-900">
        <JsonLd data={siteSchema} />
        <RawCode html={siteCode.headerCode} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <AuthProvider>
          <VisibilityWrapper>
            <Header />
          </VisibilityWrapper>
          <main id="main" className="flex flex-grow flex-col">
            {children}
          </main>
          <VisibilityWrapper>
            <Footer />
          </VisibilityWrapper>
        </AuthProvider>
        {siteCode.gtmId && <TagManager id={siteCode.gtmId} />}
        <ViteNestLoader />
        <WebMcpTools />
        <RawCode html={siteCode.footerCode} />
      </body>
    </html>
  );
}
