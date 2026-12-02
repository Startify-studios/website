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
    <LegalPage title="Política de tratamiento de información" updated="[FECHA DE ÚLTIMA ACTUALIZACIÓN]">
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <p>
          [RAZÓN SOCIAL], NIT [NIT], con domicilio en [DIRECCIÓN EN COLOMBIA], Medellín, Colombia, es la
          responsable del tratamiento de tus datos personales. Contacto: soporte@startify.com.co.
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
          <li>Datos de contacto que nos compartes (nombre, correo, teléfono, empresa).</li>
          <li>Información sobre tu proyecto o idea cuando solicitas un diagnóstico.</li>
          <li>Datos de navegación y uso del sitio, según las cookies que autorices.</li>
        </ul>
        <p>[AJUSTAR SEGÚN LOS DATOS QUE EFECTIVAMENTE RECOLECTE EL SITIO]</p>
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
          Escríbenos a soporte@startify.com.co indicando tu nombre, un medio de contacto y tu solicitud. Las
          consultas se atienden en un máximo de diez (10) días hábiles y los reclamos en un máximo de
          quince (15) días hábiles, contados desde su recibo, según lo previsto en la Ley 1581 de 2012.
        </p>
      </section>

      <section>
        <h2>8. Cookies</h2>
        <p>
          Usamos cookies esenciales para el funcionamiento del sitio. Las cookies analíticas y de
          publicidad solo se activan si las aceptas, y puedes rechazarlas o configurarlas en cualquier
          momento. [DEFINIR HERRAMIENTAS UTILIZADAS: ANALÍTICA, PÍXELES, ETC.]
        </p>
      </section>

      <section>
        <h2>9. Transmisión y transferencia de datos</h2>
        <p>
          Podemos compartir datos con proveedores que nos prestan servicios (alojamiento, pagos,
          comunicaciones), quienes los tratan siguiendo nuestras instrucciones y con medidas de
          seguridad adecuadas. Si se realizan transferencias a otros países, se hará cumpliendo la
          normatividad colombiana. [DETALLAR PROVEEDORES]
        </p>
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
