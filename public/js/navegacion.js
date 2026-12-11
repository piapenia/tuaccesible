/* Menu plegable en el celular y "Volver arriba" que flota solo despues de
   bajar. Vive en un archivo aparte por la politica de seguridad del sitio
   (script-src 'self', sin script en linea).

   Es una mejora aditiva: sin JavaScript el menu queda abierto como grilla
   de casillas y "Volver arriba" flota siempre, como antes. Las dos cosas
   solo cambian en pantalla chica; el ancho lo decide el CSS
   (src/estilos/componentes.css), con el mismo corte de 48rem. */
(function () {
  "use strict";

  var raiz = document.documentElement;

  /* Menu: el boton viene con hidden desde el HTML. Si este script corre,
     se muestra, el menu arranca cerrado y el boton lo abre y lo cierra con
     aria-expanded. El CSS esconde la lista cuando aria-expanded es false. */
  var boton = document.querySelector(".menu-boton");
  if (boton) {
    boton.hidden = false;
    boton.setAttribute("aria-expanded", "false");
    raiz.classList.add("con-menu");
    boton.addEventListener("click", function () {
      var abierto = boton.getAttribute("aria-expanded") === "true";
      boton.setAttribute("aria-expanded", abierto ? "false" : "true");
    });
    /* Escape cierra el menu y devuelve el foco al boton, si el foco estaba
       dentro del menu o en el boton. */
    document.addEventListener("keydown", function (evento) {
      if (evento.key !== "Escape" || boton.getAttribute("aria-expanded") !== "true") { return; }
      var nav = boton.parentNode;
      if (!nav.contains(document.activeElement)) { return; }
      boton.setAttribute("aria-expanded", "false");
      boton.focus();
    });
  }

  /* "Volver arriba": en el celular deja de flotar mientras la persona esta
     en la primera pantalla, donde tapaba la presentacion. Queda al final
     del pie, siempre en el orden del tabulador, y vuelve a flotar al bajar
     media pantalla. */
  var volver = document.querySelector(".volver-arriba");
  if (volver) {
    raiz.classList.add("con-volver");
    var actualizar = function () {
      volver.classList.toggle("volver-arriba--flota", window.scrollY > window.innerHeight / 2);
    };
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
  }
})();
