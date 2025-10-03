// components/layout/Footer.tsx
import Link from "next/link";
import { useTranslations } from 'next-intl';

import VocariaLogo from "@/common/svgs/logo/VocariaLogo";

type Props = {
  className?: string;
};

const year = new Date().getFullYear();

export default function Footer({ className }: Props) {
  const t = useTranslations('footer');

  return (
    <footer
      className={["w-full bg-transparent text-white/80", className || ""].join(
        " ",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-5 md:gap-10 md:grid-cols-4">
          {/* Marca */}
          <div className="flex items-start justify-start w-50">
            <Link className=" w-auto" href="/">
              <VocariaLogo fill="white" />
            </Link>
          </div>

          {/* Product */}
          <nav
            aria-labelledby="footer-product"
            className="space-y-3 text-[#D4D4D4]"
          >
            <h3 className="text-white font-semibold" id="footer-product">
              {t('sections.product.title')}
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-white" href="#">
                  {t('sections.product.howItWorks')}
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="#">
                  {t('sections.product.faq')}
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="#">
                  {t('sections.product.startNow')}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Compañía */}
          <nav
            aria-labelledby="footer-company"
            className="space-y-3 text-[#D4D4D4]"
          >
            <h3 className="text-white font-semibold" id="footer-company">
              {t('sections.company.title')}
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-white" href="#">
                  {t('sections.company.aboutUs')}
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/privacy">
                  {t('sections.company.privacy')}
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/terms">
                  {t('sections.company.terms')}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Conecta */}
          <nav
            aria-labelledby="footer-conecta"
            className="space-y-3 text-[#D4D4D4]"
          >
            <h3 className="text-white font-semibold" id="footer-conecta">
              {t('sections.conecta.title')}
            </h3>
            <ul className="space-y-1 text-sm text-red">
              <li>
                <a
                  className="hover:text-white inline-flex items-center gap-2"
                  href="https://wa.me/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>👉</span> {t('sections.conecta.whatsapp')}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white inline-flex items-center gap-2"
                  href="/"
                >
                  <span>📧</span> {t('sections.conecta.email')}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Copy */}
        <div className="mt-10 text-center text-xs text-white">
          {t('copyright', { year })}
        </div>
      </div>
    </footer>
  );
}
