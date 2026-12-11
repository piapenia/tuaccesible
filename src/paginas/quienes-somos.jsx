import { Seccion } from "../componentes/Seccion.jsx";
import { Banda } from "../componentes/Banda.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Cómo trabajo",
  descripcion: "Cómo audito en tuaccesible: con lector de pantalla y herramientas automáticas, contra WCAG 2.2 y EN 301 549, y ningún informe sale sin una segunda revisión.",
  rutaAlternativa: "/en/who-we-are/",
};

export default function SobreTuaccesible() {
  return (
    <>
      <h1>Cómo trabajo</h1>
      <p className="lede">Dirijo tuaccesible, una consultora de accesibilidad digital. Audito productos web y móviles contra WCAG 2.2 y EN 301 549, formo equipos internos y acompaño la implementación de las correcciones. Cuando un proyecto lo necesita, sumo a mi red de testers, desarrolladores y profesionales de la accesibilidad.</p>
      <Seccion numero="01" titulo="Por qué una revisión automática no alcanza">
        <div className="prose">
          <p>Una herramienta automática analiza un sitio web en segundos y devuelve un informe superficial, señalando problemas como el contraste insuficiente o la imagen carente de texto alternativo.</p>
          <p>Con la revisión manual es posible detectar más problemas como el foco que desaparece al abrir un menú, un formulario que marca un error en rojo sin anunciarlo o un menú desplegable que se abre y no se cierra con el teclado.</p>
          <p>Yo hago las dos pruebas para entregar un informe completo y pormenorizado.</p>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Ningún informe se entrega con una sola lectura">
        <div className="prose">
          <p>Cada auditoría y taller pasan por una serie de revisiones antes de ser entregados.</p>
          <p>Si me consultas y vuelves más adelante, no empiezo de cero.</p>
          <p>Guardo el informe y el material de cada trabajo, así que si me escribes meses o años después, ya conozco tu producto.</p>
          <p>Trabajo con contrato, no solo con presupuesto: el alcance y los entregables quedan por escrito antes de empezar, y firmo el acuerdo de confidencialidad que tu empresa necesite.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Quién audita">
        <div className="prose">
          <p>Con qué herramientas trabajo, desde qué experiencia y con qué certificaciones: lo cuento en <a href="/nuestros-auditores/">quién soy</a>.</p>
        </div>
      </Seccion>
      <Banda>
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o ver el <a href="/servicios/">detalle de servicios</a>.</p>
      </Banda>
    </>
  );
}
