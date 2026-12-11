import { Desplegable } from "../../componentes/Desplegable.jsx";
import { Seccion } from "../../componentes/Seccion.jsx";
import { Banda } from "../../componentes/Banda.jsx";
import { Indice } from "../../componentes/Indice.jsx";
import { EnlaceCorreo } from "../../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "en",
  titulo: "Spain's accessibility law: an audit of your website or app",
  descripcion: "Since June 28, 2025, Spain's Law 11/2023 requires many companies that sell to consumers in Spain to have accessible websites and apps. Who it covers, what it asks for and how I help you comply.",
  rutaAlternativa: "/ley-accesibilidad-espana/",
};

export default function AccessibilityActSpain() {
  return (
    <>
      <h1>Spain's accessibility law: whether it applies to you and how to comply</h1>
      <p className="lede">Since June 28, 2025, many companies that sell to consumers in Spain have to offer websites and apps that anyone can use, including people who browse with a screen reader or with the keyboard only. Here I explain who the law covers, what it asks for and how I help you comply.</p>
      <Indice
        idioma="en"
        entradas={[
          ["who-it-covers", "Who it covers"],
          ["what-it-asks", "What the law asks of your website or app"],
          ["who-enforces", "Who enforces it and what happens if you don't comply"],
          ["how-i-help", "How I help you comply"],
          ["questions", "Frequently asked questions"],
        ]}
      />
      <Seccion numero="01" titulo="Who it covers" id="who-it-covers">
        <div className="prose">
          <p>The European rule is Directive (EU) 2019/882, known as the European Accessibility Act, or EAA. Spain applies it through <strong>Law 11/2023 of May 8</strong> (<span lang="es">Ley 11/2023</span>), and it has been <strong>enforceable since June 28, 2025</strong>.</p>
          <p>It covers you if you offer any of these services to consumers, even if your company is based outside Spain:</p>
          <ul>
            <li><strong>E-commerce:</strong> an online shop or app where customers buy or sign up for something.</li>
            <li><strong>Consumer banking.</strong></li>
            <li><strong>Passenger transport</strong> by air, bus, rail or sea: the website, the app, e-tickets and travel information.</li>
            <li><strong>Phone and internet services.</strong></li>
            <li><strong>Access to audiovisual content</strong>, such as platforms and program guides.</li>
            <li><strong>E-books</strong> and the software to read them.</li>
          </ul>
          <p>It also covers anyone who makes, imports or distributes products such as computers, phones, tablets, e-readers, ATMs and other self-service terminals. This page focuses on websites and apps.</p>
          <Desplegable resumen="Microenterprises, business-to-business sales and transition periods">
            <p><strong>Microenterprises.</strong> If your company has fewer than 10 employees, an annual turnover or balance sheet of no more than €2 million, and what you offer are services, the law doesn't bind you. If you make, import or distribute any of the products on the list, it does, even if you are a microenterprise.</p>
            <p><strong>Business-to-business sales.</strong> The law is about services for consumers. If you only sell to other businesses, in principle it doesn't reach you this way, unless a customer requires it of you by contract.</p>
            <p><strong>Transition periods.</strong> Some cases get more time. Products you were already lawfully using to provide your service before June 28, 2025 can stay in use until June 28, 2030, and service contracts signed before that date run until they end, for five years at most. If you think your case fits here, confirm it with a lawyer.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="What the law asks of your website or app" id="what-it-asks">
        <div className="prose">
          <p>The law asks that the service's information and operation can be perceived, operated and understood, and that they work with the assistive technologies people with disabilities use. For a website or an app, that means, for example:</p>
          <ul>
            <li>Being able to buy or sign up from start to finish with the keyboard only and with a screen reader.</li>
            <li>Images that carry information have alternative text that says the same.</li>
            <li>Forms say which detail is missing or wrong, and that message also reaches people who can't see the screen.</li>
            <li>Text has enough contrast and can be enlarged without breaking the page.</li>
            <li>Videos have captions.</li>
          </ul>
          <p><strong>The technical reference is the European standard EN 301 549</strong>, published in Spain as <span lang="es">UNE-EN 301549</span>. For websites and apps, that standard takes in WCAG, the W3C accessibility guidelines, at level AA. The version in use today, 3.2.1, follows WCAG 2.1. Version 4.1.1 was published in September 2026, prepared as the reference for this law, and moves to WCAG 2.2; it still has to be cited in the Official Journal of the European Union. That is why I audit against WCAG 2.2 level AA: it covers what the current version asks for and what the new one adds.</p>
          <p>Beyond the website or app, the law asks for two things that are often forgotten:</p>
          <ul>
            <li>Explaining how your service meets the accessibility requirements, in your terms and conditions or an equivalent document, in an accessible format and kept up to date.</li>
            <li>Making customer support and the information on how to use the service accessible too.</li>
          </ul>
          <p>If adapting the service would be a disproportionate burden for your company, the law allows an exception, but you have to justify it in writing and review it every five years. It is not an easy way out.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Who enforces it and what happens if you don't comply" id="who-enforces">
        <div className="prose">
          <p>Each autonomous community, and also Ceuta and Melilla, designates the authority that checks compliance. Since February 2026 there is also a national unit that coordinates those authorities and takes questions and complaints from the public, set up by Royal Decree 143/2026.</p>
          <p>Where the rules for each sector don't set something else, the penalties are those of Spain's general law on the rights of people with disabilities: up to €30,000 for minor infringements, up to €90,000 for serious ones and up to €1,000,000 for very serious ones.</p>
          <p>And there is something more immediate than a fine: someone who can't finish a purchase on your website finishes it on another one.</p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="How I help you comply" id="how-i-help">
        <div className="prose">
          <p>I have been doing accessibility audits since 2021, and I use a screen reader every day, for work and for everything else. This is how I work with a company that has to comply with this law:</p>
          <ol className="pasos">
            <li><strong>I test your website or app with automated and manual testing.</strong> Automated tools find part of the problems. I find the rest by hand, with the keyboard and with screen readers (NVDA, JAWS, TalkBack and VoiceOver), doing what your customers do: searching, signing up, buying or paying. In a site audit I review every page, not a sample.</li>
            <li><strong>I deliver a report your team can use.</strong> Each issue comes with the WCAG and EN 301 549 criterion it fails, where it appears, how to reproduce it, the proposed fix and its priority. It includes the full criteria table, which is the basis for the accessibility information the law asks for.</li>
            <li><strong>I support you while you fix things.</strong> I answer your team's questions and test the fixes again. If you'd rather not handle it in-house, developers from my network and I make the changes in the code.</li>
            <li><strong>I write the accessibility information</strong> for your terms and conditions or your accessibility statement, ready to publish.</li>
          </ol>
          <p>I work remotely, in Spanish. The quote is free, in euros, and comes in writing before we start; you can pay by European bank transfer or PayPal. If you want to know first where your website stands, the <a href="/en/services/#express-audit">express audit</a> tells you in 2 to 3 business days what is most serious and where to go next. All the options are in the <a href="/en/services/">full service details</a>.</p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Frequently asked questions" id="questions">
        <div className="prose">
          <Desplegable resumen="Is installing a plugin or an accessibility toolbar enough?">
            <p>No. A toolbar that changes colors or sizes doesn't fix the page's code: if a button has no name or a form can't be submitted with the keyboard, it stays that way. The law asks for the service to be accessible, and that is fixed in the site itself.</p>
          </Desplegable>
          <Desplegable resumen="Do you give me a certificate?">
            <p>I don't issue seals, and the law doesn't ask for one: it asks you to comply and to explain how you comply. I deliver the evaluation and the documents that back it up. I explain it in <a href="/en/web-accessibility-certificate/">which web accessibility certificates exist</a>.</p>
          </Desplegable>
          <Desplegable resumen="My company isn't in Spain. Does this affect me?">
            <p>If you sell to consumers in Spain, yes: what counts is where you sell, not where you are based. The same goes for the rest of the European Union, with each country's own law. I sum it up in <a href="/en/legal-requirements/">which accessibility law applies to you</a>.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Banda titulo="Does the law cover your website?">
        <p>Tell me what you sell and who to. I'll tell you whether the law covers you and where to start, free and with no commitment.</p>
        <p><a href="/en/contact-us/">Write to tuaccesible</a> or straight to <EnlaceCorreo />.</p>
      </Banda>
      <p><small>This page gives general guidance, not legal advice. For a specific case, I recommend consulting a lawyer.</small></p>
    </>
  );
}
