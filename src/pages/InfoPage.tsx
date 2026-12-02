import { Link } from "react-router-dom";
import LegalPageShell from "@/components/LegalPageShell";
import { infoPages } from "@/lib/info-pages";

/** Original-content page (services, FAQ, guides). Text lives in src/lib/info-pages.ts. */
const InfoPage = ({ path }: { path: string }) => {
  const page = infoPages[path];
  return (
    <LegalPageShell kicker={path.startsWith("/guides") ? "Car care guides" : "Toli Motors"} title={page.heading}>
      <p>{page.intro}</p>
      {page.links && <ul>{page.links.map(l => <li key={l.to}><Link to={l.to + "/"}>{l.label}</Link>: {l.note}</li>)}</ul>}
      {page.sections.map(s => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((t, i) => <p key={i}>{t}</p>)}
        </section>
      ))}
      <p>
        Have a question about your own car? <Link to="/enquire-now/">Request a service</Link>, or see our <Link to="/services/">workshop services</Link>, <Link to="/faq/">FAQ</Link> and <Link to="/guides/">car care guides</Link>.
      </p>
    </LegalPageShell>
  );
};

export default InfoPage;
