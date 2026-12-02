# Marcado y validación

El build genera WebSite en demo y EducationalOrganization en producción comercial, WebPage, BreadcrumbList, Article para las guías y un ItemList de guías en Aprende. Los campos de Article se derivan del mismo registro visible. Se omiten autores/revisores no disponibles y no se añaden reviews o AggregateRating. No se emite PodcastEpisode sin episodios verificables.

Validación automatizada: parseo JSON-LD de las 52 rutas, campos de fecha y ausencia de ratings y autoría falsa en tests/growth.test.mjs. Esto no equivale a una validación remota en Google Rich Results Test ni Schema.org Validator; esas herramientas quedan pendientes antes de producción. S19/S20: marcado válido no garantiza resultados enriquecidos.
