import HeroBackground from "@/components/background/HeroBackground";
import FooterBackground from "@/components/background/FooterBackground";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RegisterSection from "@/features/auth/components/RegisterSection";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col min-h-screen">
      <HeroBackground />
      <Header />
      <main className="container mx-auto max-w-7xl pt-10 px-6 flex-grow">
        {children}
      </main>
      <footer className="w-full flex flex-col items-center justify-center relative">
        <FooterBackground />
        <div className="container mx-auto max-w-7xl pt-10 px-6 flex-grow relative">
          <RegisterSection />
          <Footer />
        </div>
      </footer>
    </div>
  );
}
