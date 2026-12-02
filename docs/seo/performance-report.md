# Rendimiento V2

Medición de laboratorio local: 390×844, CPU 4×, latencia 100 ms, descarga 200 KB/s y caché deshabilitada. Una muestra por tipo de página, ventana de observación de cinco segundos tras DOMContentLoaded. No es Lighthouse, CrUX ni medición de campo; INP no fue medido.

|Ruta|LCP (ms)|CLS|Transferencia observada (bytes)|
|---|---:|---:|---:|
|/|2456|0.0000|780457|
|/cursos/ingles-general/|2088|0.0000|635309|
|/blog/|1800|0.0000|696973|
|/aprende/gramatica-ingles/|1792|0.0000|596269|
|/aprende/guias/he-him-his/|1840|0.0000|596269|
|/student-zone/actividad/listening/|1560|0.0011|547769|
|/evaluacion-de-nivel/|1624|0.0000|499161|
|/student-zone/|1720|0.0000|644417|
|/empresas/|1988|0.0000|665203|

En esta ejecución las nueve muestras quedaron por debajo de 2500 ms de LCP y 0.1 de CLS. No se garantiza repetir estos resultados en otros dispositivos, redes o hosting. El primer ensayo detectó CLS por intercambio de fuentes en curso y evaluación; font-display: optional evita el intercambio tardío bajo conexiones lentas. En esas condiciones puede mantenerse la tipografía de sistema durante la visita.

Se conservan HTML estático, fuentes locales, WebP, lazy loading y audio preload metadata. El código de las guías no depende de un servicio de búsqueda ni de una API de pago. La extensión heredada de las fuentes no identifica su formato real: son TrueType.

El intento inicial con networkidle agotó su espera en una página de audio: se sustituyó por una ventana documentada; no se informa ese intento como una medición válida. No hay puntuación Lighthouse: la herramienta no estaba instalada. Comparación V1 en docs/v1-baseline usa condiciones distintas; no se afirma mejora porcentual.
