import { Desplegable } from "../../componentes/Desplegable.jsx";
import { Seccion } from "../../componentes/Seccion.jsx";
import { Banda } from "../../componentes/Banda.jsx";
import { Boton } from "../../componentes/Boton.jsx";
import { Indice } from "../../componentes/Indice.jsx";
import { EnlaceCorreo } from "../../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "en",
  titulo: "Web accessibility audits and training",
  descripcion: "Web accessibility audits against WCAG 2.2, EN 301 549 and the European Accessibility Act (EAA). I review the site page by page, not a sample. Express audit, site audit, full package and team training.",
  rutaAlternativa: "/servicios/",
};

export default function Services() {
  return (
    <>
      <h1>Web accessibility audits and training</h1>
      <p className="lede">Four ways to work with tuaccesible, depending on where your product stands today and the timeline you're working with.</p>
      <Indice
        idioma="en"
        entradas={[
          ["express-audit", "Express audit"],
          ["site-audit", "Site audit"],
          ["full-package", "Full package"],
          ["corporate-workshop", "Corporate workshop"],
          ["extras", "Extras"],
          ["how-we-audit", "How I audit web accessibility"],
          ["working-terms", "Working terms"],
        ]}
      />
      <p>I do the manual testing myself, with the screen reader I use every day, for work and for everything else. That's how I find the barriers automated tools miss: a form you can't submit, a menu that won't open from the keyboard, a button the screen reader announces with no name.</p>
      <p><strong>Quotes are free and come in writing.</strong> To put one together I need the site's address, how many different templates it has, which journeys to test (signing up or checking out, for example) and whether any parts sit behind a login. With that, within a week, I send you a fixed scope, price and timeline before any work starts.</p>
      <p>I don't publish rates because the price depends on those details. The quote doesn't include the list of issues either: if you want to see them before you decide, start with the Express audit, which also sharpens the quote for the full job.</p>
      <Seccion numero="01" titulo="Express audit" id="express-audit">
        <div className="prose">
          <p>A quick diagnosis to see where your site stands before you commit to a full project. I manually review the home page and the site's key links, and within 2 to 3 business days I tell you what's most serious and where to go next.</p>
          <p>It doesn't replace the page-by-page report. It's paid in full when you book it.</p>
          <Desplegable resumen="What the express audit includes">
            <ul>
              <li>A manual review of the home page and a selection of key links.</li>
              <li>What I found, ordered by how much it affects the people using the site.</li>
              <li>A concrete recommendation on where to go next.</li>
            </ul>
            <p><strong>What it doesn't include:</strong> the page-by-page report or the full criteria table. That's what the Site audit adds.</p>
          </Desplegable>
          <p><Boton href="/en/contact-us/" variante="secundario">Get a quote for an express audit</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Site audit" id="site-audit">
        <div className="prose">
          <p>I review every page of the site, one by one, against WCAG 2.2 Level AA. The industry norm is to audit a sample of 8 to 15 pages. I don't sample: a barrier on a page that wasn't in the sample is still there for the person who uses it.</p>
          <p>Every issue comes with what your team needs to fix it without having to come back to me with questions.</p>
          <Desplegable resumen="What the site audit includes">
            <ul>
              <li>Testing with the keyboard and a screen reader, plus the visual review.</li>
              <li>Each issue with the WCAG criterion it fails, its level, where it appears, the steps to reproduce it and an acceptance criterion for closing it.</li>
              <li>The proposed fix, not just the problem.</li>
              <li>Issues ordered by how much they stop someone from doing what they came to do, not by how many rules they break.</li>
              <li>If the same failure comes from a component repeated across the site, I report it once, with the list of screens where it shows up. Your team sees the real workload: one fix, not a hundred.</li>
              <li>The full criteria table, including what does pass. It's the basis for an accessibility statement and what you'll be asked for when a client or a lawyer wants evidence.</li>
              <li>Level AAA suggested wherever it's achievable.</li>
              <li>Two readings: before delivery, another person reviews the priorities.</li>
              <li>A wrap-up call to go through the findings with anyone from your team you'd like to bring in.</li>
            </ul>
            <p><strong>How it differs from the Express audit:</strong> the Express audit tells you whether you have a problem. This one tells you exactly which, where and with what priority.</p>
          </Desplegable>
          <Desplegable resumen="What an issue looks like in the report">
            <p>This example is made up, to show the format.</p>
            <ul>
              <li><strong>What happens:</strong> the button that closes the cart has no name. NVDA announces it only as “button”.</li>
              <li><strong>Criterion:</strong> WCAG 4.1.2 Name, Role, Value (Level A).</li>
              <li><strong>Where:</strong> the cart, on every page of the store.</li>
              <li><strong>Priority:</strong> high. A screen reader user can't tell which button takes them back to the store.</li>
              <li><strong>How to reproduce it:</strong> with NVDA and Chrome, open the cart and press Tab until you reach the first button.</li>
              <li><strong>Proposed fix:</strong> give the button an accessible name, for example with <code>aria-label="Close cart"</code>.</li>
              <li><strong>When it's closed:</strong> when NVDA announces “Close cart, button”.</li>
            </ul>
          </Desplegable>
          <p><Boton href="/en/contact-us/" variante="secundario">Get a quote for a site audit</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Full package" id="full-package">
        <div className="prose">
          <p>A web audit plus whatever it takes for the fixes to be implemented successfully. It's the only option with support after delivery.</p>
          <Desplegable resumen="What the full package includes">
            <ul>
              <li>Everything in the Site audit.</li>
              <li>Follow-up after delivery, for as long as your team needs it and asks for it.</li>
              <li>The accessibility statement already drafted.</li>
              <li>20% off the retest, which is the second review once the changes are in. It costs less because I start from the material from the first job, which I keep.</li>
              <li>A live audit session, from 30 minutes to an hour and a half, depending on what there is to show and discuss.</li>
            </ul>
            <p>You're guaranteed the full report whatever the outcome of that live session. I give you the recording as a file, with the captions separate, so you can watch it in the player you normally use and keep it wherever you want. It isn't published anywhere or hosted on any channel of mine.</p>
            <p><strong>How it differs from the Site audit:</strong> the audit ends when you receive the report. The Full package ends when the changes are done.</p>
            <p>If you'd rather not handle it in-house, I also assess and quote the remediation, and the developers in my network and I make the changes in the code, not just flag them.</p>
          </Desplegable>
          <p><Boton href="/en/contact-us/" variante="secundario">Ask about the full package</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="Corporate workshop" id="corporate-workshop">
        <div className="prose">
          <p>Web accessibility training for teams. A one-hour session, extendable as needed. Remote to any country, or in person in Argentina.</p>
          <p>This service is currently offered in Spanish.</p>
          <Desplegable resumen="What the corporate workshop includes">
            <ul>
              <li>A presentation built around your team's specific questions.</li>
              <li>A live demonstration navigating with a screen reader, as the centerpiece of the session.</li>
              <li>A mixed audience: design, development and content in the same room, building a shared vocabulary across roles.</li>
              <li>No cap on attendees. The priority is for as many people as possible to learn, not to charge per head.</li>
            </ul>
            <p>The demonstration works much better on your own site than on a generic example.</p>
            <p><strong>How it differs from the rest:</strong> the other three services evaluate a product. This one trains the people who build it, so the next one comes out right from the start.</p>
          </Desplegable>
          <p><Boton href="/en/contact-us/" variante="secundario">Ask about a workshop</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Extras" id="extras">
        <div className="prose">
          <p>The accessibility statement and the ACR can be ordered separately, based on an audit already done. If you're asked for a certificate, before you hire anyone it's worth reading up on <a href="/en/web-accessibility-certificate/">the web accessibility certificates that exist</a> and which one you need depending on where you sell.</p>
        </div>
      </Seccion>
      <Seccion numero="06" titulo="How I audit web accessibility" id="how-we-audit">
        <div className="prose">
          <p>I combine automated tools with manual review, using these screen readers: NVDA, JAWS and Narrator on Windows, TalkBack on Android, and VoiceOver on iPhone, iPad and Mac.</p>
          <p>iOS and macOS testing is scheduled on request: if your project needs it, tell me when you ask for a quote and we'll agree on dates.</p>
          <p>I work from WCAG 2.2 as the common baseline. From there I evaluate against the relevant framework: EN 301 549 and the European Accessibility Act, the EAA, in Europe; ADA and Section 508 in the United States; or the applicable national regulation in Latin America. To make sure which law you have to comply with, check <a href="/en/legal-requirements/">which accessibility law applies to you</a>. If you sell in Spain, I go into detail in <a href="/en/accessibility-act-spain/">Spain's accessibility law</a>.</p>
          <p>I don't stop at websites. I audit Android apps, PDF and EPUB documents, desktop software and browser extensions.</p>
          <p>Every report is tailored to whoever receives it. I deliver in the following formats:</p>
          <ul>
            <li>A full document, with criteria table, screenshots and examples.</li>
            <li>A spreadsheet with the technical detail.</li>
            <li>A plain-language version for departments outside the core development team.</li>
            <li>An ACR, the VPAT template filled in criterion by criterion, for selling in the United States. It can be delivered on its own or alongside a full report.</li>
          </ul>
        </div>
      </Seccion>
      <Seccion numero="07" titulo="Working terms" id="working-terms">
        <div className="prose">
          <p>I work with individual clients and with agencies, and prefer to deal directly. On the Site audit, the Full package and the workshop, 50% is paid when the contract is closed, in writing or after a video call, and the rest on delivery.</p>
          <p>The Express audit is paid in full when you hire it.</p>
          <p>I accept PayPal and European, Argentine or US bank transfer. I quote in euros for Europe and in dollars for the Americas, with special pricing for Argentina.</p>
          <p><strong>Contract.</strong> When we close the job I issue my own contract, which sets out in writing the scope, deliverables and timelines, beyond the quote.</p>
          <p>If the client asks for a non-disclosure agreement, I sign it.</p>
          <p><strong>Scope.</strong> I deliver the diagnosis, the prioritization and the recommendations. Implementation, and the product's compliance, stay with whoever develops it. The exception is the Full package, which includes post-audit support.</p>
        </div>
      </Seccion>
      <Banda>
        <p><a href="/en/contact-us/">Write to tuaccesible</a> or straight to <EnlaceCorreo />.</p>
      </Banda>
    </>
  );
}
