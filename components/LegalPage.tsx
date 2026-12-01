import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Props = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <div className="page">
      <SiteHeader />
      <main className="legal">
        <div className="wrap">
          <article className="legal-doc">
            <p className="mono mono-em">Información legal</p>
            <h1 className="legal-title">{title}</h1>
            <p className="legal-updated">Última actualización: {updated}</p>
            {children}
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
