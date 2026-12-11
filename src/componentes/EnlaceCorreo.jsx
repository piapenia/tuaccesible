import { sitio } from "../sitio.js";

/* EnlaceCorreo: el enlace al correo de contacto, escrito en un solo lugar.

     <p>Escribenos a <EnlaceCorreo />.</p>

   Dibuja <a href="mailto:contacto@tuaccesible.com">contacto@tuaccesible.com</a>
   con la direccion de src/sitio.js. Si el correo cambia, se cambia ahi y
   todas las paginas lo toman solas. El texto visible es la direccion misma,
   asi que el lector de pantalla anuncia a donde va el correo. */
export function EnlaceCorreo() {
  return <a href={`mailto:${sitio.correo}`}>{sitio.correo}</a>;
}
