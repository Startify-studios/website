import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones de uso del sitio y de licenciamiento de los servicios de Startify.",
  alternates: {
    canonical: "/terminos-y-condiciones",
  },
};

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y condiciones" updated="1 de diciembre de 2026">
      <section>
        <h2>1. Identificación del titular</h2>
        <p>
          Este sitio y los servicios asociados son operados por Juan David Parra Cantor, identificado con
          cédula de ciudadanía No. 1014737716, con domicilio en Medellín, Antioquia, Colombia, actuando
          bajo el nombre comercial “Startify”. Puedes contactarnos en soporte@startify.com.co o por
          WhatsApp al +57 320 709 6148.
        </p>
      </section>

      <section>
        <h2>2. Aceptación de los términos</h2>
        <p>
          Al acceder al sitio, solicitar un diagnóstico o contratar cualquiera de nuestros servicios,
          aceptas estos términos y condiciones y la{" "}
          <a href="/politica-de-privacidad">Política de Tratamiento de Información</a>. Si no estás de
          acuerdo, te pedimos no usar el sitio ni los servicios.
        </p>
      </section>

      <section>
        <h2>3. Servicios</h2>
        <p>Startify integra tres líneas de servicio:</p>
        <ul>
          <li>
            <strong>Plataforma SaaS propia:</strong> software propietario ofrecido bajo modelo de
            suscripción.
          </li>
          <li>
            <strong>Software Studio y MVPs:</strong> diseño y desarrollo web y móvil a la medida, según
            el alcance acordado con cada cliente.
          </li>
          <li>
            <strong>Venture Building y acompañamiento:</strong> estrategia, branding, validación y
            lanzamiento de startups.
          </li>
        </ul>
        <p>
          El alcance, los entregables, los tiempos y el valor de los servicios a la medida se definen en
          la propuesta o contrato específico firmado con cada cliente.
        </p>
      </section>

      <section>
        <h2>4. Licencia de uso del SaaS</h2>
        <p>
          Los suscriptores de nuestra plataforma SaaS reciben una licencia de uso temporal, revocable y no
          exclusiva, limitada al plazo de la suscripción. Esta licencia no implica cesión ni transferencia
          del código fuente, de la propiedad intelectual ni de ningún derecho sobre el software, que
          permanecen en cabeza de Startify.
        </p>
      </section>

      <section>
        <h2>5. Propiedad intelectual</h2>
        <p>
          La marca Startify, sus logotipos, el contenido del sitio y el software propietario son de
          Startify o de sus licenciantes. La titularidad de los desarrollos a la medida se regula en el
          contrato específico de cada proyecto. No puedes copiar, modificar, distribuir ni explotar
          comercialmente estos elementos sin autorización previa y por escrito.
        </p>
      </section>

      <section>
        <h2>6. Precios, impuestos y pagos</h2>
        <p>
          Los precios se expresan en pesos colombianos (COP) e indican de forma clara los impuestos
          aplicables cuando corresponda. Antes de confirmar cualquier pago en línea se mostrará un resumen
          del plan o servicio, los impuestos y el valor total.
        </p>
      </section>

      <section>
        <h2>7. Derecho de retracto y reembolsos</h2>
        <p>
          Cuando aplique, puedes ejercer el derecho de retracto dentro de los cinco (5) días hábiles
          siguientes a la contratación. Si procede, el reembolso se realizará en un plazo máximo de quince
          (15) días calendario, conforme a la Ley 2439 de 2024.
        </p>
        <p>
          En los servicios SaaS cuya ejecución comienza de inmediato con tu acuerdo previo y expreso,
          aplica la excepción prevista en el artículo 47 de la Ley 1480 de 2011, lo cual se te informará
          antes de activar el servicio.
        </p>
      </section>

      <section>
        <h2>8. Disponibilidad y responsabilidad</h2>
        <p>
          Procuramos mantener el sitio y los servicios disponibles, pero no garantizamos que operen sin
          interrupciones ni respondemos por fallas atribuibles a terceros (proveedores de internet,
          alojamiento o servicios de calendario y videollamada). Salvo dolo o culpa grave, el uso de este
          sitio informativo y su agendador se presta tal como se ofrece; los acuerdos de nivel de servicio
          (SLA) y los límites de responsabilidad aplicables a cada proyecto o suscripción SaaS se definen
          por escrito en el contrato correspondiente.
        </p>
      </section>

      <section>
        <h2>9. Protección de datos personales</h2>
        <p>
          El tratamiento de tus datos personales se rige por nuestra{" "}
          <a href="/politica-de-privacidad">Política de Tratamiento de Información</a>, en cumplimiento de
          la Ley 1581 de 2012 y sus decretos reglamentarios.
        </p>
      </section>

      <section>
        <h2>10. Atención y supervisión</h2>
        <p>
          Puedes presentar peticiones, quejas, reclamos y solicitudes a través de soporte@startify.com.co
          o por WhatsApp al +57 320 709 6148. Las entidades de vigilancia y control, como la
          Superintendencia de Industria y Comercio, están disponibles en{" "}
          <a href="https://www.sic.gov.co">www.sic.gov.co</a>.
        </p>
      </section>

      <section>
        <h2>11. Ley aplicable y jurisdicción</h2>
        <p>
          Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia será
          resuelta ante las autoridades competentes de Colombia.
        </p>
      </section>

      <section>
        <h2>12. Cambios en estos términos</h2>
        <p>
          Podemos actualizar estos términos para reflejar cambios en nuestros servicios o en la
          normatividad. La versión vigente será la publicada en esta página, con su fecha de última
          actualización.
        </p>
      </section>
    </LegalPage>
  );
}
