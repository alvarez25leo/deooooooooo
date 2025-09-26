import { useTranslations } from "next-intl";

import HomeLayout from "../homeLayout";

export default function PrivacyPolicyPage() {
  const t = useTranslations("common");

  return (
    <HomeLayout>
      <div className="mx-auto max-w-6xl mt-10 m-40 text-dark">
        <h1 className="text-4xl font-bold mb-10 text-center">
          Política de Privacidad – Vocaria
        </h1>
        <p className="mb-6 text-lg">
          En Vocaria valoramos y respetamos tu privacidad. Esta Política de
          Privacidad explica cómo recopilamos, utilizamos, almacenamos y
          protegemos tu información personal cuando interactúas con nuestro
          sitio web{" "}
          <a className="text-primary underline" href="https://www.vocaria.pe/">
            https://www.vocaria.pe/
          </a>{" "}
          y nuestros servicios.
        </p>
        <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-xl mb-2">
              1. Información que recopilamos
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>
                Datos de contacto: nombre, correo electrónico, número de
                teléfono.
              </li>
              <li>
                Datos de uso: dirección IP, navegador, dispositivo, páginas
                visitadas, fecha y hora de acceso.
              </li>
              <li>
                Datos proporcionados voluntariamente: mensajes enviados a través
                de formularios, encuestas o chats.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              2. Finalidad del tratamiento
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>Brindar y mejorar nuestros servicios.</li>
              <li>Responder consultas y solicitudes.</li>
              <li>
                Enviar comunicaciones relacionadas con actualizaciones,
                promociones o novedades (si lo autorizas).
              </li>
              <li>Cumplir con obligaciones legales y de seguridad.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              3. Base legal del tratamiento
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>Tu consentimiento expreso.</li>
              <li>El cumplimiento de obligaciones contractuales o legales.</li>
              <li>
                El interés legítimo de mejorar la experiencia del usuario y la
                seguridad de la plataforma.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              4. Compartición de la información
            </h2>
            <p>
              No vendemos ni alquilamos tus datos personales. Solo podremos
              compartirlos con:
            </p>
            <ul className="list-disc pl-8 mb-2">
              <li>
                Proveedores de servicios tecnológicos (hosting, correo,
                analítica).
              </li>
              <li>Autoridades, cuando lo requiera la ley.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              5. Seguridad de la información
            </h2>
            <p>
              Adoptamos medidas técnicas y organizativas para proteger tus datos
              contra pérdida, uso indebido, acceso no autorizado, divulgación o
              alteración.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              6. Conservación de datos
            </h2>
            <p>
              Conservaremos tus datos solo por el tiempo necesario para cumplir
              las finalidades descritas en esta política o lo que exija la ley
              aplicable.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              7. Derechos del usuario
            </h2>
            <p>Puedes ejercer los siguientes derechos en cualquier momento:</p>
            <ul className="list-disc pl-8 mb-2">
              <li>Acceso a tus datos.</li>
              <li>Rectificación de datos incorrectos.</li>
              <li>Eliminación de datos (derecho al olvido).</li>
              <li>Oposición o limitación al tratamiento.</li>
              <li>Portabilidad de tus datos.</li>
            </ul>
            <p>
              Para ejercerlos, escríbenos a:{" "}
              <span className="font-semibold">
                [correo de contacto de Vocaria]
              </span>
              .
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              8. Cookies y tecnologías similares
            </h2>
            <p>
              Usamos cookies para mejorar la navegación, analizar el tráfico y
              personalizar la experiencia. Puedes configurar tu navegador para
              rechazarlas o eliminarlas.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              9. Cambios a esta política
            </h2>
            <p>
              Podemos actualizar esta Política de Privacidad periódicamente.
              Publicaremos la versión más reciente en esta página, indicando la
              fecha de última modificación.
            </p>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}
