import { useTranslations } from "next-intl";

import HomeLayout from "../homeLayout";

export default function TermsAndConditionsPage() {
  const t = useTranslations("common");

  return (
    <HomeLayout>
      <div className="mx-auto max-w-6xl mt-10 m-40 text-dark">
        <h1 className="text-4xl font-bold mb-10 text-center">
          Términos y Condiciones de Uso – Vocaria
        </h1>
        <p className="mb-6 text-lg">
          Bienvenido a Vocaria. Al acceder y utilizar nuestro sitio web{" "}
          <a className="text-primary underline" href="https://www.vocaria.pe/">
            https://www.vocaria.pe/
          </a>{" "}
          y nuestros servicios, aceptas cumplir con los presentes Términos y
          Condiciones. Te recomendamos leerlos atentamente antes de usar la
          plataforma.
        </p>
        <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-xl mb-2">
              1. Aceptación de los términos
            </h2>
            <p>
              El acceso y uso de los servicios de Vocaria implica la aceptación
              plena de estos Términos y Condiciones. Si no estás de acuerdo, te
              recomendamos no utilizar nuestros servicios.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              2. Uso de la plataforma
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>
                Utilizar el sitio de manera lícita y conforme a las leyes
                vigentes.
              </li>
              <li>
                No realizar actividades que puedan dañar, sobrecargar o afectar
                el funcionamiento de la plataforma.
              </li>
              <li>
                No intentar acceder a áreas restringidas, sistemas o bases de
                datos sin autorización.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              3. Registro y cuentas
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>
                El usuario debe proporcionar información veraz, completa y
                actualizada.
              </li>
              <li>
                El usuario es responsable de mantener la confidencialidad de sus
                credenciales de acceso.
              </li>
              <li>
                Vocaria no se responsabiliza por el uso indebido de cuentas por
                terceros.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              4. Propiedad intelectual
            </h2>
            <p>
              Todos los contenidos del sitio (textos, imágenes, logotipos,
              marcas, software, diseño y demás elementos) son propiedad de
              Vocaria o de terceros con licencia. Queda prohibida su
              reproducción, distribución o modificación sin autorización previa.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              5. Servicios ofrecidos
            </h2>
            <p>
              Vocaria podrá actualizar, modificar o interrumpir temporal o
              permanentemente los servicios sin previo aviso. Haremos los
              esfuerzos razonables para garantizar la continuidad, pero no
              podemos asegurar disponibilidad ininterrumpida.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              6. Responsabilidad del usuario
            </h2>
            <p>
              El usuario es el único responsable del uso que haga de la
              plataforma y de la información que comparta a través de ella.
              Vocaria no se responsabiliza por daños derivados de un mal uso o
              incumplimiento de estos Términos.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              7. Limitación de responsabilidad
            </h2>
            <ul className="list-disc pl-8 mb-2">
              <li>
                Fallos técnicos, interrupciones o errores de funcionamiento del
                sitio.
              </li>
              <li>
                Daños indirectos, incidentales o consecuenciales derivados del
                uso o imposibilidad de uso de los servicios.
              </li>
              <li>Contenido generado por terceros o usuarios.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">8. Enlaces externos</h2>
            <p>
              El sitio puede contener enlaces a páginas de terceros. Vocaria no
              controla ni asume responsabilidad por el contenido, políticas o
              prácticas de dichos sitios externos.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              9. Modificaciones a los términos
            </h2>
            <p>
              Vocaria podrá actualizar estos Términos y Condiciones en cualquier
              momento. La versión vigente será publicada en esta página con su
              fecha de actualización.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-xl mb-2">
              10. Legislación aplicable y jurisdicción
            </h2>
            <p>
              Estos Términos y Condiciones se rigen por las leyes de la
              República del Perú. Cualquier controversia será resuelta por los
              tribunales competentes de Lima, Perú.
            </p>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}
