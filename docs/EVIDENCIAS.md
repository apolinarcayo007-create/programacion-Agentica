# Evidencias del proyecto

Registro de las herramientas usadas, las pruebas realizadas y el estado del despliegue.
Este archivo se actualiza antes de cada publicación.

## 1. Servidor MCP usado: Context7

- **Servidor:** Context7 `4.9.8` (`https://context7.com`).
- **Tipo:** MCP remoto por HTTP.
- **Configuración:** `opencode.json` → `mcp.context7`; también en `.mcp.json`.
- **Endpoint:** `https://mcp.context7.com/mcp`.
- **Protocolo:** JSON-RPC 2.0 sobre HTTP con respuestas `text/event-stream`.

### Llamadas realizadas

1. `initialize` → el servidor respondió con `serverInfo.name: "Context7"` y la lista de
   capacidades (`tools`, `prompts`, `resources`).
2. `tools/list` → herramientas disponibles:
   - `resolve-library-id`
   - `query-docs`
3. `tools/call` → `resolve-library-id` con `libraryName: "MDN Web Docs"`.
   - Resultado elegido: `/mdn/content` (121 698 fragmentos, reputación alta).
4. `tools/call` → `query-docs` con `libraryId: "/mdn/content"` y la consulta
   `semantic HTML accessibility ARIA labels keyboard navigation`.

### Tarea que resolvió

Context7 devolvió documentación actualizada de MDN sobre:

- Etiquetas únicas con `aria-label` cuando hay más de una región de navegación.
- Navegación por teclado y patrones ARIA.
- Uso de regiones vivas (`aria-live`) para anunciar cambios.
- Entradas de búsqueda accesibles con etiquetas explícitas.

Con esa base se aplicaron estas mejoras reales en el portafolio:

- `aria-label` distinto en la navegación principal de cada vista.
- Filtros de proyectos con `role="group"`, `aria-pressed` y contador `aria-live`.
- Formulario con `label` para cada campo, `aria-describedby`, `aria-invalid` y mensajes
  de error anunciados con `aria-live`.
- Botones de copiado con confirmación en una región `role="status"`.

### Cómo reproducirlo

```sh
# El cliente de prueba está fuera del repositorio; el servidor se configura en opencode.json
# y se puede cargar desde OpenCode con la clave "context7".
```

## 2. Skill usada: portafolio-web

- **Ruta:** `.opencode/skills/portafolio-web/SKILL.md`.
- **Cuándo se usó:** antes de cerrar los cambios de proyectos y contacto, y antes del
  commit final de publicación.
- **Lista de verificación aplicada:**

| Comprobación | Resultado |
| --- | --- |
| Un solo `<h1>` por vista y jerarquía sin saltos | Cumple |
| `lang="es"`, `header`, `nav`, `main`, `section`, `footer` | Cumple |
| Enlace "saltar al contenido" visible con foco | Cumple |
| Foco visible en enlaces, botones y campos | Cumple |
| Menú móvil con `aria-expanded`, `aria-controls` y cierre con Escape | Cumple |
| Enlace activo con `aria-current="page"` | Cumple |
| Contraste y tamaños de letra legibles | Cumple |
| `prefers-reduced-motion` respetado | Cumple |
| Sin desplazamiento horizontal a 360 px y 1280 px | Cumple |
| Navegación y contenido funcionan sin JavaScript | Cumple |
| Sin librerías externas ni pasos de compilación | Cumple |
| Datos reales, sin proyectos ni experiencia inventados | Cumple |

## 3. Pruebas manuales

- Las tres vistas cargan en local y en GitHub Pages.
- El menú móvil abre, cierra con Escape y se cierra al elegir un enlace.
- Los filtros "Todos", "En curso" y "Próximamente" muestran el contador correcto y el
  estado vacío cuando corresponde.
- Los botones "Copiar correo" y "Copiar número" confirman la acción.
- El formulario rechaza campos vacíos, correos inválidos y mensajes cortos; con datos
  válidos abre la aplicación de correo con asunto y cuerpo preparados.
- El enlace de salto y el foco por teclado funcionan en las tres vistas.
- La página 404 se muestra para rutas inexistentes del sitio.

### Validación automática con Chrome headless (CDP)

- **Fecha:** 2026-12-09.
- **Método:** Chrome headless controlado por el protocolo CDP, sin agregar dependencias
  al proyecto.
- **Resultado:** **17/17 comprobaciones correctas**, sin errores de consola.
- Comprobado:
  - Un solo `<h1>` y navegación con enlace de salto en Inicio.
  - Filtros: contador 2/2, "Próximamente" 1/2, "En curso" 1/2 y `aria-pressed` correcto.
  - Formulario vacío: los tres campos se marcan y el foco va al primero.
  - Correo inválido: `aria-invalid="true"` y mensaje de error en español.
  - Formulario válido y dos botones de copiado presentes.
  - Sin desbordamiento horizontal a 1280 px ni a 360 px en las tres vistas.
  - Menú móvil abre y cierra con Escape.
- **Capturas:** [`docs/capturas/inicio-1280.png`](capturas/inicio-1280.png) y
  [`docs/capturas/inicio-360.png`](capturas/inicio-360.png).

### Validación del HTML publicado

- Validador W3C Nu: **0 mensajes** en `index.html`, `proyectos.html`, `contacto.html` y
  `404.html`.
- Enlace de comprobación: https://validator.w3.org/nu/

## 4. Despliegue

- Plataforma: GitHub Pages.
- Rama: `main`, carpeta `/` (raíz).
- URL: https://apolinarcayo007-create.github.io/programacion-Agentica/
- Estado: **publicado y verificado el 2026-12-09**.
- Las tres vistas responden con los cambios y la validación W3C no reporta mensajes.

## 5. Commits progresivos

El repositorio conserva un historial de avances pequeños con mensajes descriptivos en
español (vistas, estilos, accesibilidad, metadatos, 404, configuración del agente, MCP y
skill). Cada commit corresponde a un cambio verificable del portafolio.
