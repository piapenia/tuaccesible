import { Desplegable } from "../componentes/Desplegable.jsx";
import { Seccion } from "../componentes/Seccion.jsx";
import { Banda } from "../componentes/Banda.jsx";
import { Indice } from "../componentes/Indice.jsx";
import { EnlaceCorreo } from "../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Ley de accesibilidad en España: auditoría de tu web o tu app",
  descripcion: "Desde el 28 de junio de 2025, la Ley 11/2023 obliga a muchas empresas que venden a consumidores en España a tener una web y una app accesibles. Si te obliga y cómo te ayudo a cumplirla.",
  rutaAlternativa: "/en/accessibility-act-spain/",
};

export default function LeyAccesibilidadEspana() {
  return (
    <>
      <h1>Ley de accesibilidad en España</h1>
      <p className="lede">Desde el 28 de junio de 2025, muchas empresas que venden a consumidores en España deben tener una web y una app accesibles. Aquí explico si la ley te obliga y cómo te ayudo a cumplirla.</p>
      <Indice
        idioma="es"
        entradas={[
          ["a-quien-obliga", "A quién obliga"],
          ["que-pide", "Qué pide"],
          ["quien-vigila", "Quién vigila"],
          ["como-te-ayudo", "Cómo te ayudo"],
          ["preguntas", "Preguntas frecuentes"],
        ]}
      />
      <Seccion numero="01" titulo="A quién obliga" id="a-quien-obliga">
        <div className="prose">
          <p>La <strong>Ley 11/2023</strong> aplica en España la Ley Europea de Accesibilidad, la Directiva (UE) 2019/882. Te obliga si ofreces a consumidores alguno de estos servicios, aunque tu empresa esté fuera de España:</p>
          <ul>
            <li>Tienda online o app para comprar o contratar.</li>
            <li>Banca para particulares.</li>
            <li>Transporte de viajeros: la web, la app, los billetes y la información del viaje.</li>
            <li>Telefonía e internet.</li>
            <li>Plataformas de contenido audiovisual.</li>
            <li>Libros electrónicos.</li>
          </ul>
          <p>También obliga a quien fabrica, importa o distribuye productos como ordenadores, móviles, tabletas o cajeros.</p>
          <Desplegable resumen="Excepciones y plazos">
            <ul>
              <li>Las microempresas que prestan servicios están exentas. Son las que tienen menos de 10 personas empleadas y hasta 2 millones de euros de facturación o de balance al año.</li>
              <li>Si solo vendes a otras empresas, en principio la ley no te alcanza, salvo que un cliente lo exija por contrato.</li>
              <li>Los productos que ya usabas para prestar tu servicio antes del 28 de junio de 2025 pueden seguir en uso hasta el 28 de junio de 2030. Los contratos firmados antes de esa fecha siguen hasta que terminan, con un máximo de cinco años.</li>
              <li>Si adaptar el servicio supone una carga desproporcionada, la ley admite una excepción. Hay que justificarla por escrito y revisarla cada cinco años.</li>
            </ul>
          </Desplegable>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Qué pide" id="que-pide">
        <div className="prose">
          <p>Que cualquier persona pueda usar tu web o tu app, también con lector de pantalla o solo con el teclado. Por ejemplo:</p>
          <ul>
            <li>Comprar o contratar de principio a fin con el teclado.</li>
            <li>Imágenes con texto alternativo.</li>
            <li>Formularios que avisan qué dato falta, también al lector de pantalla.</li>
            <li>Texto con buen contraste y que se puede ampliar.</li>
            <li>Vídeos con subtítulos.</li>
          </ul>
          <p>La referencia técnica es la norma europea EN 301 549, que para webs y apps recoge las WCAG en nivel AA. Audito con WCAG 2.2, que es la versión que toma la nueva edición de la norma, publicada en septiembre de 2026.</p>
          <p>La ley también pide que expliques en tus condiciones generales cómo cumple tu servicio, y que la atención al cliente sea accesible.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Quién vigila" id="quien-vigila">
        <div className="prose">
          <p>Cada comunidad autónoma, y también Ceuta y Melilla, designa una autoridad que controla el cumplimiento. Desde febrero de 2026 una unidad estatal las coordina.</p>
          <p>Si la norma de tu sector no fija otras sanciones, las multas llegan a 30.000 € en los casos leves, a 90.000 € en los graves y a 1.000.000 € en los muy graves.</p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="Cómo te ayudo" id="como-te-ayudo">
        <div className="prose">
          <p>Audito accesibilidad desde 2021 y uso lector de pantalla todos los días.</p>
          <ol className="pasos">
            <li>Pruebo tu web o tu app con herramientas automáticas y a mano, con teclado y lectores de pantalla, en lo que hacen tus clientes: buscar, registrarse y comprar.</li>
            <li>Te entrego un informe con cada problema, el criterio que incumple, dónde está y cómo corregirlo.</li>
            <li>Acompaño a tu equipo mientras corrige y vuelvo a probar lo corregido.</li>
            <li>Redacto la información de accesibilidad para tus condiciones generales.</li>
          </ol>
          <p>Trabajo en remoto, en español y en inglés. En inglés prefiero comunicarme por escrito.</p>
          <p>El presupuesto es gratis y te lo mando por escrito, en euros. Si quieres un diagnóstico rápido primero, está la <a href="/servicios/#auditoria-expres">auditoría exprés</a>. Todo está en el <a href="/servicios/">detalle de servicios</a>.</p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Preguntas frecuentes" id="preguntas">
        <div className="prose">
          <Desplegable resumen="¿Sirve un plugin o una barra de accesibilidad?">
            <p>No. Una barra no cambia el código de la página. Si un botón no tiene nombre, el lector de pantalla lo sigue anunciando sin nombre. Eso se corrige en el propio sitio.</p>
          </Desplegable>
          <Desplegable resumen="¿Me das un certificado?">
            <p>No emito sellos, y la ley no pide ninguno. Te entrego la evaluación y la información de accesibilidad que la ley sí pide. Lo explico en <a href="/certificado-accesibilidad-web/">qué certificados de accesibilidad web existen</a>.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Banda titulo="¿La ley te obliga?">
        <p>Cuéntame qué vendes y te digo si la ley te alcanza. La consulta no tiene coste.</p>
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o directo a <EnlaceCorreo />.</p>
      </Banda>
      <p><small>Esta página da orientación general, no asesoramiento jurídico. Para un caso concreto, consulta con un abogado.</small></p>
    </>
  );
}
