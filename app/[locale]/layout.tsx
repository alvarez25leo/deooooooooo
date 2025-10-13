import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

import { Providers } from "./providers";

import { siteConfig, seoConfig } from "@/config/site";
import { fontCairo } from "@/config/fonts";
import Analytics from "@/infrastructure/analytics/Analytics";
import Hotjar from "@/infrastructure/analytics/Hotjar";

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  
  if (!siteConfig.locales.includes(locale)) {
    notFound();
  }

  const config = seoConfig[locale as keyof typeof seoConfig];
  const baseUrl = siteConfig.url;

  return {
    title: {
      default: config.title,
      template: `%s | Vocaria`,
    },
    description: config.description,
    keywords: siteConfig.keywords,
    authors: [{ name: "Vocaria Team" }],
    creator: siteConfig.creator,
    
    // Open Graph
    openGraph: {
      type: "website",
      locale: locale,
      url: `${baseUrl}/${locale}/`,
      title: config.ogTitle,
      description: config.ogDescription,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: config.ogTitle,
        },
      ],
      siteName: "Vocaria",
    },
    
    // Twitter
    twitter: {
      card: "summary_large_image",
      title: config.twitterTitle,
      description: config.twitterDescription,
      images: [siteConfig.ogImage],
      creator: siteConfig.creator,
    },
    
    // Canonical y alternates
    alternates: {
      canonical: `${baseUrl}/${locale}/`,
      languages: {
        es: `${baseUrl}/es/`,
        en: `${baseUrl}/en/`,
        "x-default": baseUrl,
      },
    },
    
    // Robots
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    
    // Icons
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon-16x16.png",
      apple: "/apple-touch-icon.png",
    },
    
    // Manifest para PWA (opcional)
    manifest: "/manifest.json",
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  
  if (!siteConfig.locales.includes(locale)) {
    notFound();
  }
  
  const messages = await getMessages();
  const config = seoConfig[locale as keyof typeof seoConfig];

  return (
    <html suppressHydrationWarning lang={locale}>
      <head>
        <Analytics />
        <Hotjar />
        
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Vocaria",
              description: config.description,
              url: `${siteConfig.url}/${locale}/`,
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
              inLanguage: locale,
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
              },
              creator: {
                "@type": "Organization",
                name: "Vocaria Team",
                url: siteConfig.url,
              },
              featureList: [
                "Microaprendizaje diario",
                "Mensajes por WhatsApp",
                "Contenido personalizado",
                "Inglés y español",
              ],
            }),
          }}
        />
        
        {/* Preconnect para optimización */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body
        className={clsx(
          "min-h-screen font-cairo antialiased relative",
          fontCairo.variable,
        )}
      >
        <Providers
          themeProps={{ attribute: "class", defaultTheme: "light" }}
          locale={locale}
          messages={messages}
        >
          {children}
        </Providers>
      </body>
    </html>
  );
}