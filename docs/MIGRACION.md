> Referencia histórica de V1. Para el estado actual consulta CHANGELOG.md, EDITORIAL.md, seo/ y los resultados V2.

# Preparación para producción

Esta entrega es independiente. No modifica el sitio oficial ni el repositorio EnglishSmart_Demo. El archivo HTML independiente sirve para presentar y explorar; la versión modular generada en `dist/` es la base para un sitio con rutas completas.

## Antes del lanzamiento

1. Validar marca, contenidos, oferta, contacto y condiciones comerciales con EnglishSmart.
2. Incorporar aviso de privacidad institucional y condiciones aprobadas. El texto del demo no los sustituye.
3. Sustituir o autorizar fotografías, docentes y testimonios para el sitio final.
4. Revisar académicamente preguntas, feedback, voz sintética y criterios de evaluación. La prueba breve no certifica nivel.
5. Auditar las URL existentes, canonical, redirecciones, indexación y contenido del blog. El dominio no pudo rastrearse directamente en esta sesión.
6. Validar la matriz de `REDIRECCIONES.csv`. Mantener artículos y mapear cada URL por separado. No activar redirecciones masivas sin comprobar equivalencia.
7. Probar dominio de preproducción, HTTPS, formularios y medición con datos autorizados.
8. Preparar un plan de respaldo y reversión, y obtener autorización de publicación.

## Servicios que requieren backend

- Autenticación real y permisos de alumnos, docentes y empresas.
- Resultados entre dispositivos, historial completo de intentos y expedientes.
- CRM, seguimiento comercial y envío de solicitudes.
- Inscripción, disponibilidad y cobros.
- Panel docente y administración de contenido académico.
- Medición de producto, integraciones, notificaciones y consentimiento.

## SEO y despliegue

El build de demostración usa canonical del ambiente y bloquea indexación. `SITE_ENV=production` y `SITE_URL` separan la configuración productiva. Se genera schema de organización únicamente en las páginas públicas productivas; no se inventan calificaciones, acreditaciones ni estadísticas.

Los enlaces y activos usan rutas relativas para funcionar en un subdirectorio de GitHub Pages. Configurar `SITE_URL` con ese subdirectorio también corrige canonical, Open Graph y sitemap. El archivo `404.html` utiliza el prefijo del ambiente para mantener navegación y recursos al recibir una URL inexistente.

El flujo de GitHub Actions incluido se ejecuta manualmente y genera el ambiente de demostración. Para producción debe existir una decisión de lanzamiento y una configuración del dominio final. No se ejecutó ningún despliegue durante esta entrega.

## Límites del prototipo

No hay autenticación ni pagos. La meta del perfil ficticio consiste en completar las nueve actividades; no se reinicia por calendario. El historial conserva el último resultado por actividad. No se evalúa producción oral. El audio musical es una pieza hablada con acompañamiento original, con seguimiento temporal por bloques; no tiene alineación fonética palabra por palabra.

Los textos de Dangerous Job y What does he do? son ejercicios nuevos de lectura y comprensión. La conversación con audio es At the airport. El contenido completo del repositorio de referencia no se importó porque incluye dependencias externas y materiales cuya autorización productiva requiere revisión.
