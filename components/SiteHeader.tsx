import Image from "next/image";
import Link from "next/link";
import SmoothAnchor from "@/components/SmoothAnchor";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap hdr">
        <Link className="brand-link" href="/" aria-label="Startify inicio">
          <Image className="brand-mark" src="/brand/isotipo.png" alt="Isotipo Startify" width={880} height={914} priority />
          <Image className="brand-word" src="/brand/wordmark.png" alt="Startify" width={582} height={151} priority />
        </Link>
        <nav className="nav-links" aria-label="Principal">
          <SmoothAnchor href="#servicios">Servicios</SmoothAnchor>
          <SmoothAnchor href="#proceso">Proceso</SmoothAnchor>
          <SmoothAnchor href="#contacto">Contacto</SmoothAnchor>
        </nav>
      </div>
    </header>
  );
}
