import { Aviso } from "../componentes/Aviso.jsx";
import { Seccion } from "../componentes/Seccion.jsx";
import { Banda } from "../componentes/Banda.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Casos y prueba de trabajo",
  descripcion: "Qué audité, qué entregué y cómo puedes comprobarlo tú. Sin nombres de clientes, porque no publico ninguno sin autorización expresa.",
  rutaAlternativa: "/en/success-stories/",
};

export default function Testimonios() {
  return (
    <>
      <h1>Casos y prueba de trabajo</h1>
      <p className="lede">No publico el nombre de ningún cliente sin su autorización expresa.</p>
      <p>Si no la tengo, me limito a contar el trabajo.</p>
      <Seccion numero="01" titulo="Un trabajo reciente">
        <div className="prose">
          <p>Auditoría integral de un producto web y de su extensión de navegador, en entornos web y Windows 11. Evaluación manual con NVDA y navegación por teclado contra WCAG 2.2 nivel AA, EN 301 549 y la Ley Europea de Accesibilidad. La hice junto con otra persona de mi red de colaboradores.</p>
          <p>El hallazgo principal no fue una lista larga de problemas distintos: fue el mismo, repetido en pantalla tras pantalla, en un componente reutilizado en todo el producto. Eso cambia por completo el trabajo del cliente, porque no son cien correcciones sino una bien hecha. Contar incidencias habría dado una cifra alarmante y una idea equivocada del esfuerzo real.</p>
          <p>La entrega fue un informe de 29 páginas con las incidencias priorizadas por severidad, recomendaciones de accesibilidad cognitiva y un borrador de declaración de accesibilidad en español e inglés.</p>
        </div>
      </Seccion>
      <Seccion numero="02" titulo="Qué recibes exactamente">
        <div className="prose">
          <p>Un informe de accesibilidad no es una lista de errores volcada desde una herramienta. Esto es lo que lleva cualquiera que salga de aquí:</p>
          <ul>
            <li>El alcance revisado: qué páginas, qué recorridos y qué componentes.</li>
            <li>El método y el entorno de prueba: qué lectores de pantalla, qué navegadores y qué versión del estándar.</li>
            <li>Cada incidencia con el criterio WCAG que incumple, su nivel, los pasos para reproducirla y un criterio de aceptación para darla por cerrada.</li>
            <li>La tabla de criterios completa, incluido lo que sí se cumple, que es lo que sostiene una declaración de accesibilidad.</li>
            <li>La corrección propuesta, no solo el problema señalado.</li>
          </ul>
          <p>El <a href="/servicios/">detalle de cada servicio</a> explica cuál incluye qué, y en qué formato puede entregarse.</p>
        </div>
      </Seccion>
      <Seccion numero="03" titulo="Este sitio también se puede auditar">
        <div className="prose">
          <p>Es la prueba más fácil de comprobar y no depende de que me creas: recorre esta web con el teclado, con un lector de pantalla o con el zoom al 400 % y comprueba por cuenta propia. La <a href="/declaracion-accesibilidad/">declaración de accesibilidad</a> del sitio informa qué cumple, cómo lo probé y qué no declaro.</p>
        </div>
      </Seccion>
      <Seccion numero="04" titulo="Reseñas de clientes">
        <Aviso><strong>Aún no hay reseñas publicadas.</strong> Las reseñas se revisan antes de publicarse y solo aparecen con autorización de quien las escribe.</Aviso>
        <p>¿Ya has trabajado con tuaccesible? <a href="/dejar-una-resena/">Déjame tu reseña</a>.</p>
      </Seccion>
      <Banda>
        <p><a href="/contactanos/">Escribir a tuaccesible</a> o ver el <a href="/servicios/">detalle de servicios</a>.</p>
      </Banda>
    </>
  );
}
