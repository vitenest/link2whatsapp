import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VisibilityWrapper } from "@/components/layout/VisibilityWrapper";
import AuthProvider from "@/components/auth/AuthProvider";
import prisma from "@/lib/prisma";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Link2WhatsApp | Free WhatsApp Tools & Link Generators",
  description: "Unlimited, free WhatsApp tools. Create links, QR codes, chat widgets, buttons, and track campaigns without signup or limits.",
  metadataBase: new URL('https://link2whatsapp.com'),
  openGraph: {
    title: "Link2WhatsApp | Free WhatsApp Tools",
    description: "Create WhatsApp links, QR codes, and chat widgets instantly. Track clicks and campaigns with our free dashboard.",
    url: "https://link2whatsapp.com",
    siteName: "Link2WhatsApp",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Link2WhatsApp | Free WhatsApp Tools",
    description: "Create WhatsApp links, QR codes, and chat widgets instantly.",
  },
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let settings = null;
  try {
    settings = await prisma.siteSettings.findUnique({
      where: { id: 'global' }
    });
  } catch (err) {
    console.error("Failed to fetch settings in layout:", err);
  }

  const headerCode = settings?.headerCode?.trim();
  const footerCode = settings?.footerCode?.trim();

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased h-full`}>
      <body className="min-h-full flex flex-col bg-[#F7FAF8] text-gray-900 font-sans">
        {/* Inject Header Code safely at the top of the body without breaking Next.js hydration */}
        {headerCode && (
          <div 
            style={{ display: 'contents' }} 
            dangerouslySetInnerHTML={{ __html: headerCode }} 
          />
        )}
        
        <AuthProvider>
          <VisibilityWrapper>
            <Header />
          </VisibilityWrapper>
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <VisibilityWrapper>
            <Footer />
          </VisibilityWrapper>
        </AuthProvider>

        {/* Inject Footer Code safely at the bottom of the body */}
        {footerCode && (
          <div 
            style={{ display: 'contents' }} 
            dangerouslySetInnerHTML={{ __html: footerCode }} 
          />
        )}
      </body>
    </html>
  );
}
