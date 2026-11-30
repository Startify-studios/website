import Image from "next/image";
import Link from "next/link";
import SmoothAnchor from "@/components/SmoothAnchor";

export default function SiteFooter() {
  return (
    <footer id="contacto" className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Image className="foot-logo" src="/brand/isotipo.png" alt="Isotipo Startify" width={880} height={914} />
            <p className="foot-about">
              Startify es el catalizador tecnológico que convierte tu idea en una startup escalable.
            </p>
            <p className="foot-contact">
              Medellín, Colombia
              <br />
              <a className="foot-mail" href="mailto:soporte@startify.com.co">soporte@startify.com.co</a>
            </p>
          </div>
          <div className="foot-nav-col">
            <p className="mono mono-em foot-heading">Navegación</p>
            <nav className="foot-nav" aria-label="Pie de página">
              <SmoothAnchor href="#servicios">Servicios</SmoothAnchor>
              <SmoothAnchor href="#proceso">Proceso</SmoothAnchor>
              <SmoothAnchor href="#contacto">Contacto</SmoothAnchor>
            </nav>
          </div>
          <div className="foot-legal">
            <p className="mono mono-em foot-heading">Información legal</p>
            <div className="foot-legal-text">
              <p>
                <Link className="foot-link" href="/terminos-y-condiciones">Términos y condiciones</Link>
              </p>
              <p>
                <Link className="foot-link" href="/politica-de-privacidad">Política de tratamiento de información</Link>
              </p>
              <p>
                <a className="foot-link" href="https://www.sic.gov.co">
                  Superintendencia de Industria y Comercio (www.sic.gov.co)
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="foot-copy">
          <p>© Startify. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
