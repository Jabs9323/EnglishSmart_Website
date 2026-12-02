# EnglishSmart Website V2

Evolución incremental: refinamiento visual, centro de aprendizaje y crecimiento orgánico.

- [Demostración](https://jabs9323.github.io/EnglishSmart_Website/)
- [EnglishSmart Aprende](https://jabs9323.github.io/EnglishSmart_Website/aprende/)
- Rama: `feature/premium-growth-content-hub`

## Experiencia

52 páginas estáticas. Se conservan las 30 rutas originales, cuatro programas, evaluación de ocho preguntas, nueve actividades educativas, tres audios originales, dashboard empresarial y progreso local.

V2 incorpora 15 guías con ejemplos bilingües y quizzes dentro del artículo, ocho pilares, búsqueda entre 29 recursos, filtros, favoritos, historial de lectura, metas semanales, recomendador de cursos y menús accesibles. Los cuatro artículos originales se amplían en sus mismas URLs.

El dashboard comparte 48 colaboradores ficticios entre filtros de departamento y periodo, distribución por nivel, métricas, tabla y exportación CSV.

## Ejecutar

Node.js 20 o posterior. No requiere instalar dependencias para generar o servir el sitio.

- `npm run dev`: construir y abrir servidor en http://127.0.0.1:4180/.
- `npm run build`: generar dist/.
- `npm test`: nueve comprobaciones estructurales.
- `node portable.mjs`: regenerar EnglishSmart_Website.html junto a la carpeta del proyecto; incluye las 52 vistas y recursos sin servidor.
- Iniciar-EnglishSmart.cmd: acceso local en Windows.

## Publicar

GitHub Actions → Publicar demostración EnglishSmart → Run workflow → elegir la rama que se quiere publicar. El workflow configura SITE_ENV=demo y SITE_URL con el repositorio. Comprueba su resultado antes de compartir.

La protección del entorno github-pages permite publicar desde main. Integra la rama V2 y ejecuta el workflow en main; no cambies esa protección para publicar ramas de trabajo. La versión anterior permanece en el historial y la rama V2 se conserva. El dominio englishsmart.com.mx no se modifica.

## Ambientes y SEO

Demo: todas las páginas contienen noindex,nofollow. robots.txt permite el rastreo para que los buscadores puedan leer esa instrucción. GitHub Pages no aplica _headers; la protección del demo depende de las etiquetas HTML.

Producción futura: SITE_ENV=production exige SITE_URL con el dominio aprobado. Evaluación, 404 y Student Zone mantienen noindex. Canonical, OG y sitemap usan la misma configuración. Se necesita aprobación institucional, privacidad, integración real de formularios, hosting y plan de migración antes de operar en el dominio oficial.

## Pruebas y evidencias

Las suites tests/browser.mjs y tests/growth-browser.mjs utilizan Playwright. PLAYWRIGHT_MODULE, CHROME_PATH y AXE_CORE_PATH permiten indicar herramientas disponibles. SKIP_SCREENSHOTS=1 evita regenerar capturas en repeticiones. No se incluyen herramientas de pruebas en el sitio público.

Resultados: docs/browser-results.json, docs/growth-browser-results.json, docs/environment-test-results.json y docs/growth-performance-results.json. Capturas locales: docs/screenshots/, docs/v2-screenshots/ y docs/v1-baseline/. El paquete local incluye las capturas; no son necesarias para el despliegue.

## Contenido y arquitectura

- src/content.mjs: catálogo estructurado y validación.
- src/learning.mjs: plantillas editoriales, pilares, podcast y recomendador.
- src/pages.mjs: páginas anteriores conservadas y ampliadas.
- src/hub.js: interacciones de aprendizaje.
- docs/EDITORIAL.md: publicar nuevas guías sin crear plantillas por página.
- docs/ARQUITECTURA-V2.md: estructura, persistencia y riesgos.
- docs/seo/: fuentes, investigación cualitativa, inventario, mapping y calendario de seis meses.
- docs/VALIDACION-INSTITUCIONAL.md: información pendiente.
- CHANGELOG.md: alcance y validación.

## Límites

No hay autenticación, sincronización, expediente académico ni backend. El formulario no envía solicitudes ni guarda contactos. Resultados y recomendaciones son orientativos. Favoritos y progreso se guardan solo en el navegador y se eliminan desde privacidad o Student Zone.

Sin rastreadores: los eventos del demo permanecen en memoria. No hay autores, revisores, volúmenes de búsqueda, rankings ni métricas comerciales inventados. El contenido requiere revisión institucional. No se verificaron catálogo de episodios, feed ni permisos de podcast: se enlaza su presentación y se ofrecen audios propios, identificados por separado.

Fotografías de Unsplash como referencia, sin representar docentes o alumnos reales. Las fuentes heredadas tienen extensión .woff2 pero bytes TrueType y se declaran con su formato real. Procedencia y licencias: docs/FUENTES-Y-CONTENIDO.md.

