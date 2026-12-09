// Interacciones sencillas del portafolio, sin dependencias
(function () {
  "use strict";

  // Indica que JavaScript está activo; sin él, el menú móvil queda visible
  document.documentElement.classList.replace("no-js", "js");

  document.addEventListener("DOMContentLoaded", function () {
    const botonMenu = document.querySelector(".nav-toggle");
    const menu = document.getElementById("menu-principal");

    // Cierra el menú móvil y deja el botón en su estado inicial
    function cerrarMenu() {
      if (!botonMenu || !menu) return;
      menu.classList.remove("is-open");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", "Abrir menú de navegación");
    }

    if (botonMenu && menu) {
      // Abre o cierra el menú y avisa a lectores de pantalla
      botonMenu.addEventListener("click", function () {
        const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
        menu.classList.toggle("is-open", !estaAbierto);
        botonMenu.setAttribute("aria-expanded", String(!estaAbierto));
        botonMenu.setAttribute(
          "aria-label",
          estaAbierto ? "Abrir menú de navegación" : "Cerrar menú de navegación"
        );
      });

      // Cerrar al elegir un enlace, con Escape, al salir o al volver a escritorio
      menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", cerrarMenu);
      });

      document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
          cerrarMenu();
          botonMenu.focus();
        }
      });

      document.addEventListener("click", function (evento) {
        if (evento.target instanceof Element && !evento.target.closest(".site-header")) {
          cerrarMenu();
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 760) cerrarMenu();
      });
    }

    // Marca la vista actual en la navegación
    const paginaActual = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(function (enlace) {
      if (enlace.getAttribute("href") === paginaActual) {
        enlace.setAttribute("aria-current", "page");
      } else {
        enlace.removeAttribute("aria-current");
      }
    });

    // Actualiza el año del pie de página
    const anio = document.getElementById("anio");
    if (anio) anio.textContent = String(new Date().getFullYear());
  });
})();
