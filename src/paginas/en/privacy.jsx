import { Indice } from "../../componentes/Indice.jsx";
import { EnlaceCorreo } from "../../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "en",
  titulo: "Privacy policy",
  descripcion: "What tuaccesible.com collects, what for, who else sees it and how to ask me to delete it.",
  rutaAlternativa: "/privacidad/",
};

export default function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="lede">Last updated: November 24, 2026.</p>
      <Indice
        idioma="en"
        entradas={[
          ["who-handles-your-data", "Who handles your data"],
          ["what-we-collect", "What I collect and what for"],
          ["lawful-basis", "Why I'm allowed to"],
          ["who-else-sees-it", "Who else sees it"],
          ["how-long-we-keep-it", "How long I keep it"],
          ["how-we-count-visits", "How I count visits"],
          ["what-we-dont-do", "What I don't do"],
          ["in-your-browser", "What is stored in your browser"],
          ["your-rights", "Your rights"],
          ["changes", "Changes to this policy"],
        ]}
      />
      <div className="prose">
        <h2 id="who-handles-your-data">Who handles your data</h2>
        <p>The data controller is María Pía Peña Foissac, who runs this site under the name tuaccesible. For anything to do with your data, email <EnlaceCorreo />.</p>
        <p>tuaccesible works from Argentina, which is covered by a European Commission adequacy decision. In practice, that means a client in the European Union can send me personal data without signing standard contractual clauses or putting any other transfer mechanism in place.</p>
        <h2 id="what-we-collect">What I collect and what for</h2>
        <p>Only what you type in yourself. This site has no user accounts, no shopping cart, no members-only area, and no forms beyond the two below.</p>
        <h3>Contact form</h3>
        <p>I collect your name, your email, the service you're interested in and your message. I use them to reply to you and, if we end up working together, to prepare your quote.</p>
        <h3>Review form</h3>
        <p>I collect the name or initials you want published, the service you hired, two ratings, an optional comment and your explicit permission. I use them to publish the review, always after checking it: nothing goes live automatically.</p>
        <h2 id="lawful-basis">Why I'm allowed to</h2>
        <p>When you ask for a quote, my lawful basis is that I'm taking steps at your request before entering into a contract. If your message doesn't lead to any work, I rely on my legitimate interest in replying to people who write to me.</p>
        <p>Reviews are handled on the basis of your consent, which you give explicitly in the form and can withdraw at any time, without giving a reason.</p>
        <h2 id="who-else-sees-it">Who else sees it</h2>
        <p>Both forms are processed by Web3Forms, a provider acting as my data processor, whose servers are in the United States. That means an international transfer of data outside the European Economic Area. Web3Forms delivers the message to my inbox; it doesn't post it on a public dashboard.</p>
        <p>The inbox where I receive messages is hosted by Arsys (Arsys Internet S.L.U., Spain), which also acts as a processor.</p>
        <p>The site is hosted on GitHub Pages. GitHub logs the IP address of anyone visiting any site hosted there, for security reasons. That log belongs to GitHub, not to me: I can't see it and I never use it.</p>
        <p>Beyond those three, nobody. There is no advertising, no embedded social media, and no other third-party piece loading on these pages.</p>
        <h2 id="how-long-we-keep-it">How long I keep it</h2>
        <p>Inquiries are kept for as long as the conversation lasts and up to twelve months afterwards, in case you pick the thread back up. Published reviews are kept for as long as they stay published; if you withdraw your permission, they come down.</p>
        <h2 id="how-we-count-visits">How I count visits</h2>
        <p>I use GoatCounter, a cookieless analytics tool. It stores no IP address, no full browser identifier and no tracking id: what it keeps are daily aggregate figures, such as how many visits each page had, which country they came from and which site brought them. To avoid counting you twice on the same day it holds a temporary fingerprint in memory for at most eight hours, and never writes it to disk.</p>
        <p>The file that does the counting is served from this domain, not from anyone else's server. The only thing that leaves is the visit notification, which reaches GoatCounter's servers in Finland and Germany, inside the European Union: there is no international transfer.</p>
        <h2 id="what-we-dont-do">What I don't do</h2>
        <p>I use no Google Analytics and no tool that builds advertising profiles. I use no cookies, first-party or third-party. I don't sell or pass on your data for advertising. I don't profile anyone or make automated decisions about anyone.</p>
        <h2 id="in-your-browser">What is stored in your browser</h2>
        <p>If you pick a language, the site saves that preference in your own browser's local storage, under the key <code>tuaccesible-lang-choice</code>. Its only effect is that the site won't suggest a language change you already turned down.</p>
        <p>If you change anything in the <a href="/en/preferences/">display preferences</a>, the site saves what you chose (theme, contrast, text size and grayscale) under the key <code>tuaccesible-visualizacion</code>, so it applies on every page. The button on that page that goes back to your system settings deletes it.</p>
        <p>Neither one is a cookie, neither travels to any server, and neither identifies anyone. You can clear them from your browser settings and the site carries on working the same.</p>
        <h2 id="your-rights">Your rights</h2>
        <p>You can exercise any of these at any time:</p>
        <ul>
          <li>See what I hold about you (access).</li>
          <li>Have it corrected (rectification).</li>
          <li>Have it deleted (erasure).</li>
          <li>Have me pause what I'm doing with it (restriction of processing).</li>
          <li>Object to me handling it at all (objection).</li>
          <li>Get a copy in a format you can take elsewhere (data portability).</li>
          <li>Withdraw any consent you've given, without giving a reason.</li>
        </ul>
        <p>Email <EnlaceCorreo /> and I'll answer within one month at the latest.</p>
        <p>If you think I'm mishandling your data, you can lodge a complaint with your country's data protection authority. In Spain that's the <span lang="es">Agencia Española de Protección de Datos</span>; elsewhere in the EU, your national supervisory authority.</p>
        <h2 id="changes">Changes to this policy</h2>
        <p>If anything changes, the date above changes too. If the change affects what I do with your data rather than just the wording, I say so on this page.</p>
      </div>
    </>
  );
}
