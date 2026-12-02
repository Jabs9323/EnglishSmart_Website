> Referencia histórica de V1. Para el estado actual consulta CHANGELOG.md, EDITORIAL.md, seo/ y los resultados V2.

# Inventario de mejoras aplicadas

| Área | Implementación en el producto |
|---|---|
| Inicio | Beneficio del aprendizaje como mensaje principal, fotografía, oferta y CTAs claros |
| Marca | Logotipo recuperado; sistema rojo, azul profundo y superficies claras |
| Navegación | Menú institucional, Student Zone y evaluación; menú móvil con Escape y estado accesible |
| Programas | Exploración por objetivo, páginas detalladas y contacto contextual |
| Metodología y niveles | Explicación del enfoque, nomenclaturas publicadas, pestañas operables por teclado |
| Conversión | Evaluación integrada, contacto en dos pasos y canales institucionales visibles |
| Empresas | Oferta B2B, ejemplo de seguimiento con filtros y exportación CSV |
| Recursos | Búsqueda y filtros por habilidad y nivel de práctica; estado vacío recuperable |
| Blog | Guías de lectura, actividades relacionadas y acceso al contenido institucional existente |
| Aprendizaje | Nueve actividades originales, feedback después de finalizar, reinicio y progreso persistente |
| Audio | Reproductor estable al seleccionar respuestas y al avanzar intervenciones |
| SEO | HTML generado por ruta, H1 único, metadatos únicos, canonical por ambiente, Open Graph, schema, sitemap, robots y 404 |
| Protección del demo | Bloqueo de indexación, sin expedientes reales, sin login simulado, sin rastreadores externos |
| Accesibilidad | Foco visible, formularios etiquetados, fieldsets, radio buttons, estado de controles, enlace de salto y reducción de movimiento |
| Rendimiento | Fotografías WebP, dimensiones declaradas, carga diferida y fuentes locales |

Las estadísticas del dashboard empresarial son ficticias y están marcadas en su propia vista. Los resultados de aprendizaje reflejan únicamente la actividad local del perfil ficticio.

## Eventos preparados

El sitio emite `CustomEvent('englishsmart:measure')` y mantiene un buffer `window.englishSmartEvents` en memoria por página. No hay envío a terceros.

| Evento | Propiedades de demostración |
|---|---|
| `cta_click` | Etiqueta y ruta |
| `course_view` | Programa consultado |
| `course_goal_selected` | Objetivo seleccionado |
| `assessment_started` | Inicio del test |
| `assessment_completed` | Aciertos y número de preguntas |
| `learning_activity_opened` | Actividad |
| `learning_activity_completed` | Actividad, aciertos y preguntas |
| `contact_demo_started` | Objetivo de ejemplo |
| `contact_demo_completed` | Objetivo de ejemplo, sin datos personales |
| `whatsapp_click` | Ruta de origen |

## Conexión futura con CRM

El formulario actual no crea un prospecto. Una implementación productiva requeriría un endpoint autenticado del servidor, validación, consentimiento aprobado, deduplicación, protección contra abuso y reglas de asignación comercial. Las credenciales del CRM deben permanecer en el servidor. No conectar el demo directamente a una cuenta real ni reutilizar claves del repositorio de referencia.
