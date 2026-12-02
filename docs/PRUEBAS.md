> Referencia histórica de V1. Para el estado actual consulta CHANGELOG.md, EDITORIAL.md, seo/ y los resultados V2.

# Resultados de control de calidad

Fecha: **1 de diciembre de 2026, America/Mexico_City**. Los JSON automáticos registran su hora en UTC.

## Cobertura funcional y visual

- **30 rutas × 6 resoluciones**: 360×800, 390×844, 768×1024, 1024×900, 1366×900 y 1920×1080.
- Sin desbordamientos horizontales, imágenes rotas ni errores JavaScript en la revisión de las rutas.
- Capturas de todas las rutas en escritorio y móvil, además de la portada en los seis tamaños.
- Inspección visual de las 30 composiciones y revisión de vistas completas de inicio, empresas y actividades en móvil.
- Evaluación completa de ocho preguntas: validación, progreso, navegación, comprensión auditiva y resultado correcto.
- Nueve actividades completadas con respuestas, feedback y guardado local.
- Audio verificado durante la selección de respuestas; continúa sin reinicio involuntario.
- Progreso e historial conservados después de navegar y recargar.
- Formulario de contacto en dos pasos, sin datos personales ni envío.
- Explorador de cursos, filtros y búsqueda de recursos, estado vacío, buscador del blog, pestañas de niveles por teclado y menú móvil.
- Dashboard empresarial con filtro funcional y exportación CSV de datos ficticios.
- Página 404 con estado HTTP 404 y recursos propios.
- Cancelación y confirmación del reinicio de progreso, reinicio de ejercicio y preguntas frecuentes desplegables.

## Accesibilidad automática

Se ejecutó **axe-core 4.14.1** sobre las 30 rutas con las reglas de WCAG 2 A/AA y WCAG 2.1 A/AA disponibles en esa herramienta. Tras corregir contraste y nombre accesible del enlace flotante, la revisión final no reportó violaciones en esas rutas.

Se revisaron adicionalmente cuatro estados dinámicos: pregunta de evaluación, resultado de actividad, segundo paso del formulario y diálogo de reinicio. Tampoco se detectaron violaciones en la comprobación final de esos estados.

Este resultado no acredita cumplimiento completo de WCAG. Quedan pendientes revisión humana con lectores de pantalla, navegación asistida en distintos sistemas y comprobación en Firefox/Safari y dispositivos físicos.

## SEO y estructura

Cinco pruebas estructurales aprobadas con Node Test Runner. Verifican HTML por ruta, H1 único, títulos y descripciones únicos, canonical, metadatos sociales, schema, enlaces/activos locales, sitemap, 404, bloqueo de indexación y coherencia de preguntas y enlaces editoriales. No se realizó un análisis de posiciones, tráfico o indexación real.

## Medición de carga

Se realizaron tres muestras en Chromium sobre el servidor local, con viewport de 390×844, CPU ralentizada 4 veces, caché desactivada, latencia de 100 ms y descarga configurada en 200,000 bytes/s.

| Métrica | Resultado observado |
|---|---|
| LCP | 2.128 s, 2.120 s y 2.076 s; mediana 2.120 s |
| CLS | Aproximadamente 0.00033 en las tres muestras |
| Transferencia registrada | Aproximadamente 760 KB en cada muestra |

Son **mediciones de laboratorio local**, no resultados Lighthouse ni datos de campo. La infraestructura final, red, caché y contenido productivo pueden cambiar esos resultados. No se midió INP de usuarios reales. El objetivo de Lighthouse móvil 90+ se mantiene pendiente de una medición específica; no se asignó una puntuación inventada.

## Archivo independiente

Se abrió mediante `file://` y se probaron navegación de cursos, evaluación progresiva, rutas con parámetros y contacto empresarial. El audio incrustado funciona mientras se seleccionan respuestas. No se observaron solicitudes externas al explorar esas funciones del archivo independiente.

Los enlaces a WhatsApp, correo, teléfono, mapas, artículos institucionales y YouTube abren servicios externos únicamente cuando el visitante los elige. No se enviaron mensajes ni formularios institucionales durante las pruebas.

## Evidencia incluida

- `browser-results.json`: 20 comprobaciones funcionales, errores, accesibilidad y resolución.
- `layout-results.json`: revisión de las rutas, imágenes y desbordamientos.
- `state-results.json`: estados dinámicos y comprobaciones adicionales.
- `portable-results.json`: archivo independiente.
- `performance-results.json`: condiciones y resultados crudos de la medición local.
- `structural-test-results.txt`: salida de las cinco pruebas estructurales.
- `screenshots/`: capturas del sitio rediseñado.

Las fotografías de referencia y los gráficos ficticios se identifican en las páginas correspondientes. Las capturas no se presentan como evidencia visual del sitio oficial actual.
