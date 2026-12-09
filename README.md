# Portafolio web de Apolinar Cayo

Portafolio personal de un estudiante de primer año del ITEC, hecho con HTML5, CSS y JavaScript puro. Tiene tres vistas: inicio, proyectos y contacto.

**URL pública:** https://apolinarcayo007-create.github.io/programacion-Agentica/

## Qué contiene

- **Inicio** (`index.html`): presentación, sobre mí, habilidades y formación.
- **Proyectos** (`proyectos.html`): trabajos académicos del ITEC.
- **Contacto** (`contacto.html`): correo, celular y ubicación.

## Estructura del repositorio

```text
/
├── AGENT.md                          # Reglas y datos de referencia
├── README.md                         # Este archivo
├── index.html                        # Vista 1: inicio, sobre mí, habilidades y formación
├── proyectos.html                    # Vista 2: proyectos
├── contacto.html                     # Vista 3: contacto
├── 404.html                          # Página de error personalizada
├── robots.txt                        # Reglas para buscadores
├── sitemap.xml                       # Mapa con las tres vistas
├── css/styles.css                    # Único archivo de estilos
├── js/main.js                        # Menú móvil, enlace activo y año del footer
├── img/                              # Carpeta para imágenes propias
└── .opencode/skills/revision-accesibilidad/SKILL.md  # Skill de revisión
```

## Cómo verlo

No hay pasos de compilación. Abre `index.html` directamente en el navegador, o sirve la carpeta con un servidor estático local:

```sh
python -m http.server 8000
```

Después entra en `http://localhost:8000`. Las rutas de los archivos son relativas, así que funciona igual en local y en GitHub Pages.

## Tecnologías y decisiones

- HTML5 semántico, un solo `<h1>` por página y navegación accesible con teclado.
- Un único archivo de estilos, `css/styles.css`, con diseño responsive y tema oscuro.
- JavaScript sin dependencias para el menú móvil y pequeños detalles de interfaz.
- Sin librerías externas y sin herramientas de build.
- Los textos están en español y en primera persona.

## Despliegue

1. Cada avance se guarda con un commit descriptivo en español y se sube a la rama `main`.
2. En GitHub, entra en **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y la carpeta **/(root)**, y guarda.
3. Verifica que carguen las tres vistas y que los enlaces funcionen:
   - `/`
   - `/proyectos.html`
   - `/contacto.html`

## Contenido

El sitio usa solo datos reales: nombre, ubicación, celular y correo de `AGENT.md`. Las secciones de habilidades y proyectos se completarán con información real del estudiante; no se inventan proyectos, certificados ni experiencia.

## Contacto

- Correo: apolinarcayo@gmail.com
- Celular: 73468281
- Ubicación: Chuquisaca, Bolivia
