import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de tratamiento de información",
  description:
    "Cómo Startify recolecta, usa y protege tus datos personales, y cómo puedes ejercer tus derechos como titular.",
  alternates: {
    canonical: "/politica-de-privacidad",
  },
};

export default function PoliticaPage() {
  return (
    <LegalPage title="Política de tratamiento de información" updated="1 de diciembre de 2026">
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <p>
          Juan David Parra Cantor, identificado con cédula de ciudadanía No. 1014737716, con domicilio en
          Medellín, Antioquia, Colombia, actuando bajo el nombre comercial “Startify”, es el responsable
          del tratamiento de tus datos personales. Contacto: soporte@startify.com.co · WhatsApp +57 320
          709 6148.
        </p>
      </section>

      <section>
        <h2>2. Marco normativo</h2>
        <p>
          Esta política se rige por la Ley 1581 de 2012, el Decreto 1074 de 2015 y demás normas que las
          modifiquen o complementen, así como por la Ley 2300 de 2023 en materia de comunicaciones
          comerciales.
        </p>
      </section>

      <section>
        <h2>3. Datos que recolectamos</h2>
        <ul>
          <li>Nombre y correo electrónico que compartes al agendar un diagnóstico o al contactarnos.</li>
          <li>Información opcional sobre tu proyecto o idea cuando solicitas una sesión de diagnóstico.</li>
          <li>Datos técnicos mínimos de conexión necesarios para la operación y seguridad del sitio.</li>
        </ul>
      </section>

      <section>
        <h2>4. Finalidades del tratamiento</h2>
        <ul>
          <li>Responder tus solicitudes y agendar diagnósticos.</li>
          <li>Prestar y administrar los servicios contratados.</li>
          <li>Gestionar facturación, pagos y atención posventa.</li>
          <li>Mejorar el sitio y la experiencia de usuario.</li>
          <li>
            Enviarte información comercial, solo si lo autorizas de forma expresa y por separado.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Autorización y comunicaciones comerciales</h2>
        <p>
          Tratamos tus datos con tu autorización previa, expresa e informada. Las casillas de aceptación
          nunca se presentan premarcadas. La autorización para recibir información comercial por correo,
          WhatsApp o llamada es independiente y opcional, y se limita a los horarios permitidos por la Ley
          2300 de 2023. Puedes revocarla en cualquier momento.
        </p>
      </section>

      <section>
        <h2>6. Tus derechos como titular</h2>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
          <li>Revocar la autorización y solicitar la supresión de tus datos, cuando proceda.</li>
          <li>Acceder de forma gratuita a tus datos personales.</li>
          <li>
            Presentar quejas ante la Superintendencia de Industria y Comercio (
            <a href="https://www.sic.gov.co">www.sic.gov.co</a>).
          </li>
        </ul>
      </section>

      <section>
        <h2>7. Cómo ejercer tus derechos</h2>
        <p>
          Escríbenos a soporte@startify.com.co o por WhatsApp al +57 320 709 6148 indicando tu nombre, un
          medio de contacto y tu solicitud. Las consultas se atienden en un máximo de diez (10) días
          hábiles y los reclamos en un máximo de quince (15) días hábiles, contados desde su recibo, según
          lo previsto en la Ley 1581 de 2012.
        </p>
      </section>

      <section>
        <h2>8. Cookies y almacenamiento local</h2>
        <p>
          Actualmente este sitio no utiliza cookies de analítica ni de publicidad de terceros. Únicamente
          empleamos almacenamiento técnico local del navegador (<em>localStorage</em>) para recordar en tu
          dispositivo la confirmación de una cita recién agendada. Si en el futuro incorporamos
          herramientas de analítica o publicidad, solicitaremos tu autorización previa y expresa antes de
          activarlas, conforme a la Ley 1581 de 2012.
        </p>
      </section>

      <section>
        <h2>9. Transmisión y transferencia de datos</h2>
        <p>
          Para la operación del sitio y el agendamiento de diagnósticos utilizamos proveedores
          tecnológicos ubicados en el exterior que tratan datos únicamente para prestar el servicio
          solicitado y bajo medidas de seguridad adecuadas conforme a la normatividad colombiana:
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> (Estados Unidos): alojamiento e infraestructura del sitio web.
          </li>
          <li>
            <strong>Google LLC</strong> (Estados Unidos): servicios de Google Calendar y Google Meet para
            consultar disponibilidad, enviar invitaciones y realizar videollamadas de diagnóstico.
          </li>
        </ul>
      </section>

      <section>
        <h2>10. Seguridad de la información</h2>
        <p>
          Aplicamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra
          pérdida, acceso no autorizado o uso indebido.
        </p>
      </section>

      <section>
        <h2>11. Vigencia y cambios</h2>
        <p>
          Conservamos tus datos durante el tiempo necesario para cumplir las finalidades descritas y las
          obligaciones legales. Si actualizamos esta política, publicaremos la nueva versión en esta
          página con su fecha de última actualización.
        </p>
      </section>
    </LegalPage>
  );
}
