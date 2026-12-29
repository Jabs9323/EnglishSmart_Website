# EnglishSmart ONE V11

Rediseño institucional y centro de aprendizaje de EnglishSmart. Evolución incremental de V9.1, no sustitución del sitio institucional.

- [Demostración](https://jabs9323.github.io/EnglishSmart_Website/)
- [EnglishSmart Aprende](https://jabs9323.github.io/EnglishSmart_Website/aprende/)
- [Práctica y progreso](https://jabs9323.github.io/EnglishSmart_Website/aprende/#practica)
- [Podcast](https://jabs9323.github.io/EnglishSmart_Website/aprende/podcast/)
- Rama publicada: `main`. Punto de restauración V9.1: `0c426f7b041890534528fc461fb2093d4fd59407`.

## V10: experiencia y alcance

52 rutas estáticas. Inicio con cuatro programas, metodología canadiense explicada visualmente, testimonios antes del contenido editorial, trayectoria, convenios compactos, Aprende y tres episodios recientes del podcast; los cinco episodios verificados siguen en el catálogo. Reproductor bajo demanda en un diálogo accesible, sin ampliar las tarjetas. Se conserva la evaluación, las nueve actividades integradas en EnglishSmart Aprende, guías, búsqueda, favoritos, recomendador, progreso local, enlaces y audios de V9.

Convenios ofrece información personalizada por WhatsApp sin selector público de empresa ni detalles de tarifas especiales; la página interior conserva las opciones de estudio para colaboradores. La capacitación contratada por organizaciones tiene su propio apartado público en /empresas/. Las redes sociales y el podcast permanecen en el footer, sin repetir English in Action. La ruta /empresas/ sigue como compatibilidad, sin dashboard público. No se inventan precios, edades, resultados comerciales ni información docente.

## Ejecutar y comprobar

Node.js 20 o posterior, sin dependencias para generar o servir el sitio.

- `npm run dev`: construir y servir en http://127.0.0.1:4180/.
- `npm run build`: generar dist/.
- `npm test`: ejecutar las pruebas de contenido, rutas, versiones y regresión.
- `node portable.mjs`: generar la vista HTML portátil a partir de dist/ (previsualización local; los servicios externos requieren conexión).
- `tests/browser.mjs` y `tests/growth-browser.mjs`: pruebas con Playwright. PLAYWRIGHT_MODULE, CHROME_PATH y AXE_CORE_PATH permiten especificar herramientas; SKIP_SCREENSHOTS=1 evita capturas.

## Publicación y ambientes

El workflow **Publicar demostración EnglishSmart** se ejecuta al actualizar main o manualmente. Genera dist/, ejecuta pruebas, publica en GitHub Pages y comprueba version.json contra el SHA publicado. Consultar las evidencias de navegador en Actions. El dominio englishsmart.com.mx no se modifica.

La demostración mantiene noindex,nofollow; robots.txt permite que los buscadores lean esa instrucción. GitHub Pages no aplica _headers. La futura producción requiere SITE_ENV=production y SITE_URL con el dominio aprobado. Canonical, OG y sitemap comparten configuración; Las rutas antiguas de Student Zone, evaluación y 404 conservan noindex. La URL antigua de Student Zone redirige a Aprende; las URL de las actividades permanecen por compatibilidad.

## Arquitectura

- src/pages.mjs: páginas y composición del inicio.
- src/v3.mjs, src/v3.css, src/v3-client.js: componentes institucionales, tarjetas, convenios y reproductor.
- src/data.mjs, src/content.mjs: catálogo de programas, actividades y contenido validado.
- src/learning.mjs, src/hub.js: centro de aprendizaje y recursos.
- src/app.js: evaluación, progreso local, navegación y contacto.
- docs/EDITORIAL.md, docs/ARQUITECTURA-V2.md, docs/seo/: documentación de contenido, arquitectura y migración.
- docs/VALIDACION-INSTITUCIONAL.md y docs/FUENTES-Y-CONTENIDO.md: validaciones y fuentes.
- CHANGELOG.md: historial.

## Límites y preparación institucional

No existe autenticación, sincronización, expediente académico ni backend. El contacto prepara un mensaje para WhatsApp que la persona puede revisar antes de enviarlo. Los resultados y recomendaciones son orientativos; favoritos y progreso se conservan únicamente en el navegador. No se inventan autores, revisores, rankings, métricas comerciales ni volúmenes de búsqueda. Los videos son enlaces/incrustaciones de YouTube, sin copiar sus archivos. Las fotografías de referencia no representan necesariamente a personal ni alumnos de EnglishSmart.

Antes de operar en el dominio oficial: aprobación institucional de contenidos, derechos de imágenes y logos, revisión del audio, política de privacidad y tratamiento de datos, validación de servicios externos, accesibilidad con usuarios reales, hosting y plan SEO de migración.
