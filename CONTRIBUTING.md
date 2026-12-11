# Cómo trabajar en este repositorio

Esta guía es para cualquiera que sume cambios al sitio. Cómo levantarlo en tu computadora está en el [README](README.md).

## La regla principal: master publica

Cada push a `master` se publica solo en tuaccesible.com (ver "Cómo se publica" en el README). Por eso nadie trabaja directo en `master`:

1. Toma una tarjeta del tablero del proyecto en GitHub Projects y muévela a "En curso".
2. Crea una rama desde `master` actualizado, con un nombre corto que diga qué hace: `git switch -c sumar-pagina-de-precios`.
3. Haz tus cambios y súbelos a esa rama.
4. Abre un pull request hacia `master` y mueve la tarjeta a "En revisión".
5. La otra persona lo revisa. Lo fusiona la dueña del sitio, y recién ahí se publica.

## Antes de abrir el pull request

Corre estos tres comandos. Son los mismos que corre GitHub antes de publicar, así que si fallan aquí, también fallan allí:

```bash
npm test
npm run verificar:contraste
npm run build
```

Si tocaste páginas o estilos, corre también el control de accesibilidad, como explica el README en "Comandos".

## Qué va en el pull request

- Qué cambia, en dos o tres frases, y por qué.
- El enlace a la tarjeta del tablero.
- Si cambia algo que se ve, qué página mirar.
- Si cambia el texto de una página, el cambio en los dos idiomas (ver abajo).

## Reglas del código

- **Páginas en pares.** Cada página en español tiene su versión en inglés en `src/paginas/en/`, y se apuntan entre sí con `rutaAlternativa`. Si cambias el contenido de una, cambia la otra en el mismo pull request.
- **Datos del sitio en un solo lugar.** La dirección del sitio y el correo están en `src/sitio.js`. Para el enlace al correo, usa `<EnlaceCorreo />`; no lo escribas a mano.
- **Primero lo que ya existe.** Antes de escribir HTML nuevo, mira "Piezas que ya existen" en el README.
- **Sin `style=`.** La política de seguridad del sitio lo bloquea. Los estilos van en `src/estilos/` o como clases de Tailwind.
- **Solo los colores de la marca.** Ver `MARCA.md`.
- **Scripts.** Solo en `public/js/` o como isla de React. Ver `SEGURIDAD.md`.
- **Comentarios en español.** Los comentarios del código van en español y sin tildes, como los que ya hay. Los mensajes de commit van en inglés, como el historial.

## Frontend y backend

Este repositorio es el sitio. El backend del servicio de testing vive en su propio repositorio, con Node.js. Lo que el sitio y el backend se dicen está en [el contrato con el backend](docs/contrato-api.md): si un cambio toca ese contrato, se acuerda entre las dos partes y el documento se actualiza en el mismo pull request que el código.

## Pull requests de Dependabot

Dependabot abre pull requests solo para actualizar dependencias. Revisa que las pruebas de GitHub pasen antes de fusionarlos. Si actualiza `upload-pages-artifact`, comprueba después de publicar que `https://tuaccesible.com/.well-known/security.txt` siga respondiendo.
