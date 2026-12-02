# Eventos y atribución

Sin red, cookies de marketing ni trackers. window.englishSmartEvents conserva hasta 200 eventos en memoria; englishsmart:measure permite un adaptador futuro con consentimiento. Parámetros permitidos son IDs de contenido, filtros, programa, actividad y resultado; nunca nombre, teléfono o correo. La consulta del buscador se mantiene solo en memoria, se limita a 80 caracteres y no se enviará sin política de datos previa.

|Evento|Disparador|Parámetros|
|---|---|---|
|view_article|Abrir guía|content_id,cluster|
|article_read_complete|95% del cuerpo|content_id|
|search_content|Consulta o filtro|query,level,skill,goal,type,result_count|
|select_content_category|Cambiar filtro|filter,value|
|start_quiz|Primera respuesta de guía / abrir actividad|content_id / activity|
|complete_quiz|Finalizar práctica|content_id / activity,score,total|
|play_audio|Reproducir|content_id / activity|
|complete_listening|Audio finaliza|content_id / activity|
|view_course|Abrir programa|course|
|start_level_test|Iniciar evaluación|ninguno|
|complete_level_test|Finalizar evaluación|score,total|
|click_course_cta|CTA a curso|page|
|click_whatsapp|Elegir canal institucional|page|
|submit_contact|Finalizar recorrido local|goal; modo demo, sin envío|
|corporate_inquiry|Recorrido local para empresa|mode:demo|

Atribución propuesta: primera página informativa → práctica → evaluación → curso → canal de contacto. Una integración de CRM debe resolver de forma autorizada el origen y la inscripción real; el demo no atribuye ventas ni convierte clics en matrículas. Search Console proporcionará consultas e indexabilidad una vez autorizado el dominio.

Distribución propuesta: cada guía puede originar un quiz, una explicación corta, un recurso descargable, un diálogo y un correo de repaso. No se publica automáticamente en redes ni se envían mensajes. Priorizar revisión y reutilización del mismo contenido aprobado.
