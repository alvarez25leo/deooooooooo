import { title } from "@/components/primitives";
import { useTranslations } from 'next-intl';
import HeroSection from "@/features/home/components/HeroSection";
import BenefitsSection from "@/features/home/components/BenefitsSection";
import InstructionsSection from "@/features/home/components/InstructionsSection";
import MoreBenefitsSection from "@/features/home/components/MoreBenefitsSection";

export default function Home() {
  const t = useTranslations('common');
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <InstructionsSection />
      <MoreBenefitsSection />
      {/* <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl text-center justify-center">
          <span className={title({ color: "violet" })}>{t('welcome')}</span>
        </div>
      </section> */}
    </>
  );
}
