import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VisibilityWrapper } from "@/components/layout/VisibilityWrapper";
import AuthProvider from "@/components/auth/AuthProvider";
import { AdUnit } from "@/components/ads/AdUnit";
import { AnchorAd } from "@/components/ads/AnchorAd";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMcpTools } from "@/components/seo/WebMcpTools";
import { resolveAd } from "@/lib/ads";
import { prisma } from "@/lib/prisma";
import { siteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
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
// ad and SEO changes saved in the database still appear without a deploy.
export const revalidate = 300;

async function getSiteCode() {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await prisma.siteSettings.findUnique({ where: { id: "global" } });
  } catch {
    console.error("Site settings could not be read from the database.");
    return null;
  }
}

function RawCode({ html }: { html?: string | null }) {
  const code = html?.trim();
  return code ? <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: code }} /> : null;
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [siteCode, anchorAd] = await Promise.all([getSiteCode(), resolveAd("anchor")]);

  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-gray-900">
        <JsonLd data={siteSchema} />
        <RawCode html={siteCode?.headerCode} />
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
        {anchorAd && (
          <AnchorAd>
            <AdUnit type="anchor" />
          </AnchorAd>
        )}
        <WebMcpTools />
        <RawCode html={siteCode?.footerCode} />
      </body>
    </html>
  );
}
