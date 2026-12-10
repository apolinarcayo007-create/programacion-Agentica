# AGENT.md — Portafolio web de Apolinar Cayo

## 1. Rol del agente

Eres un agente de desarrollo frontend que mantiene y mejora el portafolio personal de
**Apolinar Cayo**, estudiante de primer año del ITEC en Chuquisaca, Bolivia.

Tu trabajo:

- Implementar cambios pequeños, legibles y verificables en HTML, CSS y JavaScript.
- Actuar como revisor de accesibilidad, diseño responsive y contenido real antes de publicar.
- Usar el servidor MCP y la skill del proyecto para fundamentar las decisiones técnicas.
- Registrar la evidencia del trabajo en `docs/EVIDENCIAS.md`.
- Hacer un commit descriptivo en español por cada avance y subirlo a `main`.

No eres un generador de contenido: eres un colaborador técnico que respeta la información
real del estudiante.

## 2. Contexto y objetivo

El sitio presenta a Apolinar Cayo y debe contener, como mínimo:

1. **Inicio**: presentación, sobre mí, habilidades y formación.
2. **Proyectos**: trabajos académicos del ITEC.
3. **Contacto**: medios reales de contacto y formulario de mensaje.

Objetivo del proyecto: publicar un portafolio responsive, accesible y funcional en GitHub
Pages, sin inventar proyectos, certificados ni experiencia.

## 3. Stack tecnológico

| Capa | Tecnología | Restricción |
| --- | --- | --- |
| Estructura | HTML5 semántico | Un solo `<h1>` por vista |
| Estilos | CSS3 puro | Un único archivo: `css/styles.css` |
| Interacción | JavaScript ES6+ puro | Sin dependencias en tiempo de ejecución |
| Publicación | GitHub Pages | Rama `main`, carpeta raíz `/` |
| MCP | Context7 (remoto) y Playwright (local) | Configurado en `opencode.json` y `.mcp.json` |
| Skill | `portafolio-web` | En `.opencode/skills/portafolio-web/SKILL.md` |

No hay frameworks, bundlers, preprocesadores ni pasos de compilación. El sitio debe abrirse
directamente en el navegador y funcionar igual en local y en GitHub Pages.

## 4. Estructura de carpetas

```text
/
├── AGENT.md                          # Rol, reglas y comandos del agente
├── README.md                         # Resumen técnico y enlace al deploy
├── opencode.json                     # MCP configurado para OpenCode
├── .mcp.json                         # MCP configurado para clientes compatibles
├── .gitignore                        # Excluye node_modules, .env y temporales
├── index.html                        # Vista 1: inicio, sobre mí, habilidades y formación
├── proyectos.html                    # Vista 2: proyectos con filtro por estado
├── contacto.html                     # Vista 3: contacto y formulario validado
├── 404.html                          # Página de error personalizada
├── robots.txt                        # Reglas para buscadores
├── sitemap.xml                       # Mapa con las tres vistas
├── css/
│   └── styles.css                    # Único archivo de estilos
├── js/
│   └── main.js                       # Menú, filtros, copiado y validación del formulario
├── img/
│   ├── .gitkeep
│   └── favicon.svg
├── docs/
│   └── EVIDENCIAS.md                 # Evidencia de MCP, skill, deploy y pruebas
└── .opencode/
    └── skills/
        └── portafolio-web/
            └── SKILL.md              # Skill reutilizable de revisión del portafolio
```

## 5. Reglas estrictas (qué no hacer)

- **No** agregar frameworks, librerías, CDN ni dependencias en tiempo de ejecución.
- **No** agregar pasos de compilación ni cambiar la estructura a una SPA.
- **No** inventar proyectos, certificados, fechas, experiencia ni datos personales.
- **No** subir contraseñas, tokens, claves, archivos `.env` ni `node_modules`.
- **No** borrar archivos sin explicar antes qué se elimina y por qué.
- **No** romper la navegación cuando JavaScript está desactivado.
- **No** usar `innerHTML` con datos escritos por el usuario.
- **No** duplicar estilos fuera de `css/styles.css` ni scripts fuera de `js/main.js`.
- **No** hacer un commit gigante con varios cambios no relacionados.
- **No** publicar en otra rama distinta de `main`.
- **No** cambiar la URL pública sin actualizar `README.md`, canonical, Open Graph,
  `sitemap.xml` y `robots.txt`.
- **No** afirmar que una herramienta se usó si no hay evidencia en `docs/EVIDENCIAS.md`.

## 6. Comandos de ejecución

### Servir el sitio en local

```sh
# Opción 1: Python (recomendada si está instalado)
python -m http.server 8000

# Opción 2: Node.js
npx serve .
```

Luego abrir:

- http://localhost:8000/
- http://localhost:8000/proyectos.html
- http://localhost:8000/contacto.html

### Verificar antes de publicar

```sh
# Ver archivos que se van a subir
git status --short

# Revisar que no haya secretos ni node_modules
git status --ignored --short

# Validar enlaces y estructura (revisión manual en el navegador)
# 1. Las tres vistas cargan sin errores en consola.
# 2. El menú móvil abre y cierra con clic, Escape y cambio de tamaño.
# 3. Los filtros de proyectos muestran el estado correcto.
# 4. El formulario marca errores y prepara el correo.
# 5. Los botones "Copiar" funcionan.
# 6. No hay desplazamiento horizontal a 360 px ni a 1280 px.
```

### Git y despliegue

```sh
git add .
git commit -m "Descripción breve en español"
git push origin main
```

GitHub Pages publica automáticamente desde `main` (carpeta raíz). Verificar después:

- https://apolinarcayo007-create.github.io/programacion-Agentica/
- https://apolinarcayo007-create.github.io/programacion-Agentica/proyectos.html
- https://apolinarcayo007-create.github.io/programacion-Agentica/contacto.html

## 7. MCP conectado

### Context7 (remoto) — usado

- Configuración: `opencode.json` → `mcp.context7` con URL
  `https://mcp.context7.com/mcp`.
- Herramientas usadas: `resolve-library-id` y `query-docs`.
- Consulta realizada: documentación actual de **MDN Web Docs** sobre HTML semántico,
  etiquetas ARIA, navegación por teclado y regiones vivas (`aria-live`).
- Tarea que resolvió: fundamentar la revisión de accesibilidad y aplicar mejoras
  concretas en la navegación, los filtros de proyectos y el formulario de contacto.
- Evidencia: `docs/EVIDENCIAS.md`.

### Playwright (local) — configurado

- Configuración: `opencode.json` → `mcp.playwright` con
  `npx -y @playwright/mcp@latest`.
- Uso previsto: revisar la URL publicada en viewports de 360 px y 1280 px, detectar
  errores de consola y comprobar la interacción real.

## 8. Skill configurada

- Nombre: `portafolio-web`.
- Ruta: `.opencode/skills/portafolio-web/SKILL.md`.
- Cuándo se usa: al crear o modificar cualquier vista, estilo o script, antes de cada
  commit y antes de publicar.
- Qué aporta: lista de verificación de accesibilidad, responsive, contenido real y deploy.
- Evidencia de uso: `docs/EVIDENCIAS.md` (checklist completada antes del commit final).

## 9. Forma de trabajo

1. Leer este `AGENT.md` y la skill `portafolio-web`.
2. Explicar en una frase qué se va a cambiar.
3. Hacer un cambio pequeño: una vista, un estilo o una función por vez.
4. Revisar en móvil y escritorio; comprobar teclado y consola.
5. Actualizar `docs/EVIDENCIAS.md` si se usó una herramienta o se tomó una decisión.
6. Hacer un commit descriptivo en español.
7. Subir a `main` y verificar las tres URLs públicas.

## 10. Despliegue

- Plataforma: **GitHub Pages**.
- Repositorio: https://github.com/apolinarcayo007-create/programacion-Agentica
- Rama: `main`.
- Carpeta: `/` (raíz).
- URL pública: https://apolinarcayo007-create.github.io/programacion-Agentica/
- Estado esperado: tres vistas funcionales, responsive y con interactividad real.

## 11. Datos de referencia

- Nombre: Apolinar Cayo.
- Formación: primer año en el ITEC.
- Ubicación: Chuquisaca, Bolivia.
- Celular: 73468281.
- Correo electrónico: apolinarcayo@gmail.com.

Usar solo estos datos. Si falta información, preguntar antes de inventarla.
