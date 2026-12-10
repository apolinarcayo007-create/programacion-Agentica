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

    // Filtros de proyectos: se activan solo cuando JavaScript está disponible
    const botonesFiltro = document.querySelectorAll(".filtro");
    const listaProyectos = document.getElementById("lista-proyectos");
    const estadoFiltro = document.getElementById("filtro-estado");
    const sinResultados = document.getElementById("sin-resultados");
    const cajaFiltros = document.querySelector(".filtros");

    if (botonesFiltro.length && listaProyectos) {
      const proyectos = Array.prototype.slice.call(
        listaProyectos.querySelectorAll(".proyecto-card")
      );

      if (cajaFiltros) cajaFiltros.hidden = false;
      if (estadoFiltro) estadoFiltro.hidden = false;

      function aplicarFiltro(filtro) {
        let visibles = 0;

        proyectos.forEach(function (proyecto) {
          const coincide = filtro === "todos" || proyecto.dataset.estado === filtro;
          proyecto.hidden = !coincide;
          if (coincide) visibles += 1;
        });

        if (estadoFiltro) {
          estadoFiltro.textContent =
            "Mostrando " + visibles + " de " + proyectos.length + " trabajos.";
        }
        if (sinResultados) sinResultados.hidden = visibles !== 0;

        botonesFiltro.forEach(function (boton) {
          const activo = boton.dataset.filtro === filtro;
          boton.classList.toggle("is-active", activo);
          boton.setAttribute("aria-pressed", String(activo));
        });
      }

      botonesFiltro.forEach(function (boton) {
        boton.addEventListener("click", function () {
          aplicarFiltro(boton.dataset.filtro);
        });
      });
    }

    // Botones para copiar el correo y el celular
    const botonesCopiar = document.querySelectorAll("[data-copiar]");
    const estadoCopiado = document.getElementById("copiado-estado");

    function copiarTexto(texto) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(texto);
      }

      return new Promise(function (resolve, reject) {
        const area = document.createElement("textarea");
        area.value = texto;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();

        try {
          const copiado = document.execCommand("copy");
          document.body.removeChild(area);
          if (copiado) resolve();
          else reject(new Error("No se pudo copiar"));
        } catch (error) {
          document.body.removeChild(area);
          reject(error);
        }
      });
    }

    botonesCopiar.forEach(function (boton) {
      boton.addEventListener("click", function () {
        const texto = boton.getAttribute("data-copiar") || "";
        const etiquetaOriginal = boton.textContent;

        copiarTexto(texto)
          .then(function () {
            boton.textContent = "¡Copiado!";
            if (estadoCopiado) estadoCopiado.textContent = "Se copió: " + texto;
            window.setTimeout(function () {
              boton.textContent = etiquetaOriginal;
            }, 2000);
          })
          .catch(function () {
            if (estadoCopiado) {
              estadoCopiado.textContent =
                "No se pudo copiar. Selecciona el texto y cópialo manualmente.";
            }
          });
      });
    });

    // Formulario de contacto: valida en el navegador y prepara el correo
    const formulario = document.getElementById("formulario-contacto");
    if (formulario) {
      const estadoFormulario = document.getElementById("formulario-estado");
      const campos = [
        {
          input: document.getElementById("nombre"),
          error: document.getElementById("error-nombre"),
          ayuda: "Escribe tu nombre (mínimo 2 letras).",
        },
        {
          input: document.getElementById("correo"),
          error: document.getElementById("error-correo"),
          ayuda: "Escribe un correo válido, por ejemplo nombre@dominio.com.",
        },
        {
          input: document.getElementById("mensaje"),
          error: document.getElementById("error-mensaje"),
          ayuda: "Cuéntame brevemente en qué puedo ayudarte (mínimo 10 caracteres).",
        },
      ];

      function textoDeError(campo) {
        const input = campo.input;
        if (input.validity.valueMissing) return "Este campo es obligatorio.";
        if (input.validity.typeMismatch) return campo.ayuda;
        if (input.validity.tooShort) {
          return "Necesita al menos " + input.minLength + " caracteres.";
        }
        return campo.ayuda;
      }

      function validarCampo(campo) {
        const input = campo.input;
        const valido = input.checkValidity();

        if (campo.error) campo.error.textContent = valido ? "" : textoDeError(campo);
        if (valido) input.removeAttribute("aria-invalid");
        else input.setAttribute("aria-invalid", "true");

        return valido;
      }

      campos.forEach(function (campo) {
        campo.input.addEventListener("input", function () {
          if (campo.input.getAttribute("aria-invalid") === "true") validarCampo(campo);
        });
      });

      formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const resultados = campos.map(validarCampo);
        const indiceInvalido = resultados.indexOf(false);

        if (indiceInvalido !== -1) {
          campos[indiceInvalido].input.focus();
          if (estadoFormulario) {
            estadoFormulario.textContent =
              "Revisa los campos marcados antes de continuar.";
          }
          return;
        }

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        const asunto = "Mensaje desde el portafolio de " + nombre;
        const cuerpo =
          "Nombre: " + nombre + "\nCorreo: " + correo + "\n\n" + mensaje;
        const enlace =
          "mailto:apolinarcayo@gmail.com?subject=" +
          encodeURIComponent(asunto) +
          "&body=" +
          encodeURIComponent(cuerpo);

        if (estadoFormulario) {
          estadoFormulario.textContent = "Abriendo tu aplicación de correo…";
        }
        window.location.href = enlace;
      });
    }
  });
})();
