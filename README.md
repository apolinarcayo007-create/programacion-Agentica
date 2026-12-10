# Portafolio web de Apolinar Cayo

Portafolio personal de un estudiante de primer año del ITEC, hecho con **HTML5, CSS3 y
JavaScript puro**. Tiene tres vistas (inicio, proyectos y contacto), diseño responsive,
modo de navegación accesible e interactividad real sin librerías externas.

**Sitio publicado:** https://apolinarcayo007-create.github.io/programacion-Agentica/

**Repositorio:** https://github.com/apolinarcayo007-create/programacion-Agentica

## Vistas y funcionalidades

| Vista | Archivo | Qué incluye |
| --- | --- | --- |
| Inicio | `index.html` | Presentación, sobre mí, habilidades y formación |
| Proyectos | `proyectos.html` | Trabajos académicos con filtro por estado y contador en vivo |
| Contacto | `contacto.html` | Datos reales, botones para copiar y formulario con validación |

Interactividad implementada con JavaScript nativo:

- Menú móvil accesible (`aria-expanded`, cierre con Escape y clic fuera).
- Enlace activo marcado con `aria-current="page"`.
- Filtros de proyectos con `aria-pressed`, contador `aria-live` y estado vacío.
- Botones para copiar correo y celular (Clipboard API con respaldo).
- Formulario de contacto con validación en español que prepara un `mailto:` sin guardar
  datos en el servidor.
- Año del pie de página actualizado automáticamente.

## Estructura del repositorio

```text
/
├── AGENT.md                          # Rol, stack, reglas y comandos del agente
├── README.md                         # Este archivo
├── opencode.json                     # MCP configurado para OpenCode
├── .mcp.json                         # MCP configurado para otros clientes
├── .gitignore                        # Sin node_modules ni .env
├── index.html                        # Vista 1
├── proyectos.html                    # Vista 2
├── contacto.html                     # Vista 3
├── 404.html                          # Página de error personalizada
├── robots.txt
├── sitemap.xml
├── css/styles.css                    # Único archivo de estilos
├── js/main.js                        # Toda la interacción
├── img/                              # Favicon y recursos propios
├── docs/
│   ├── EVIDENCIAS.md                 # Evidencia de MCP, skill, pruebas y deploy
│   └── capturas/                     # Capturas a 1280 px y 360 px
└── .opencode/skills/portafolio-web/SKILL.md
```

## Tecnologías y decisiones

- **HTML5 semántico**: `header`, `nav`, `main`, `section`, `article`, `footer`; un solo
  `<h1>` por vista y jerarquía de títulos sin saltos.
- **CSS3 puro**: variables, `clamp()`, `grid`, `flex`, tema oscuro y breakpoint en 760 px.
- **JavaScript ES6+ sin dependencias**: módulo IIFE, sin `innerHTML` con datos del usuario.
- **Accesibilidad**: enlace "saltar al contenido", foco visible, etiquetas ARIA, regiones
  `aria-live`, navegación por teclado y respeto a `prefers-reduced-motion`.
- **Sin build**: no hay `npm install` obligatorio ni paso de compilación.
- **GitHub Pages**: publicación automática desde la rama `main`.

## MCP conectado y tarea resuelta

El proyecto integra **Context7** como servidor MCP remoto:

- Configuración: `opencode.json` → `mcp.context7` y `.mcp.json`.
- Endpoint: `https://mcp.context7.com/mcp`.
- Herramientas usadas: `resolve-library-id` y `query-docs`.
- Consulta: documentación actual de **MDN Web Docs** (`/mdn/content`) sobre HTML
  semántico, etiquetas ARIA, navegación por teclado y regiones vivas.
- Tarea que resolvió: fundamentar las mejoras de accesibilidad del menú, los filtros de
  proyectos y el formulario de contacto (etiquetas únicas, `aria-pressed`, `aria-live` y
  mensajes de error asociados a cada campo).
- Evidencia completa: [`docs/EVIDENCIAS.md`](docs/EVIDENCIAS.md).

También queda configurado **Playwright MCP** para revisiones visuales en viewports de
360 px y 1280 px.

## Skill configurada

- Nombre: `portafolio-web`.
- Ruta: `.opencode/skills/portafolio-web/SKILL.md`.
- Uso: revisar accesibilidad, responsive, contenido real y despliegue antes de cada commit
  y antes de publicar.
- Evidencia: checklist aplicada y registrada en `docs/EVIDENCIAS.md`.

## Calidad verificada

- **17/17 comprobaciones** en Chrome headless a 1280 px y 360 px: filtros, validación del
  formulario, copiado, menú móvil, foco y ausencia de desbordamiento horizontal.
- **0 mensajes** en el validador W3C Nu para las cuatro páginas publicadas.
- Capturas y detalle en [`docs/EVIDENCIAS.md`](docs/EVIDENCIAS.md).

## Cómo ejecutarlo en local

No hay pasos de compilación. Abre `index.html` en el navegador o sirve la carpeta:

```sh
# Opción 1
python -m http.server 8000

# Opción 2
npx serve .
```

Luego entra en `http://localhost:8000`. Las rutas son relativas, así que funcionan igual
en local y en GitHub Pages.

## Despliegue

1. Los avances se guardan con commits descriptivos en español.
2. Se suben a `main` con `git push origin main`.
3. GitHub Pages publica desde **Settings → Pages → Deploy from a branch → main → / (root)**.
4. Verificar las tres URLs:
   - https://apolinarcayo007-create.github.io/programacion-Agentica/
   - https://apolinarcayo007-create.github.io/programacion-Agentica/proyectos.html
   - https://apolinarcayo007-create.github.io/programacion-Agentica/contacto.html

## Contenido

Solo se usan datos reales de `AGENT.md`: nombre, ubicación, celular y correo. No se
inventan proyectos, certificados ni experiencia. Las secciones de proyectos se completarán
con información real del estudiante.

## Contacto

- Correo: apolinarcayo@gmail.com
- Celular: 73468281
- Ubicación: Chuquisaca, Bolivia
