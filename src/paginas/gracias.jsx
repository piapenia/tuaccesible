import { EnlaceCorreo } from "../componentes/EnlaceCorreo.jsx";

export const pagina = {
  idioma: "es",
  titulo: "Gracias por escribirme",
  descripcion: "Confirmación de que tu mensaje llegó a tuaccesible.",
  rutaAlternativa: "/en/thank-you/",
  noindex: true,
};

export default function Gracias() {
  return (
    <>
      <h1>Gracias por escribirme</h1>
      <p className="lede">Recibí tu mensaje y te respondo lo antes posible.</p>
      <div className="prose">
        <p>Si tu consulta es urgente, también puedes escribirme directamente a <EnlaceCorreo />.</p>
        <p>Mientras tanto, puedes conocer el <a href="/servicios/">detalle de mis servicios</a> o la <a href="/normativa-legal/">normativa que se aplica a tu caso</a>.</p>
      </div>
    </>
  );
}
