import { useTranslations } from "next-intl";

import HomeLayout from "./homeLayout";

import HeroSection from "@/features/home/components/HeroSection";
import BenefitsSection from "@/features/home/components/BenefitsSection";
import InstructionsSection from "@/features/home/components/InstructionsSection";
import MoreBenefitsSection from "@/features/home/components/MoreBenefitsSection";
import FaqSection from "@/features/home/components/FaqSection";
export default function HomePage() {
  const t = useTranslations("common");

  return (
    <HomeLayout>
      <HeroSection />
      <BenefitsSection />
      <InstructionsSection />
      <MoreBenefitsSection />
      <FaqSection />
    </HomeLayout>
  );
}
