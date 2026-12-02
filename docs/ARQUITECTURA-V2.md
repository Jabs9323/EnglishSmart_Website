# Base y evolución

El proyecto conserva Node ESM + HTML estático + CSS + JavaScript. No tiene framework ni dependencias runtime que instalar. src/pages.mjs conserva renderOriginalPage y envuelve la salida para mejoras incrementales. src/learning.mjs genera las nuevas experiencias; src/content.mjs contiene el catálogo; src/hub.js administra interacciones; src/growth.css extiende los estilos.

52 rutas, incluidas las 30 originales: cuatro programas, cuatro URLs originales de blog, nueve actividades, evaluación, Student Zone, contacto y páginas institucionales. Se añadieron hub, ocho pilares, once guías en rutas nuevas, podcast y asesor de cursos. No hay rutas de filtros indexables. build.mjs genera HTML, búsqueda JSON y metadatos por ambiente. portable.mjs integra contenido y recursos en el archivo sin conexión.

Riesgos principales: listeners tras navegación portable, rutas relativas en GitHub Pages, audio durante selección de respuestas, dos esquemas de persistencia y menú por teclado. Se prueban regresiones y nuevos recorridos. Referencia visual y resultados V1: docs/v1-baseline.
