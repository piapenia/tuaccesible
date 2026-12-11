import { Desplegable } from "../../componentes/Desplegable.jsx";
import { Seccion } from "../../componentes/Seccion.jsx";
import { Banda } from "../../componentes/Banda.jsx";
import { Indice } from "../../componentes/Indice.jsx";
import { EnlaceCorreo } from "../../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "en",
  titulo: "Spain's accessibility law: an audit of your website or app",
  descripcion: "Since June 28, 2025, Spain's Law 11/2023 requires many companies that sell to consumers in Spain to have an accessible website and app. Whether it applies to you and how I help you comply.",
  rutaAlternativa: "/ley-accesibilidad-espana/",
};

export default function AccessibilityActSpain() {
  return (
    <>
      <h1>Spain's accessibility law</h1>
      <p className="lede">Since June 28, 2025, many companies that sell to consumers in Spain must have an accessible website and app. Here I explain whether the law applies to you and how I help you comply.</p>
      <Indice
        idioma="en"
        entradas={[
          ["who-it-covers", "Who it covers"],
          ["what-it-asks", "What it asks for"],
          ["who-enforces", "Who enforces it"],
          ["how-i-help", "How I help"],
          ["questions", "Frequently asked questions"],
        ]}
      />
      <Seccion numero="01" titulo="Who it covers" id="who-it-covers">
        <div className="prose">
          <p><strong>Law 11/2023</strong> (<span lang="es">Ley 11/2023</span>) applies the European Accessibility Act, Directive (EU) 2019/882, in Spain. It covers you if you offer any of these services to consumers, even if your company is outside Spain:</p>
          <ul>
            <li>An online shop or app to buy or sign up for something.</li>
            <li>Consumer banking.</li>
            <li>Passenger transport: the website, the app, tickets and travel information.</li>
            <li>Phone and internet services.</li>
            <li>Audiovisual content platforms.</li>
            <li>E-books.</li>
          </ul>
          <p>It also covers anyone who makes, imports or distributes products such as computers, phones, tablets or ATMs.</p>
          <Desplegable resumen="Exceptions and deadlines">
            <ul>
              <li>Microenterprises that provide services are exempt. These are companies with fewer than 10 employees and up to €2 million in annual turnover or balance sheet.</li>
              <li>If you only sell to other businesses, in principle the law doesn't reach you, unless a customer requires it by contract.</li>
              <li>Products you were already using to provide your service before June 28, 2025 can stay in use until June 28, 2030. Contracts signed before that date run until they end, for five years at most.</li>
              <li>If adapting the service is a disproportionate burden, the law allows an exception. You have to justify it in writing and review it every five years.</li>
            </ul>
          </Desplegable>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="What it asks for" id="what-it-asks">
        <div className="prose">
          <p>That anyone can use your website or app, including with a screen reader or with the keyboard only. For example:</p>
          <ul>
            <li>Buying or signing up from start to finish with the keyboard.</li>
            <li>Images with alternative text.</li>
            <li>Forms that say which detail is missing, also to screen readers.</li>
            <li>Text with good contrast that can be enlarged.</li>
            <li>Videos with captions.</li>
          </ul>
          <p>The technical reference is the European standard EN 301 549, which for websites and apps takes in WCAG at level AA. I audit against WCAG 2.2, the version used by the new edition of the standard, published in September 2026.</p>
          <p>The law also asks you to explain in your terms and conditions how your service complies, and to make customer support accessible.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Who enforces it" id="who-enforces">
        <div className="prose">
          <p>Each autonomous community, and also Ceuta and Melilla, designates an authority that checks compliance. Since February 2026 a national unit coordinates them.</p>
          <p>If the rules for your sector don't set other penalties, fines go up to €30,000 for minor cases, €90,000 for serious ones and €1,000,000 for very serious ones.</p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="How I help" id="how-i-help">
        <div className="prose">
          <p>I have been auditing accessibility since 2021, and I use a screen reader every day.</p>
          <ol className="pasos">
            <li>I test your website or app with automated tools and by hand, with the keyboard and screen readers, on what your customers do: searching, signing up and buying.</li>
            <li>I deliver a report with each issue, the criterion it fails, where it is and how to fix it.</li>
            <li>I support your team while they fix things, and I test the fixes again.</li>
            <li>I write the accessibility information for your terms and conditions.</li>
          </ol>
          <p>I work remotely, in Spanish and English. In English I prefer to communicate in writing.</p>
          <p>The quote is free, and I send it in writing, in euros. If you want a quick diagnosis first, there is the <a href="/en/services/#express-audit">express audit</a>. Everything is in the <a href="/en/services/">full service details</a>.</p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Frequently asked questions" id="questions">
        <div className="prose">
          <Desplegable resumen="Does a plugin or an accessibility toolbar help?">
            <p>No. A toolbar doesn't change the page's code. If a button has no name, the screen reader still announces it without one. That is fixed in the site itself.</p>
          </Desplegable>
          <Desplegable resumen="Do you give me a certificate?">
            <p>I don't issue seals, and the law doesn't ask for one. I deliver the evaluation and the accessibility information the law does ask for. I explain it in <a href="/en/web-accessibility-certificate/">which web accessibility certificates exist</a>.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Banda titulo="Does the law apply to you?">
        <p>Tell me what you sell and I'll tell you whether the law covers you. The consultation is free.</p>
        <p><a href="/en/contact-us/">Write to tuaccesible</a> or straight to <EnlaceCorreo />.</p>
      </Banda>
      <p><small>This page gives general guidance, not legal advice. For a specific case, consult a lawyer.</small></p>
    </>
  );
}
