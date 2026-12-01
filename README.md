# EnglishSmart · Website Redesign

Sitio institucional de demostración, desarrollado el **1 de diciembre de 2026**. Incluye inicio comercial, páginas interiores, evaluación integrada, recursos y Student Zone. La propuesta anterior se conserva por separado; su contenido de consultoría no aparece en la navegación pública.

## Abrir sin instalar nada

Abre con doble clic **EnglishSmart_Website.html**, incluido junto a esta carpeta. Las 30 vistas, fotografías, tipografías y audios están integrados. Funciona sin conexión para explorar el demo. Los canales externos requieren internet. La navegación de esta versión usa rutas con `#`; el build modular utiliza las rutas institucionales completas.

El progreso se guarda en el navegador cuando este permite LocalStorage. No existe login ni sincronización de cuentas. No introduzcas datos personales: el formulario solo utiliza preferencias de ejemplo y no envía solicitudes.

## Ejecutar y editar el sitio modular

Requiere **Node.js 20 o posterior**. No necesita instalar paquetes para compilar o ejecutar.

```powershell
node build.mjs
node server.mjs
```

Abre **http://127.0.0.1:4180/**. En Windows también puedes usar `Iniciar-EnglishSmart.cmd`. Mantén la ventana del servidor abierta; Ctrl+C lo detiene. Si el puerto está ocupado, define `$env:PORT=4181` antes de ejecutar y abre ese puerto.

Después de editar, ejecuta `node build.mjs` y recarga. Para regenerar el archivo independiente, ejecuta `node portable.mjs`; se escribe junto a la carpeta del proyecto.

## Qué incluye

- Inicio con cursos por objetivo, metodología, niveles, actividades, orientación comercial, testimonio institucional enlazado y FAQ.
- Cuatro páginas de programas: inglés general, Business English, One on One y preparación de exámenes.
- Metodología, niveles, becas y convenios, nosotros y contacto.
- Experiencia empresarial con dashboard filtrable y CSV de datos ficticios.
- Centro de recursos con búsqueda, filtros y estado vacío.
- Blog con cuatro guías originales del demo y enlaces a tres lecturas institucionales.
- Evaluación progresiva de ocho preguntas, con gramática, vocabulario, lectura y listening; resultado orientativo.
- Student Zone con nueve actividades originales, resultados y progreso local.
- Privacidad del demo y página 404 propia.

Las actividades incluyen Do/Does/Did, presente simple, posesivos, vocabulario, listening, conversaciones, Dangerous Job, profesiones y una pieza original hablada con acompañamiento musical. No se distribuyen canciones comerciales ni se reutiliza el video externo del ejercicio de referencia.

## Arquitectura

Se eligió **generación estática con módulos JavaScript y CSS**, sin dependencias de ejecución. Cumple el objetivo de contenido completo en HTML, metadatos por ruta, hosting estático y demostración local. Astro con islas de React sigue siendo una alternativa para una futura ampliación; no es requisito de este prototipo. Evitar un runtime de framework reduce la instalación y facilita revisar las páginas generadas.

```text
src/
  data.mjs         Contenido institucional, cursos, artículos y preguntas
  components.mjs   Componentes pequeños: iconos, botones, imágenes y etiquetas
  pages.mjs        Composición de las 30 páginas
  app.js           Interacciones, evaluación, actividades, filtros y progreso
  styles.css       Sistema visual, responsive, impresión y movimiento reducido
  fonts.css        Tipografías locales
  assets/          Logotipo recuperado, fotografías de referencia y audio original
build.mjs          Generador estático y metadatos por página
portable.mjs       Empaquetador del archivo independiente
server.mjs         Servidor local con 404 real y bloqueo de indexación
dist/              Build estático listo para hosting
tests/             Pruebas estructurales y de navegador
docs/              Investigación, mejoras, limitaciones y evidencia
```

La información comercial se centraliza en `src/data.mjs`. No se anuncian precios, horarios, becas vigentes ni equivalencias académicas no verificadas. Las fotografías son de referencia, identificadas en el sitio, y no representan a docentes, alumnos ni instalaciones reales.

## SEO y ambientes

El build predeterminado es **demostración**: `noindex, nofollow` en las páginas, `Disallow: /` en robots y encabezados de bloqueo para el servidor local. Incluye un H1 por página, títulos y descripciones únicos, canonical del ambiente, Open Graph, datos estructurados, enlaces internos, sitemap y 404. El portal y la evaluación se mantienen excluidos de indexación incluso al preparar producción.

Antes de generar una versión para un dominio aprobado:

```powershell
$env:SITE_ENV='production'
$env:SITE_URL='https://dominio-aprobado.example'
node build.mjs
```

Esto prepara archivos; **no publica**. El aviso de privacidad institucional, condiciones comerciales, contenido académico y derechos de activos deben aprobarse antes del lanzamiento. El servidor local conserva `X-Robots-Tag: noindex` como medida de separación del demo.

Para GitHub Pages, configura `SITE_URL` con el origen y el subdirectorio correspondiente, por ejemplo `https://usuario.github.io/EnglishSmart_Website`. Las rutas relativas funcionan bajo ese subdirectorio. Se incluye un flujo manual de GitHub Actions para publicar el ambiente de demostración en un repositorio independiente cuando lo autorices. No subas esta versión al repositorio original del demo ni al sitio institucional.

## Pruebas

```powershell
node --test tests/content.test.mjs
```

Para las pruebas de navegador se usa Playwright como herramienta de desarrollo opcional. Con el servidor local iniciado y Playwright instalado:

```powershell
node tests/browser.mjs
```

Variables opcionales: `PLAYWRIGHT_MODULE` (ruta absoluta a `index.mjs`), `CHROME_PATH`, `AXE_CORE_PATH` y `TEST_URL`. La aplicación no necesita esas herramientas para funcionar.

Consulta `docs/PRUEBAS.md` para resultados, dimensiones, accesibilidad y condiciones de las mediciones. Los registros JSON y las capturas son evidencia del **nuevo sitio**, no de la página actual.

## Publicación y migración

El sitio se entrega localmente, sin cambios sobre `englishsmart.com.mx` ni `EnglishSmart_Demo`. Consulta `docs/MIGRACION.md` y `docs/REDIRECCIONES.csv` antes de preparar un lanzamiento. Las reglas de redirección son propuestas de trabajo; no se han activado.
