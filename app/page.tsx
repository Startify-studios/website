import Image from "next/image";
import SmoothAnchor from "@/components/SmoothAnchor";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BookingCalendar from "@/components/BookingCalendar";
const services = [
  {
    n: "01",
    tag: "Línea 01 — Producto",
    title: "Plataforma SaaS propia",
    body: "Productos propios con licencias de uso temporales y no exclusivas, bajo suscripción escalable.",
    cls: "stage-a",
  },
  {
    n: "02",
    tag: "Línea 02 — Studio",
    title: "Software Studio & MVPs",
    body: "Desarrollo web y móvil a la medida para validar tu MVP con rendimiento y calidad.",
    cls: "stage-b",
  },
  {
    n: "03",
    tag: "Línea 03 — Venture",
    title: "Venture Building & Acompañamiento",
    body: "Estrategia, branding, validación de mercado y acompañamiento hasta el lanzamiento.",
    cls: "stage-c",
  },
];

const steps = [
  { t: "T-03", phase: "FASE 01 — DIAGNÓSTICO", title: "Diagnóstico", body: "Entendemos tu idea, tu mercado y los objetivos del proyecto." },
  { t: "T-02", phase: "FASE 02 — VALIDACIÓN", title: "Validación", body: "Definimos el alcance del MVP y lo probamos con usuarios reales." },
  { t: "T-01", phase: "FASE 03 — CONSTRUCCIÓN", title: "Construcción", body: "Diseñamos y desarrollamos tu producto con procesos escalables." },
  { t: "T-00", phase: "FASE 04 — LANZAMIENTO", title: "Lanzamiento", body: "Salimos al mercado y medimos resultados desde el primer día." },
];

export default function Home() {
  return (
    <div className="page">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="section sec-hero" aria-labelledby="hero-title">
          <div className="diag diag-draw" aria-hidden="true" />
          <Image className="hero-mark" src="/brand/isotipo.png" alt="" aria-hidden="true" width={880} height={914} priority />
          <div className="wrap wrap-rel">
            <p className="mono mono-em hero-eyebrow">Dynamic Catalyst &amp; Growth</p>
            <h1 id="hero-title" className="h-display">
              De la idea
              <br />
              <span className="grad grad-rise">al despegue.</span>
            </h1>
            <div className="hero-row">
              <p className="lead lead-hero">
                Software a medida, plataforma SaaS propia y acompañamiento de venture building para lanzar tu producto digital.
              </p>
              <div className="cta-row">
                <SmoothAnchor className="btn-cta" href="#diagnostico">
                  Hablemos de tu proyecto
                </SmoothAnchor>
              </div>
            </div>
            <div className="legend">
              <SmoothAnchor className="mono" href="#servicios">01 · Plataforma SaaS propia</SmoothAnchor>
              <SmoothAnchor className="mono" href="#servicios">02 · Software Studio &amp; MVPs</SmoothAnchor>
              <SmoothAnchor className="mono" href="#servicios">03 · Venture Building &amp; Acompañamiento</SmoothAnchor>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="section sec-svc" aria-labelledby="servicios-title">
          <div className="diag" aria-hidden="true" />
          <div className="wrap wrap-rel">
            <p className="mono mono-em eyebrow-gap">01 — Servicios</p>
            <h2 id="servicios-title" className="h-section h-wide">
              Un ecosistema para llevar tu startup de la idea al lanzamiento.
            </h2>
            <p className="lead lead-svc">
              Tres líneas de negocio que se conectan entre sí: producto propio, desarrollo a la medida y acompañamiento estratégico.
            </p>

            {services.map((s) => (
              <article key={s.n} className={`stage ${s.cls}`}>
                <p className="stage-num" aria-hidden="true">{s.n}</p>
                <div>
                  <p className="mono stage-eyebrow">{s.tag}</p>
                  <h3 className="stage-title">{s.title}</h3>
                  <p className="stage-body">{s.body}</p>
                  <SmoothAnchor className="link-line" href="#diagnostico">Conocer más →</SmoothAnchor>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Nuestro rol */}
        <section className="section sec-rol" aria-labelledby="rol-title">
          <div className="wrap wrap-rel">
            <h2 id="rol-title" className="mono eyebrow-gap">Nuestro rol</h2>
            <p className="rol-text">
              Startify es el catalizador tecnológico que convierte tu idea en una <span>startup escalable.</span>
            </p>
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" className="section sec-proc" aria-labelledby="proceso-title">
          <div className="wrap wrap-rel">
            <p className="mono mono-em eyebrow-gap">02 — Proceso</p>
            <h2 id="proceso-title" className="h-section h-proc">De la validación al lanzamiento, paso a paso.</h2>
            <p className="lead lead-proc">
              Una secuencia de lanzamiento en cuatro fases, de la primera conversación al primer día en el mercado.
            </p>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.t} className={`step step-${i + 1}`}>
                  <p className="mono countdown">{s.t}</p>
                  <p className="mono mono-em">{s.phase}</p>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-body">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA final */}
        <section id="diagnostico" className="section sec-cta on-lime" aria-labelledby="cta-title">
          <div className="wrap wrap-rel">
            <div className="cta-split">
            <div className="cta-main">
            <p className="mono eyebrow-gap">Siguiente paso</p>
            <h2 id="cta-title" className="h-display cta-title">¿Listo para acelerar tu startup?</h2>
            <p className="lead cta-lead">
              Cuéntanos tu idea. En el diagnóstico definimos juntos el camino más corto al lanzamiento.
            </p>
            <div className="cta-row">
              <SmoothAnchor className="link-line link-dark" href="#servicios">Revisar servicios</SmoothAnchor>
            </div>
            </div>
            <div className="cta-side">
              <BookingCalendar />
            </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
