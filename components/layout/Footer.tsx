// components/layout/Footer.tsx
import Link from "next/link";
import VocariaLogo from "@/common/svgs/logo/VocariaLogo";

type Props = {
  className?: string;
};

const year = new Date().getFullYear();

export default function Footer({ className }: Props) {
  return (
    <footer
      className={[
        "w-full bg-transparent text-white/80",
        className || "",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-5 md:gap-10 md:grid-cols-4">
          {/* Marca */}
          <div className="flex items-start justify-start w-50">
            <Link href="/" className=" w-auto">
              <VocariaLogo fill="white" />
            </Link>
          </div>

          {/* Producto */}
          <nav aria-labelledby="footer-producto" className="space-y-3 text-[#D4D4D4]">
            <h3 id="footer-producto" className="text-white font-semibold">
              Producto
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/como-funciona" className="hover:text-white">
                  Cómo Funciona
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/onboarding" className="hover:text-white">
                  Empezar ahora
                </Link>
              </li>
            </ul>
          </nav>

          {/* Compañía */}
          <nav aria-labelledby="footer-compania" className="space-y-3 text-[#D4D4D4]">
            <h3 id="footer-compania" className="text-white font-semibold">
              Compañía
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/sobre-nosotros" className="hover:text-white">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-white">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </nav>

          {/* Conecta */}
          <nav aria-labelledby="footer-conecta" className="space-y-3 text-[#D4D4D4]">
            <h3 id="footer-conecta" className="text-white font-semibold">
              Conecta
            </h3>
            <ul className="space-y-1 text-sm text-red">
              <li>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-2"
                >
                  <span>👉</span> Empieza en WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="hover:text-white inline-flex items-center gap-2"
                >
                  <span>📧</span> contacto@vocaria.lat
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Copy */}
        <div className="mt-10 text-center text-xs text-white">
          © {year} On Road Technology Solutions | Powered by On Road Technology Solutions
        </div>
      </div>
    </footer>
  );
}
