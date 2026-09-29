import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

interface DefaultSeoProps {
  title: string;
  description: string;
  slug: string;
}

export async function getSeoMetadata({ title, description, slug }: DefaultSeoProps): Promise<Metadata> {
  const baseUrl = 'https://link2whatsapp.com';
  
  try {
    if (!process.env.DATABASE_URL) throw new Error('No DATABASE_URL');
    const override = await prisma.pageSEO.findUnique({
      where: { slug }
    });

    const finalTitle = override?.metaTitle || title;
    const finalDescription = override?.metaDescription || description;
    const finalCanonical = override?.canonicalUrl || `${baseUrl}${slug}`;
    const noindex = override?.noindex || false;
    
    const ogTitle = override?.ogTitle || finalTitle;
    const ogDescription = override?.ogDescription || finalDescription;

    return {
      title: finalTitle,
      description: finalDescription,
      alternates: {
        canonical: finalCanonical,
      },
      robots: {
        index: !noindex,
        follow: !noindex,
      },
      openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: finalCanonical,
        siteName: 'Link2WhatsApp',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: ogTitle,
        description: ogDescription,
      }
    };
  } catch (error) {
    // Fallback if DB is unavailable during build/runtime
    return {
      title,
      description,
      alternates: { canonical: `${baseUrl}${slug}` },
      openGraph: {
        title,
        description,
        url: `${baseUrl}${slug}`,
        siteName: 'Link2WhatsApp',
        type: 'website',
      }
    };
  }
}

// Function to fetch content overrides (H1, Intro, FAQ, Schema)
export async function getPageContent(
  slug: string, 
  defaults: { 
    h1: string; 
    intro: string; 
    directAnswer?: string;
    faq?: { question: string; answer: string; }[];
  }
) {
  try {
    if (!process.env.DATABASE_URL) throw new Error('No DATABASE_URL');
    const override = await prisma.pageSEO.findUnique({
      where: { slug }
    });
    
    let parsedFaq = defaults.faq || null;
    if (override?.faq) {
      try { parsedFaq = JSON.parse(override.faq); } catch(e) {}
    }

    let parsedSchema = null;
    if (override?.schemaSettings) {
      try { parsedSchema = JSON.parse(override.schemaSettings); } catch(e) {}
    }

    return {
      h1: override?.h1 || defaults.h1,
      pageTitle: override?.pageTitle || defaults.h1,
      introContent: override?.introContent || defaults.intro,
      directAnswer: defaults.directAnswer, // Currently code-driven, could add to DB later if needed
      faq: parsedFaq,
      schema: parsedSchema
    };
  } catch (error) {
    return {
      h1: defaults.h1,
      pageTitle: defaults.h1,
      introContent: defaults.intro,
      directAnswer: defaults.directAnswer,
      faq: defaults.faq || null,
      schema: null
    };
  }
}
