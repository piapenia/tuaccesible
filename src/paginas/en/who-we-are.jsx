import { Seccion } from "../../componentes/Seccion.jsx";
import { Banda } from "../../componentes/Banda.jsx";

export const pagina = {
  idioma: "en",
  titulo: "How I work",
  descripcion: "How I audit at tuaccesible: with a screen reader and automated tools, against WCAG 2.2 and EN 301 549, and no report goes out without a second review.",
  rutaAlternativa: "/quienes-somos/",
};

export default function WhoWeAre() {
  return (
    <>
      <h1>How I work</h1>
      <p className="lede">I run tuaccesible, a digital accessibility consultancy. I audit web and mobile products against WCAG 2.2 and EN 301 549, train in-house teams and provide support while fixes are implemented. When a project needs it, I bring in people from my network of testers, developers and accessibility professionals.</p>
      <Seccion numero="01" titulo="Why an automated review isn't enough">
        <div className="prose">
          <p>An automated tool analyzes a website in seconds and returns a surface-level report, flagging problems such as insufficient contrast or an image with no alternative text.</p>
          <p>Manual review can catch more problems, such as focus that disappears when a menu opens, a form that marks an error in red without announcing it, or a dropdown menu that opens and can't be closed with the keyboard.</p>
          <p>I run both kinds of testing to deliver a complete, detailed report.</p>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="No report is delivered on a single reading">
        <div className="prose">
          <p>Every audit and workshop goes through a series of reviews before delivery.</p>
          <p>If you consult me and come back later, I don't start from scratch.</p>
          <p>I keep the report and material from every job, so if you write to me months or years later, I already know your product.</p>
          <p>I work under a contract, not just a quote: scope and deliverables are set down in writing before I start, and I sign whatever non-disclosure agreement your company needs.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Who audits">
        <div className="prose">
          <p>The tools I work with, the experience behind them and my certifications are all in <a href="/en/our-auditors/">about me</a>.</p>
        </div>
      </Seccion>
      <Banda>
        <p><a href="/en/contact-us/">Write to tuaccesible</a> or see the <a href="/en/services/">full service details</a>.</p>
      </Banda>
    </>
  );
}
