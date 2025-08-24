import { title } from "@/components/primitives";
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('common');
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title({ color: "violet" })}>{t('welcome')}</span>
      </div>
    </section>
  );
}
