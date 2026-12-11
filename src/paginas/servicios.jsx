import { Desplegable } from "../componentes/Desplegable.jsx";
import { Seccion } from "../componentes/Seccion.jsx";
import { Banda } from "../componentes/Banda.jsx";
import { Boton } from "../componentes/Boton.jsx";
import { Indice } from "../componentes/Indice.jsx";
import { EnlaceCorreo } from "../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Auditoría de accesibilidad web y formación",
  descripcion: "Auditoría de accesibilidad web contra WCAG 2.2, EN 301 549 y la Ley Europea de Accesibilidad (EAA). Revisamos el sitio página por página, no una muestra. Auditoría exprés, auditoría de sitio, servicio integral y formación para equipos.",
  rutaAlternativa: "/en/services/",
};

export default function Servicios() {
  return (
    <>
      <h1>Auditoría de accesibilidad web y formación</h1>
      <p className="lede">Cuatro formas de trabajar con tuaccesible, según el estado actual de tu producto y el plazo con el que cuentes.</p>
      <Indice
        idioma="es"
        entradas={[
          ["auditoria-expres", "Auditoría exprés"],
          ["auditoria-de-sitio", "Auditoría de sitio"],
          ["servicio-integral", "Servicio integral"],
          ["taller-corporativo", "Taller corporativo"],
          ["extras", "Extras"],
          ["como-auditamos", "Cómo auditamos la accesibilidad web"],
          ["condiciones-de-trabajo", "Condiciones de trabajo"],
        ]}
      />
      <p>Las pruebas manuales las hacemos personas que usamos un lector de pantalla todos los días, para trabajar y para todo lo demás. Así aparecen las barreras que una herramienta automática no marca: un formulario que no se puede enviar, un menú que no se abre con el teclado, un botón que el lector anuncia sin nombre.</p>
      <p><strong>El presupuesto es gratis y llega por escrito.</strong> Para armarlo necesitamos la dirección del sitio, cuántas plantillas distintas tiene, qué recorridos hay que probar (por ejemplo, registrarse o comprar) y si hay partes que piden usuario y contraseña. Con eso, en una semana te mandamos el alcance, el precio y el plazo cerrados, antes de empezar.</p>
      <p>No publicamos tarifas porque el precio depende de esos datos. El presupuesto tampoco trae la lista de problemas: si quieres verlos antes de decidir, empieza por la auditoría exprés, que además ajusta el presupuesto del trabajo completo.</p>
      <Seccion numero="01" titulo="Auditoría exprés" id="auditoria-expres">
        <div className="prose">
          <p>Un diagnóstico rápido para saber cómo está tu sitio antes de comprometerte con un proyecto entero. Revisamos a mano la página de inicio y los enlaces clave del sitio, y en 2 a 3 días hábiles te decimos qué es lo más grave y por dónde seguir.</p>
          <p>No reemplaza al informe página por página. Se abona entera al contratarla.</p>
          <Desplegable resumen="Qué incluye la auditoría exprés">
            <ul>
              <li>Revisión manual de la página de inicio y de una selección de enlaces clave.</li>
              <li>Lo que encontramos, ordenado por cuánto afecta a quien usa el sitio.</li>
              <li>Una recomendación concreta de por dónde seguir.</li>
            </ul>
            <p><strong>Lo que no incluye:</strong> el informe página por página ni la tabla de criterios completa. Eso es lo que agrega la auditoría de sitio.</p>
          </Desplegable>
          <p><Boton href="/contactanos/" variante="secundario">Pedir presupuesto de auditoría exprés</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Auditoría de sitio" id="auditoria-de-sitio">
        <div className="prose">
          <p>Revisamos todas las páginas del sitio, una por una, contra WCAG 2.2 nivel AA. Lo habitual en el sector es auditar una muestra de 8 a 15 páginas. Nosotros no trabajamos con muestras: una barrera en una página que no entró en la muestra sigue ahí para la persona que la usa.</p>
          <p>Cada problema llega con lo que tu equipo necesita para corregirlo sin tener que volver a preguntarnos.</p>
          <Desplegable resumen="Qué incluye la auditoría de sitio">
            <ul>
              <li>Pruebas con teclado y con lector de pantalla, y también la revisión visual.</li>
              <li>Cada incidencia con el criterio WCAG que incumple, su nivel, dónde aparece, los pasos para reproducirla y un criterio de aceptación para darla por cerrada.</li>
              <li>La corrección propuesta, no solo el problema señalado.</li>
              <li>Las incidencias ordenadas por cuánto le impiden a una persona hacer lo que vino a hacer, no por cuántas reglas fallan.</li>
              <li>Si el mismo fallo viene de un componente que se repite en todo el sitio, lo informamos una sola vez, con la lista de pantallas donde aparece. Así tu equipo ve el trabajo real: una corrección, no cien.</li>
              <li>La tabla de criterios completa, incluido lo que sí se cumple. Es la base de una declaración de accesibilidad y lo que te van a pedir si un cliente o un abogado quiere pruebas.</li>
              <li>Nivel AAA sugerido donde se pueda alcanzar.</li>
              <li>Dos lecturas: antes de la entrega, otra persona del equipo revisa las prioridades.</li>
              <li>Una llamada de cierre para repasar los hallazgos con quien quieras sumar de tu equipo.</li>
            </ul>
            <p><strong>La diferencia con la exprés:</strong> la exprés te dice si tienes un problema. Esta te dice exactamente cuál, dónde y con qué prioridad.</p>
          </Desplegable>
          <Desplegable resumen="Así se ve una incidencia en el informe">
            <p>Este ejemplo es inventado, para mostrar el formato.</p>
            <ul>
              <li><strong>Qué pasa:</strong> el botón que cierra el carrito no tiene nombre. NVDA lo anuncia solo como «botón».</li>
              <li><strong>Criterio:</strong> WCAG 4.1.2 Nombre, función, valor (nivel A).</li>
              <li><strong>Dónde:</strong> el carrito, en todas las páginas de la tienda.</li>
              <li><strong>Prioridad:</strong> alta. Quien usa lector de pantalla no sabe cuál es el botón para volver a la tienda.</li>
              <li><strong>Cómo reproducirlo:</strong> con NVDA y Chrome, abrir el carrito y avanzar con Tab hasta el primer botón.</li>
              <li><strong>Corrección propuesta:</strong> darle al botón un nombre accesible, por ejemplo con <code>aria-label="Cerrar carrito"</code>.</li>
              <li><strong>Cuándo se da por cerrada:</strong> cuando NVDA anuncia «Cerrar carrito, botón».</li>
            </ul>
          </Desplegable>
          <p><Boton href="/contactanos/" variante="secundario">Pedir presupuesto de auditoría de sitio</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Servicio integral" id="servicio-integral">
        <div className="prose">
          <p>Auditoría web más lo necesario para que las correcciones sean implementadas con éxito. Es la única modalidad con acompañamiento posterior a la entrega.</p>
          <Desplegable resumen="Qué incluye el servicio integral">
            <ul>
              <li>Todo lo de la auditoría de sitio.</li>
              <li>Seguimiento después de la entrega, durante el tiempo que tu equipo lo necesite y nos lo pida.</li>
              <li>La declaración de accesibilidad ya redactada.</li>
              <li>Un 20 % de descuento sobre el retesteo, que es la segunda revisión que se hace una vez implementados los cambios. Cuesta menos porque partimos del material del primer trabajo, que guardamos.</li>
              <li>Una sesión de auditoría en vivo, de 30 minutos a hora y media, según lo que haya para mostrar y conversar.</li>
            </ul>
            <p>El informe completo está garantizado sea cual sea el resultado de esa sesión en vivo. La grabación te la entregamos a ti como archivo, con los subtítulos aparte, para que puedas verla en el reproductor que uses habitualmente y guardarla donde quieras. No queda publicada en ningún sitio ni alojada en ningún canal nuestro.</p>
            <p><strong>La diferencia con la auditoría de sitio:</strong> la auditoría termina cuando recibes el informe. El servicio integral termina cuando los cambios están hechos.</p>
            <p>Si prefieres no resolverlo puertas adentro, también evaluamos y presupuestamos la corrección: aplicamos los cambios en el código, no solo los señalamos.</p>
          </Desplegable>
          <p><Boton href="/contactanos/" variante="secundario">Consultar por el servicio integral</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="Taller corporativo" id="taller-corporativo">
        <div className="prose">
          <p>Formación en accesibilidad web para equipos. Un encuentro de una hora, extensible según necesidad. Remoto a cualquier país, o presencial en Argentina.</p>
          <p>Actualmente este servicio se ofrece en español.</p>
          <Desplegable resumen="Qué incluye el taller corporativo">
            <ul>
              <li>Una presentación armada a medida de las dudas concretas de tu equipo.</li>
              <li>Una demostración en vivo navegando con lector de pantalla, como eje de la sesión.</li>
              <li>Audiencia mixta: diseño, desarrollo y contenido en la misma sala, construyendo vocabulario compartido entre roles.</li>
              <li>Sin límite de asistentes. La prioridad es que aprenda cuanta más gente mejor, no cobrar por cabeza.</li>
            </ul>
            <p>La demostración funciona mucho mejor sobre tu propio sitio que sobre un ejemplo genérico.</p>
            <p><strong>En qué se diferencia del resto:</strong> los otros tres servicios evalúan un producto. Este forma a las personas que lo construyen, para que el próximo salga bien desde el principio.</p>
          </Desplegable>
          <p><Boton href="/contactanos/" variante="secundario">Consultar por un taller</Boton></p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Extras" id="extras">
        <div className="prose">
          <p>La declaración de accesibilidad y el ACR se pueden contratar por separado, sobre una auditoría ya hecha. Si te solicitan un certificado, antes de contratar es conveniente informarse sobre <a href="/certificado-accesibilidad-web/">los certificados de accesibilidad web existentes</a> y cuál se necesita según dónde se venda.</p>
        </div>
      </Seccion>
      <Seccion numero="06" titulo="Cómo auditamos la accesibilidad web" id="como-auditamos">
        <div className="prose">
          <p>Combinamos herramientas automáticas con revisión manual. Hoy probamos con estos lectores de pantalla: NVDA, JAWS y el Narrador en Windows, y TalkBack en Android.</p>
          <p>Todavía no probamos con VoiceOver en iPhone, iPad ni Mac, porque no tenemos esos equipos propios. Estamos trabajando para sumarlos. Si tu proyecto necesita pruebas en iOS o macOS, dínoslo al pedir presupuesto y te decimos qué podemos cubrir y desde cuándo.</p>
          <p>Trabajamos sobre WCAG 2.2 como base común. Desde ahí evaluamos contra el marco pertinente: EN 301 549 y la Ley Europea de Accesibilidad, la EAA, en Europa; ADA y Section 508 en Estados Unidos; o la normativa nacional que corresponda en América Latina. Para asegurarte de qué ley debes acatar, consúltalo en <a href="/normativa-legal/">qué ley de accesibilidad te obliga</a>.</p>
          <p>No nos limitamos a sitios web. Auditamos aplicaciones Android, documentos PDF y EPUB, software de escritorio y extensiones de navegador.</p>
          <p>Cada informe se adapta al destinatario. Ofrecemos entrega en los siguientes formatos:</p>
          <ul>
            <li>Documento completo, con tabla de criterios, capturas y ejemplos.</li>
            <li>Hoja de cálculo con el detalle técnico.</li>
            <li>Versión en lenguaje simplificado para departamentos ajenos al desarrollo principal.</li>
            <li>ACR, la plantilla <span lang="en">VPAT</span> rellenada criterio por criterio, para vender en Estados Unidos. Puede entregarse solo o acompañar a un informe completo.</li>
          </ul>
        </div>
      </Seccion>
      <Seccion numero="07" titulo="Condiciones de trabajo" id="condiciones-de-trabajo">
        <div className="prose">
          <p>Trabajamos con particulares y con agencias, con preferencia por el trato directo. En la auditoría de sitio, el servicio integral y el taller se abona el 50 % al cerrar el contrato, por escrito o después de una videollamada, y el resto contra entrega.</p>
          <p>La auditoría exprés se abona íntegra al contratarla.</p>
          <p>Manejamos PayPal y transferencia bancaria europea, argentina o estadounidense. Presupuestamos en euros para Europa y en dólares para América, con precios especiales para Argentina.</p>
          <p><strong>Contrato.</strong> Al cerrar el trabajo emitimos un contrato propio que deja por escrito el alcance, los entregables y los plazos, más allá del presupuesto.</p>
          <p>Si el contratante solicita un acuerdo de confidencialidad, lo firmamos.</p>
          <p><strong>Alcance.</strong> Entregamos el diagnóstico, la priorización y las recomendaciones. La implementación y el cumplimiento del producto quedan del lado de quien lo desarrolla. La excepción es el servicio integral, que incluye acompañamiento post auditoría.</p>
        </div>
      </Seccion>
      <Banda>
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o directo a <EnlaceCorreo />.</p>
      </Banda>
    </>
  );
}
