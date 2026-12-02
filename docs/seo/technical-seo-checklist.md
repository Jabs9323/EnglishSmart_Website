# Lista técnica aplicada

- HTML generado para todas las rutas; un H1 y títulos únicos probados.
- Canonical/OG/Twitter dependen de SITE_URL. No se añade hreflang al no existir traducción completa.
- Demo: noindex,nofollow por HTML; robots permite lectura. _headers es orientativo y GitHub Pages no lo aplica.
- Producción: exige SITE_ENV=production y SITE_URL; páginas de evaluación, 404 y Student Zone siguen noindex. Sitemap excluye privadas.
- JSON-LD sintácticamente probado; Article sin autor/reviewer/ratings inventados.
- WebP, dimensiones, lazy loading, fuentes locales TrueType (extensión heredada .woff2) y reducción de movimiento.
- Buscador sin servicio externo; índice JSON y HTML inicial disponible sin JS.
- No se instalaron trackers. El dominio institucional no se modificó.

Pendiente antes de migración: avisos y consentimientos institucionales, CRM, acceso seguro, hosting, redirect 301 del dominio oficial, validación Rich Results/Schema.org externa, revisión académica y medición de campo.
