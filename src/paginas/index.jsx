import { GraduationCap, ListChecks, Wrench, Zap } from "lucide-react";
import { Banda } from "../componentes/Banda.jsx";
import { Boton } from "../componentes/Boton.jsx";
import { Credencial, Credenciales } from "../componentes/Credenciales.jsx";
import { Seccion } from "../componentes/Seccion.jsx";
import { Tarjeta, Tarjetas } from "../componentes/Tarjetas.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Consultoría en accesibilidad digital",
  descripcion: "Consultoría en accesibilidad digital. Auditorías WCAG 2.2, EN 301 549 y EAA, formación para equipos y acompañamiento de las correcciones. Revisión manual con lector de pantalla.",
  rutaAlternativa: "/en/",
};

export default function Inicio() {
  return (
    <>
      <div className="portada">
        <h1 className="portada__titulo">Auditorías de accesibilidad con pruebas automáticas y manuales a medida</h1>
        <p className="lede">Reviso sitios, aplicaciones y documentos contra WCAG 2.2 y EN 301 549, formo equipos y acompaño las correcciones, para que la accesibilidad sea parte del proceso desde el principio. Trabajo con empresas de España, América Latina y Estados Unidos.</p>
        <div className="portada__accion">
          <div className="portada__botones">
            <Boton href="/contactanos/">Pedir presupuesto</Boton>
            <Boton href="/servicios/" variante="secundario">Ver servicios</Boton>
          </div>
          <p>Presupuestar no cuesta nada: cuéntame qué necesitas auditar y con qué plazo cuentas, y te digo por dónde conviene empezar.</p>
        </div>
        <div className="portada__autora">
          <img className="portrait portrait--portada" src="/img/maria-pia.jpg" width="600" height="600" alt="Foto de María Pía Peña Foissac" />
          <p className="portada__nota">Soy María Pía Peña Foissac. Dirijo tuaccesible y hago las auditorías con lector de pantalla, que uso todos los días desde hace más de trece años. Cuando un proyecto lo necesita, sumo a mi red de testers, desarrolladores y profesionales de la accesibilidad.</p>
        </div>
        <Credenciales>
          <Credencial valor="Desde 2021">Auditorías profesionales de sitios web, aplicaciones, documentos y software</Credencial>
          <Credencial valor="IAAP"><span lang="en">A11Y Development Knowledge Badge</span>, 2026</Credencial>
          <Credencial valor="WCAG 2.2 AA">Especialización del Instituto de Accesibilidad y DALAT, certificada por la UNTREF</Credencial>
          <Credencial valor="UTN y WeAAAre">Formación en accesibilidad digital y en ARIA</Credencial>
        </Credenciales>
      </div>
      <Seccion numero="01" titulo="Cuatro formas de empezar">
        <Tarjetas>
          <Tarjeta titulo="Auditoría exprés" href="/servicios/#auditoria-expres" icono={Zap}>
            Un diagnóstico priorizado cuando necesitas saber con rapidez dónde está tu sitio.
          </Tarjeta>
          <Tarjeta titulo="Auditoría de sitio" href="/servicios/#auditoria-de-sitio" icono={ListChecks}>
            Revisión completa contra WCAG 2.2 y EN 301 549, página por página.
          </Tarjeta>
          <Tarjeta titulo="Servicio integral" href="/servicios/#servicio-integral" icono={Wrench}>
            Auditoría completa más acompañamiento hasta que las correcciones estén implementadas.
          </Tarjeta>
          <Tarjeta titulo="Taller corporativo" href="/servicios/#taller-corporativo" icono={GraduationCap}>
            Para que tu equipo deje de repetir los mismos errores en cada proyecto nuevo, ahorrándote tiempo, presupuesto y recursos.
          </Tarjeta>
        </Tarjetas>
      </Seccion>
      <Seccion numero="02" titulo="Por qué tuaccesible">
        <div className="prose">
          <p>La accesibilidad se sostiene con revisión real: navegación por teclado, lectores de pantalla y criterio técnico para priorizar lo que más impacta a las personas que usan tu sitio todos los días.</p>
          <p>Ningún informe se entrega con una sola lectura: antes de que lo recibas, otra persona revisa los hallazgos y su prioridad. Es más lento, y lo prefiero así. Lo cuento entero en <a href="/quienes-somos/">cómo trabajo</a>.</p>
          <p>¿Te están ofreciendo un sello o un certificado de accesibilidad? Antes de contratarlo, mira <a href="/certificado-accesibilidad-web/">qué certificados existen de verdad</a> y cuál te pide la ley, porque no cualquiera te aplica.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Por dónde comenzar">
        <div className="prose">
          <ol className="pasos">
            <li>Me escribes y me cuentas qué producto necesitas revisar y con qué plazo cuentas.</li>
            <li>Te digo qué necesitas, qué te puedo ofrecer y cuánto cuesta. La consulta inicial no tiene costo y no te compromete a nada.</li>
            <li>Audito con herramientas automáticas, revisión manual con teclado y lector de pantalla, y pruebas pensadas para tu producto. Te entrego un informe detallado que ordena los problemas por cuánto afectan a las personas, no por cuántas reglas se incumplen. El <a href="/servicios/">detalle de cada servicio</a> explica qué incluye.</li>
          </ol>
          <p>Si no estás seguro de si hay alguna norma que te obligue, empieza por <a href="/normativa-legal/">qué ley de accesibilidad te obliga</a>.</p>
        </div>
      </Seccion>
      <Banda titulo="¿Empezamos?">
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o ver el <a href="/servicios/">detalle de servicios</a>.</p>
      </Banda>
    </>
  );
}
