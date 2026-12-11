import { Desplegable } from "../componentes/Desplegable.jsx";
import { Seccion } from "../componentes/Seccion.jsx";
import { Banda } from "../componentes/Banda.jsx";
import { Indice } from "../componentes/Indice.jsx";
import { EnlaceCorreo } from "../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Ley de accesibilidad en España: auditoría de tu web o tu app",
  descripcion: "Desde el 28 de junio de 2025, la Ley 11/2023 obliga a muchas empresas que venden a consumidores en España a tener webs y apps accesibles. A quién alcanza, qué pide y cómo te ayudo a cumplirla.",
  rutaAlternativa: "/en/accessibility-act-spain/",
};

export default function LeyAccesibilidadEspana() {
  return (
    <>
      <h1>Ley de accesibilidad en España: si te obliga y cómo cumplirla</h1>
      <p className="lede">Desde el 28 de junio de 2025, muchas empresas que venden a consumidores en España tienen que ofrecer webs y apps que cualquier persona pueda usar, también quien navega con lector de pantalla o solo con el teclado. Te explico a quién alcanza la ley, qué pide y cómo te ayudo a cumplirla.</p>
      <Indice
        idioma="es"
        entradas={[
          ["a-quien-obliga", "A quién obliga"],
          ["que-pide", "Qué pide la ley para tu web o tu app"],
          ["quien-vigila", "Quién vigila y qué pasa si no se cumple"],
          ["como-te-ayudo", "Cómo te ayudo a cumplirla"],
          ["preguntas", "Preguntas frecuentes"],
        ]}
      />
      <Seccion numero="01" titulo="A quién obliga" id="a-quien-obliga">
        <div className="prose">
          <p>La norma europea es la Directiva (UE) 2019/882, conocida como Ley Europea de Accesibilidad o EAA, por sus siglas en inglés. En España se aplica a través de la <strong>Ley 11/2023, de 8 de mayo</strong>, y es exigible desde el <strong>28 de junio de 2025</strong>.</p>
          <p>Te alcanza si ofreces a consumidores alguno de estos servicios, aunque tu empresa tenga la sede fuera de España:</p>
          <ul>
            <li><strong>Comercio electrónico:</strong> una tienda online o una app donde el cliente compra o contrata.</li>
            <li><strong>Banca para particulares.</strong></li>
            <li><strong>Transporte de viajeros</strong> en avión, autobús, tren o barco: la web, la app, los billetes electrónicos y la información del viaje.</li>
            <li><strong>Telefonía e internet.</strong></li>
            <li><strong>Acceso a contenidos audiovisuales</strong>, como plataformas y guías de programación.</li>
            <li><strong>Libros electrónicos</strong> y los programas para leerlos.</li>
          </ul>
          <p>También alcanza a quien fabrica, importa o distribuye productos como ordenadores, móviles, tabletas, lectores de libros electrónicos, cajeros y otros terminales de autoservicio. Esta página se centra en webs y apps.</p>
          <Desplegable resumen="Microempresas, ventas entre empresas y plazos de transición">
            <p><strong>Microempresas.</strong> Si tu empresa tiene menos de 10 personas empleadas, no supera los 2 millones de euros de facturación anual o de balance, y lo que ofreces son servicios, la ley no te obliga. Si fabricas, importas o distribuyes alguno de los productos de la lista, sí, aunque seas microempresa.</p>
            <p><strong>Ventas entre empresas.</strong> La ley piensa en servicios para consumidores. Si solo vendes a otras empresas, en principio no te alcanza por esta vía, salvo que un cliente te lo exija por contrato.</p>
            <p><strong>Plazos de transición.</strong> Algunos casos tienen más tiempo. Los productos que ya usabas legalmente para prestar tu servicio antes del 28 de junio de 2025 pueden seguir en uso hasta el 28 de junio de 2030, y los contratos de servicio firmados antes de esa fecha siguen hasta que terminan, con un máximo de cinco años. Si crees que tu caso entra aquí, confírmalo con un abogado.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Qué pide la ley para tu web o tu app" id="que-pide">
        <div className="prose">
          <p>La ley pide que la información y el funcionamiento del servicio se puedan percibir, manejar y entender, y que funcionen con las tecnologías de apoyo que usan las personas con discapacidad. Para una web o una app, eso quiere decir, por ejemplo:</p>
          <ul>
            <li>Que se pueda comprar o contratar de principio a fin solo con el teclado y con un lector de pantalla.</li>
            <li>Que las imágenes que informan tengan un texto alternativo que diga lo mismo.</li>
            <li>Que los formularios digan qué dato falta o está mal, y que ese aviso le llegue también a quien no ve la pantalla.</li>
            <li>Que el texto tenga contraste suficiente y se pueda ampliar sin que la página se rompa.</li>
            <li>Que los vídeos tengan subtítulos.</li>
          </ul>
          <p><strong>La referencia técnica es la norma europea EN 301 549</strong>, publicada en España como UNE-EN 301549. Para webs y apps, esa norma recoge las WCAG, las pautas de accesibilidad del W3C, en nivel AA. La versión que se usa hoy, la 3.2.1, toma las WCAG 2.1. En septiembre de 2026 se publicó la versión 4.1.1, preparada como referencia para esta ley, que pasa a las WCAG 2.2; todavía falta que se cite en el Diario Oficial de la Unión Europea. Por eso audito con WCAG 2.2 nivel AA: cubre lo que pide la versión actual y lo que suma la nueva.</p>
          <p>Además de la web o la app, la ley pide dos cosas que suelen olvidarse:</p>
          <ul>
            <li>Explicar cómo cumple tu servicio los requisitos de accesibilidad, en tus condiciones generales o en un documento equivalente, en un formato accesible y al día.</li>
            <li>Que la atención al cliente y la información de uso del servicio también sean accesibles.</li>
          </ul>
          <p>Si adaptar el servicio supone una carga desproporcionada para tu empresa, la ley permite una excepción, pero hay que justificarla por escrito y revisarla cada cinco años. No es una salida fácil.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Quién vigila y qué pasa si no se cumple" id="quien-vigila">
        <div className="prose">
          <p>Cada comunidad autónoma, y también Ceuta y Melilla, designa la autoridad que comprueba el cumplimiento. Desde febrero de 2026 hay además una unidad estatal que coordina a esas autoridades y que atiende consultas y quejas de la ciudadanía, creada por el Real Decreto 143/2026.</p>
          <p>Cuando la norma de cada sector no fija otra cosa, las sanciones son las de la ley general de derechos de las personas con discapacidad: hasta 30.000 € las infracciones leves, hasta 90.000 € las graves y hasta 1.000.000 € las muy graves.</p>
          <p>Y hay algo más inmediato que la multa: quien no puede terminar una compra en tu web, la termina en otra.</p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="Cómo te ayudo a cumplirla" id="como-te-ayudo">
        <div className="prose">
          <p>Hago auditorías de accesibilidad desde 2021 y uso un lector de pantalla todos los días, para trabajar y para todo lo demás. Así trabajo con una empresa que tiene que cumplir esta ley:</p>
          <ol className="pasos">
            <li><strong>Reviso tu web o tu app con pruebas automáticas y manuales.</strong> Las herramientas automáticas encuentran una parte de los problemas. El resto lo encuentro a mano, con el teclado y con lectores de pantalla (NVDA, JAWS, TalkBack y VoiceOver), haciendo lo mismo que tus clientes: buscar, registrarse, comprar o pagar. En la auditoría de sitio reviso todas las páginas, no una muestra.</li>
            <li><strong>Te entrego un informe que tu equipo puede usar.</strong> Cada problema llega con el criterio de las WCAG y de la EN 301 549 que incumple, dónde aparece, cómo reproducirlo, la corrección propuesta y su prioridad. Incluye la tabla de criterios completa, que es la base de la información de accesibilidad que pide la ley.</li>
            <li><strong>Te acompaño mientras corriges.</strong> Respondo las dudas de tu equipo y vuelvo a probar lo corregido. Si prefieres no resolverlo puertas adentro, con desarrolladores de mi red aplicamos los cambios en el código.</li>
            <li><strong>Redacto la información de accesibilidad</strong> para tus condiciones generales o tu declaración de accesibilidad, lista para publicar.</li>
          </ol>
          <p>Trabajo en remoto y en español. El presupuesto es gratis, en euros, y llega por escrito antes de empezar; puedes pagar por transferencia europea o por PayPal. Si quieres saber primero cómo está tu web, la <a href="/servicios/#auditoria-expres">auditoría exprés</a> te dice en 2 a 3 días hábiles qué es lo más grave y por dónde seguir. Todas las modalidades están en el <a href="/servicios/">detalle de servicios</a>.</p>
        </div>
      </Seccion>
      <Seccion numero="05" titulo="Preguntas frecuentes" id="preguntas">
        <div className="prose">
          <Desplegable resumen="¿Basta con instalar un plugin o una barra de accesibilidad?">
            <p>No. Una barra que cambia colores o tamaños no arregla el código de la página: si un botón no tiene nombre o un formulario no se puede enviar con el teclado, sigue igual. La ley pide que el servicio sea accesible, y eso se corrige en el propio sitio.</p>
          </Desplegable>
          <Desplegable resumen="¿Me das un certificado?">
            <p>No emito sellos, y la ley no pide ninguno: pide cumplir e informar de cómo cumples. Te entrego la evaluación y los documentos que lo respaldan. Lo explico en <a href="/certificado-accesibilidad-web/">qué certificados de accesibilidad web existen</a>.</p>
          </Desplegable>
          <Desplegable resumen="Mi empresa no está en España. ¿Me afecta?">
            <p>Si vendes a consumidores en España, sí: lo que cuenta es dónde vendes, no dónde está la sede. En el resto de la Unión Europea pasa lo mismo con la ley de cada país. Lo resumo en <a href="/normativa-legal/">qué ley de accesibilidad te obliga</a>.</p>
          </Desplegable>
        </div>
      </Seccion>
      <Banda titulo="¿Tu web entra en la ley?">
        <p>Cuéntame qué vendes y a quién. Te digo si la ley te alcanza y por dónde empezar, sin coste y sin compromiso.</p>
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o directo a <EnlaceCorreo />.</p>
      </Banda>
      <p><small>Esta página da orientación general, no asesoramiento jurídico. Para un caso concreto, recomiendo consultar con un abogado.</small></p>
    </>
  );
}
