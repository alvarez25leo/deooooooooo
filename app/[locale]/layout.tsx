import '@/styles/globals.css';
import { Metadata, Viewport } from "next";
import HeroBackground  from "@/components/background/HeroBackground";
import FooterBackground from "@/components/background/FooterBackground";
import RegisterSection from '@/features/auth/components/RegisterSection'; 
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import clsx from "clsx";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontCairo } from "@/config/fonts";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/vocaria.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        className={clsx(
          "min-h-screen font-sans antialiased relative",
          fontCairo.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
          <div className="relative flex flex-col min-h-screen">
            <HeroBackground />
            <Header />
            <main className="container mx-auto max-w-6xl mx-auto max-w-7xl pt-10 px-6 flex-grow">
              {children}
            </main>
            <footer className="w-full flex flex-col items-center justify-center relative">
              <FooterBackground />
              <div className="container mx-auto max-w-6xl mx-auto max-w-7xl pt-10 px-6 flex-grow relative">
                <RegisterSection />
                <Footer />
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
