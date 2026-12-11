import { GraduationCap, ListChecks, Wrench, Zap } from "lucide-react";
import { Banda } from "../../componentes/Banda.jsx";
import { Boton } from "../../componentes/Boton.jsx";
import { Credencial, Credenciales } from "../../componentes/Credenciales.jsx";
import { Seccion } from "../../componentes/Seccion.jsx";
import { Tarjeta, Tarjetas } from "../../componentes/Tarjetas.jsx";

export const pagina = {
  idioma: "en",
  titulo: "Digital accessibility consulting",
  descripcion: "Digital accessibility consulting. WCAG 2.2, EN 301 549, EAA and ADA audits, team training and support through remediation. Manual review with a screen reader.",
  rutaAlternativa: "/",
};

export default function Home() {
  return (
    <>
      <div className="portada">
        <h1 className="portada__titulo">Accessibility audits with tailored automated and manual testing</h1>
        <p className="lede">I review websites, apps and documents against WCAG 2.2 and EN 301 549, train teams and support the fixes, so accessibility is part of the process from the start. I work with companies in the United States, Spain and Latin America.</p>
        <div className="portada__accion">
          <div className="portada__botones">
            <Boton href="/en/contact-us/">Ask for a quote</Boton>
            <Boton href="/en/services/" variante="secundario">See services</Boton>
          </div>
          <p>Quoting costs nothing: tell me what you need audited and what timeline you're working with, and I'll tell you where it makes sense to start.</p>
        </div>
        <div className="portada__autora">
          <img className="portrait portrait--portada" src="/img/maria-pia.jpg" width="600" height="600" alt="Photo of María Pía Peña Foissac" />
          <p className="portada__nota">I'm María Pía Peña Foissac. I run tuaccesible and do the audits with a screen reader, which I've used every day for more than thirteen years. When a project needs it, I bring in people from my network of testers, developers and accessibility professionals.</p>
        </div>
        <Credenciales>
          <Credencial valor="Since 2021">Professional audits of websites, apps, documents and software</Credencial>
          <Credencial valor="IAAP">A11Y Development Knowledge Badge, 2026</Credencial>
          <Credencial valor="WCAG 2.2 AA">Specialization by <span lang="es">Instituto de Accesibilidad</span> and DALAT, certified by UNTREF, an Argentine national university</Credencial>
          <Credencial valor="UTN and WeAAAre">Training in digital accessibility and ARIA</Credencial>
        </Credenciales>
      </div>
      <Seccion numero="01" titulo="Four ways to start">
        <Tarjetas>
          <Tarjeta titulo="Express audit" href="/en/services/#express-audit" icono={Zap}>
            A prioritized diagnosis when you need to know quickly where your site stands.
          </Tarjeta>
          <Tarjeta titulo="Site audit" href="/en/services/#site-audit" icono={ListChecks}>
            A full review against WCAG 2.2 and EN 301 549, page by page.
          </Tarjeta>
          <Tarjeta titulo="Full package" href="/en/services/#full-package" icono={Wrench}>
            A full audit plus support until the fixes are implemented.
          </Tarjeta>
          <Tarjeta titulo="Corporate workshop" href="/en/services/#corporate-workshop" icono={GraduationCap}>
            So your team stops repeating the same mistakes on every new project, saving you time, budget and resources.
          </Tarjeta>
        </Tarjetas>
      </Seccion>
      <Seccion numero="02" titulo="Why tuaccesible">
        <div className="prose">
          <p>Accessibility holds up through real review: keyboard navigation, screen readers and the technical judgment to prioritize what most affects the people who use your site every day.</p>
          <p>No report is delivered on a single reading: before you receive it, another person reviews the findings and their priority. It's slower, and I prefer it that way. I tell the whole story in <a href="/en/who-we-are/">how I work</a>.</p>
          <p>Is someone offering you an accessibility seal or certificate? Before you pay for it, look at <a href="/en/web-accessibility-certificate/">which certificates actually exist</a> and which one the law asks of you, because not every one applies to you.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Where to begin">
        <div className="prose">
          <ol className="pasos">
            <li>You write to me with the product you need reviewed and the timeline you're working with.</li>
            <li>I tell you what you need, what I can offer and what it costs. The initial consultation is free and doesn't commit you to anything.</li>
            <li>I audit with automated tools, manual review with keyboard and screen reader, and tests designed for your product. You get a detailed report that orders issues by how much they affect people, not by how many rules fail. The <a href="/en/services/">full service details</a> explain what each one includes.</li>
          </ol>
          <p>If you're not sure whether any regulation applies to you, start with <a href="/en/legal-requirements/">which accessibility law applies to you</a>.</p>
        </div>
      </Seccion>
      <Banda titulo="Ready to start?">
        <p><a href="/en/contact-us/">Write to tuaccesible</a> or see the <a href="/en/services/">full service details</a>.</p>
      </Banda>
    </>
  );
}
