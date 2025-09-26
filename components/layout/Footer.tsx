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

          {/* Producto */}
          <nav
            aria-labelledby="footer-producto"
            className="space-y-3 text-[#D4D4D4]"
          >
            <h3 className="text-white font-semibold" id="footer-producto">
              Producto
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-white" href="#">
                  Cómo Funciona
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="#">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="#">
                  Empezar ahora
                </Link>
              </li>
            </ul>
          </nav>

          {/* Compañía */}
          <nav
            aria-labelledby="footer-compania"
            className="space-y-3 text-[#D4D4D4]"
          >
            <h3 className="text-white font-semibold" id="footer-compania">
              Compañía
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link className="hover:text-white" href="#">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/privacy">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/terms">
                  Términos y Condiciones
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
              Conecta
            </h3>
            <ul className="space-y-1 text-sm text-red">
              <li>
                <a
                  className="hover:text-white inline-flex items-center gap-2"
                  href="https://wa.me/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>👉</span> Empieza en WhatsApp
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white inline-flex items-center gap-2"
                  href="/"
                >
                  <span>📧</span> contacto@vocaria.lat
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Copy */}
        <div className="mt-10 text-center text-xs text-white">
          © {year} On Road Technology Solutions | Powered by On Road Technology
          Solutions
        </div>
      </div>
    </footer>
  );
}
