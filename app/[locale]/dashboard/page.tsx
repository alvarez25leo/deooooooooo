import { title } from "@/components/primitives";
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('common');
  return (
    <>
      <section>
        <div className="inline-block max-w-xl text-center justify-center w-full mt-30 mb-500">
          <span className={title({ color: "violet" })}>Bienvenido a vocaria</span>
        </div>
      </section>
    </>
  );
}
