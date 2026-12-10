---
name: portafolio-web
description: Revisa, mejora y verifica el portafolio web de Apolinar Cayo (estudiante de primer año del ITEC) antes de cada commit y antes del deploy. Úsala siempre que se cree, modifique, diseñe o mejore index.html, proyectos.html, contacto.html, css/styles.css o js/main.js.
---

# Revisión del portafolio web

## Cuándo usarla
Al crear o cambiar cualquier vista, estilos o script del portafolio; antes de cada commit y antes de publicar en GitHub Pages.

## Paso a paso
1. Lee `AGENT.md` y respeta sus reglas antes de tocar nada.
2. Explica en una frase qué vas a hacer; haz cambios pequeños (una vista o una función por vez).
3. Confirma que las tres vistas (`index.html`, `proyectos.html`, `contacto.html`) cargan y que sus enlaces relativos funcionan.
4. Revisa en vista móvil (unos 360 px) y en escritorio (unos 1280 px): nada se corta ni obliga a deslizar de lado.
5. Explica cada problema encontrado con palabras sencillas, como para un aprendiz.
6. Corrige los problemas, vuelve a revisar y haz un commit descriptivo en español.
7. Registra en `docs/EVIDENCIAS.md` qué se probó y qué herramienta se usó.
8. Antes del deploy confirma que Pages publica desde `main` y comprueba las tres URLs públicas.

## Lista de verificación
### Estructura y accesibilidad
- Un solo `<h1>` por página y títulos en orden (h1, h2, h3), sin saltos.
- Etiquetas semánticas: `header`, `nav`, `main`, `section`, `footer` y `lang="es"`.
- Enlace de "saltar al contenido" visible al recibir el foco.
- Todo `<img>` con `alt` descriptivo; las imágenes decorativas se marcan como `aria-hidden="true"`.
- Foco visible en enlaces y botones (`:focus-visible`); todo se puede usar con teclado.
- Menú móvil con `aria-expanded` y `aria-controls`, y cierre con Escape.
- Enlace activo marcado con `aria-current="page"`.
- Contraste suficiente: texto claro sobre fondo oscuro; tamaños de letra legibles.
- Si hay animaciones, respetar `prefers-reduced-motion`.
- Regiones que cambian en vivo anunciadas con `aria-live` o `role="status"`.

### Interactividad
- Los filtros de proyectos actualizan `aria-pressed`, el contador y el estado vacío.
- El formulario asocia cada error a su campo con `aria-describedby` y `aria-invalid`.
- Los botones de copiado confirman el resultado y tienen respaldo si Clipboard falla.
- Toda la interacción funciona sin JavaScript o degrada de forma comprensible.
- No se usa `innerHTML` con datos del usuario.

### Diseño y código
- Menú de navegación igual en las tres páginas, con los mismos destinos.
- Diseño responsive: sin desplazamiento horizontal en celular; usar `clamp()`, `flex`/`grid` y breakpoints.
- Coherencia visual: mismos colores, tipografías y espaciado en las tres vistas.
- HTML, CSS y JavaScript en archivos separados; un solo archivo de estilos `css/styles.css`.
- Código ordenado, con comentarios breves en español.
- Sin librerías externas ni pasos de compilación: abrir directo en el navegador.

## Contenido (no inventar)
- Sobre mí: solo datos reales del estudiante y metas generales, sin experiencia falsa.
- Habilidades: preguntar cuáles son reales antes de escribirlas; si no se conocen, decir que están en aprendizaje.
- Formación: estudios en el ITEC, sin títulos ni fechas inventadas.
- Proyectos: trabajos académicos del ITEC; sin nombres ni detalles inventados.
- Contacto: solo los medios que aparecen en `AGENT.md` (correo, celular y ubicación).
- Textos en español y en primera persona, con tono de estudiante de primer año.

## Reglas
- No agregues librerías para corregir problemas.
- No elimines archivos sin autorización.
- No subas contraseñas, tokens ni claves al repositorio.
- Nunca inventes proyectos, certificados ni experiencia.

## Resultado esperado
Un portafolio web funcional, organizado, atractivo, accesible y adaptable a diferentes dispositivos, que represente la información real del estudiante.
