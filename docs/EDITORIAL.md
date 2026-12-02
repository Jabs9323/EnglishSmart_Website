# Publicar contenido

1. Añade un registro lesson() en src/content.mjs con título, slug único, cluster, niveles orientativos, habilidades, objetivo, resumen, secciones, ejemplos y preguntas con explicación. Selecciona relatedActivities reales y relatedCourse.
2. Usa un autor y revisor solo con datos y autorización reales. Las fechas son las de publicación de esta edición, no fechas heredadas inventadas. La revisión institucional permanece pendiente hasta aprobación efectiva.
3. Relaciona la guía desde un cluster y al menos otra guía. El catálogo, búsqueda, HTML y sitemap se generan automáticamente; no crees plantillas por artículo.
4. Ejecuta npm run build y npm test. Revisa teclado, móvil, contenido y actividades. Ejecuta la prueba de navegador con Playwright cuando esté disponible.
5. Revisa docs/seo/keyword-mapping.csv y evita duplicar una intención. Una modificación con cambio de URL necesita un plan de redirección.
6. Publica la rama aprobada mediante el workflow manual en GitHub Actions; nunca uses SITE_ENV=production con el dominio demo.

Arquitectura: registros JS estructurados y validados, sin CMS remoto ni migración de stack. Estado local: englishsmart-website-progress conserva resultados V1; englishsmart-learning-v2 guarda favoritos, últimas guías, lectura, quizzes y meta. No hay autenticación ni expediente académico.
