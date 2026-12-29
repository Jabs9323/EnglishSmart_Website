import {createRequire} from 'node:module';import {fileURLToPath,pathToFileURL} from 'node:url';import path from 'node:path';import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {routes} from '../src/pages.mjs';import {activities,assessment} from '../src/data.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),require=createRequire(import.meta.url);
const {chromium}=process.env.PLAYWRIGHT_MODULE?await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href):require('playwright');
const base=process.env.TEST_URL||'http://127.0.0.1:4180';const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
const page=await browser.newPage({viewport:{width:1366,height:900}}),errors=[],overflows=[],badImages=[],a11y=[],checks=[],networkErrors=[];page.on('pageerror',e=>errors.push({url:page.url(),message:e.message}));page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===base)networkErrors.push({url:r.url(),status:r.status()});});
await mkdir(path.join(root,'docs/screenshots'),{recursive:true});
async function loadImages(){await page.locator('img').evaluateAll(imgs=>imgs.forEach(i=>i.loading='eager'));await page.evaluate(async()=>await Promise.all([...document.images].map(img=>img.decode().catch(()=>{}))));}
for(const [width,height] of [[360,800],[390,844],[768,1024],[1024,900],[1366,900],[1920,1080]]){
 await page.setViewportSize({width,height});
 for(const route of routes){await page.goto(base+route,{waitUntil:'load'});if(route==='/student-zone/')await page.waitForURL(base+'/aprende/#practica');await loadImages();if(await page.locator('h1').count()!==1)throw new Error('H1 incorrecto '+route);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)){const offenders=await page.evaluate(()=>[...document.querySelectorAll('main *')].map(el=>({tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',right:Math.round(el.getBoundingClientRect().right),scroll:el.scrollWidth,client:el.clientWidth})).filter(e=>e.right>innerWidth+1||e.scroll>e.client+2&&e.client>0).slice(0,20));overflows.push({width,route,offenders});}const broken=await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src));if(broken.length)badImages.push({width,route,images:broken});
  const key=route==='/'?'inicio':route.split('/').filter(Boolean).join('-');if((width===1366||width===390)&&!process.env.SKIP_SCREENSHOTS)await page.screenshot({path:path.join(root,`docs/screenshots/${key}-${width}.png`),fullPage:true});
  if(route==='/'&&!process.env.SKIP_SCREENSHOTS)await page.screenshot({path:path.join(root,`docs/screenshots/inicio-${width}.png`),fullPage:true});
  if(width===1366&&process.env.AXE_CORE_PATH){await page.addScriptTag({path:process.env.AXE_CORE_PATH});const result=await page.evaluate(async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));a11y.push(...result.violations.map(v=>({route,id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,html:n.html,summary:n.failureSummary}))})));}
 }
}
checks.push('52 rutas verificadas en seis resoluciones; imágenes, H1 y consola revisados');
for(const width of [360,768,1024,1366,1920]){
  await page.setViewportSize({width,height:900});
  await page.goto(base+'/');
  const footer=await page.locator('.site-footer .container').boundingBox();
  const panel=await page.locator('.v6-faq-close').boundingBox();
  const faq=await page.locator('.faq-section').boundingBox();
  if(!footer||!panel||!faq||Math.abs(footer.x-faq.x)>1||Math.abs(panel.x-faq.x)>1||Math.abs(panel.width-faq.width)>1)throw new Error('V10.0.1: márgenes del cierre incorrectos a '+width);
  const columns=await page.locator('.footer-main').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
  if(columns!==(width>980?4:2))throw new Error('V10.0.1: columnas del footer incorrectas a '+width);
  if(await page.locator('.footer-main>div').count()!==4)throw new Error('V10.0.1: grupos del footer incompletos');
}
checks.push('V10.0.1: alineación de cierre, contenedor y footer en cinco resoluciones');
await writeFile(path.join(root,'docs/layout-results.json'),JSON.stringify({errors,overflows,badImages,a11y,networkErrors},null,2));
await page.setViewportSize({width:1366,height:900});await page.goto(base+'/evaluacion-de-nivel/');await page.locator('#start-assessment').click();await page.locator('[data-assessment-next]').click();if(!(await page.locator('#assessment-error').textContent()))throw new Error('Evaluación incompleta aceptada');
for(let i=0;i<assessment.length;i++){if(await page.locator('.feedback').count())throw new Error('Respuesta revelada durante evaluación');if(assessment[i].audio){await page.waitForFunction(()=>document.querySelector('audio').duration>0);await page.locator('audio').evaluate(async a=>{a.muted=true;await a.play();});}await page.locator('.assessment-option').nth(assessment[i].answer).click();if(assessment[i].audio&&await page.locator('audio').evaluate(a=>a.paused))throw new Error('Audio de evaluación se detuvo');await page.locator('[data-assessment-next]').click();}if(!(await page.locator('.score-pill b').textContent()).includes('100%'))throw new Error('Resultado evaluación incorrecto');const share=new URL(await page.locator('.v5-result a.button.primary').getAttribute('href'));if(!share.searchParams.get('text').includes('8 de 8'))throw new Error('Resultado WhatsApp incorrecto');await page.reload();await page.locator('#recover-assessment').click();if(!(await page.locator('.score-pill b').textContent()).includes('100%'))throw new Error('Persistencia incorrecta');await page.locator('#restart-assessment').click();if(!await page.locator('[data-assessment-next]').count())throw new Error('Reinicio incorrecto');checks.push('Evaluación, audio, resultado, WhatsApp, persistencia y reinicio');
for(const [id,a] of Object.entries(activities)){await page.goto(base+'/student-zone/actividad/'+id+'/');await page.locator('button[type=submit]').click();if(!(await page.locator('#activity-error').textContent()))throw new Error('Actividad incompleta aceptada');if(a.audio){await page.waitForFunction(()=>document.querySelector('audio').duration>0);await page.locator('audio').evaluate(async a=>{a.muted=true;await a.play();});}for(let i=0;i<a.questions.length;i++)await page.locator(`input[data-question="${i}"][value="${a.questions[i][2]}"]`).check();if(a.audio&&await page.locator('audio').evaluate(a=>a.paused))throw new Error('Audio se detuvo al responder '+id);if(a.turns){for(let i=1;i<a.turns.length;i++)await page.locator('[data-next-turn]').click();if(await page.locator('#conversation>div').count()!==a.turns.length)throw new Error('Conversación incompleta');}await page.locator('button[type=submit]').click();if(!(await page.locator('.activity-result h2').textContent()).includes(String(a.questions.length)))throw new Error('Score incorrecto '+id);checks.push('Actividad '+id+': validación, resultado y audio estable cuando aplica');}
await page.goto(base+'/aprende/#progreso');await page.reload();await page.locator('.history-item').first().waitFor();if(await page.locator('.history-item').count()!==Object.keys(activities).length)throw new Error('Progreso no persistido');await page.screenshot({path:path.join(root,'docs/screenshots/student-zone-completado.png'),fullPage:true});checks.push('Progreso e historial de nueve actividades persisten tras recarga');
await page.goto(base+'/contacto/');await page.locator('#contact-goal').selectOption('Empezar desde cero');await page.locator('#contact-availability').selectOption('Por la tarde');const contact=new URL(await page.locator('#v5-contact').getAttribute('href'));if(contact.hostname!=='wa.me'||!contact.searchParams.get('text').includes('Por la tarde'))throw new Error('Mensaje de contacto incorrecto');checks.push('Contacto prepara mensaje WhatsApp sin enviar');
await page.goto(base+'/cursos/');await page.locator('#course-goal').selectOption('particular');if(await page.locator('.course-card:visible').count()!==1)throw new Error('Explorador de cursos incorrecto');checks.push('Exploración de cursos por objetivo');
await page.goto(base+'/recursos/');await page.locator('#resource-search').fill('zzznothing');if(!await page.locator('#resource-empty').isVisible())throw new Error('Estado vacío de recursos faltante');await page.locator('#reset-resource-filters').click();await page.locator('#resource-skill').selectOption('Listening');if(await page.locator('.resource-card:visible').count()!==1)throw new Error('Filtro habilidad incorrecto');checks.push('Búsqueda, filtros y estado vacío de recursos');
await page.goto(base+'/blog/');await page.locator('#blog-search').fill('zzznothing');if(!await page.locator('#blog-empty').isVisible())throw new Error('Blog empty missing');checks.push('Buscador de blog');
await page.locator('#blog-search').fill('');
if(await page.locator('main .breadcrumbs,main .blog-hub-callout').count())throw new Error('V11.1: elementos redundantes en blog');
if(await page.locator('.blog-article-grid .article-card').count()!==4)throw new Error('V11.1: lecturas incompletas');
if(await page.locator('#podcast .v91-podcast-card [data-video]').count()!==5)throw new Error('V11.1.1: episodios incompletos');
await page.locator('#podcast .v91-podcast-card [data-video]').first().click();
await page.locator('.v10-video-dialog iframe').waitFor();
await page.keyboard.press('Escape');
await page.locator('.v10-video-dialog').waitFor({state:'detached'});
checks.push('V11.1: blog editorial, filtros, cinco episodios bajo demanda y cierre del reproductor');
await page.goto(base+'/niveles/');await page.locator('[data-level-tab="0"]').focus();await page.keyboard.press('ArrowRight');if(await page.locator('[data-level-tab="1"]').getAttribute('aria-selected')!=='true')throw new Error('Tabs teclado incorrectos');checks.push('Pestañas de niveles operables por teclado');
for(const width of [320,360,390,768,1366]){
  await page.setViewportSize({width,height:850});
  await page.goto(base+'/evaluacion-de-nivel/');
  await page.evaluate(()=>document.fonts.ready);
  const exam=await page.locator('.one-exam-start h1').evaluate(el=>{const c=getComputedStyle(el),r=el.getBoundingClientRect();return {spacing:c.letterSpacing,line:parseFloat(c.lineHeight),size:parseFloat(c.fontSize),width:r.width,scroll:el.scrollWidth};});
  if(exam.spacing!=='normal'&&exam.spacing!=='0px'||exam.line<exam.size||exam.scroll>exam.width+1)throw new Error('Título evaluación ilegible a '+width);
  await page.goto(base+'/empresas/');await loadImages();
  if(await page.locator('.corporate-client-grid img').count()!==10)throw new Error('Logotipos corporativos incompletos');
  if(await page.locator('.corporate-client-grid img').evaluateAll(imgs=>imgs.some(i=>!i.complete||i.naturalWidth===0)))throw new Error('Logotipo corporativo no carga');
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw new Error('Desbordamiento empresas a '+width);
  await page.goto(base+'/');await loadImages();
  if(await page.locator('#empresas .corporate-client-grid img').count()!==10)throw new Error('Logotipos de inicio incompletos');
  if(await page.locator('#empresas .corporate-client-grid img').evaluateAll(imgs=>imgs.some(i=>!i.complete||i.naturalWidth===0)))throw new Error('Logotipo de inicio no carga');
  if(!await page.evaluate(()=>!!(document.querySelector('#empresas').compareDocumentPosition(document.querySelector('#convenios'))&Node.DOCUMENT_POSITION_FOLLOWING)))throw new Error('Orden de secciones incorrecto');
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw new Error('Desbordamiento inicio a '+width);
}
checks.push('V12.2: título legible y diez logotipos en inicio y página empresarial, orden y cinco resoluciones');
await page.goto(base+'/empresas/');if(await page.locator('#company-metrics').count())throw new Error('Dashboard público');await page.goto(base+'/becas-y-convenios/');if(await page.locator('#v3-company-select').count())throw new Error('Selector de empresa público');if(!new URL(await page.locator('#v10-partner-info').getAttribute('href')).searchParams.get('text').includes('más información'))throw new Error('Mensaje de información incorrecto');await page.goto(base+'/');if(await page.locator('#english-in-action,#v3-company-select').count())throw new Error('Secciones redundantes en inicio');if(await page.locator('.footer-community .v3-social-link').count()!==4)throw new Error('Redes del footer incompletas');checks.push('V10.0.2: convenios sin selector público, solicitud de información y redes conservadas en footer');
await page.setViewportSize({width:360,height:800});await page.goto(base+'/');await page.locator('.menu-toggle').click();if(!await page.locator('#main-navigation').isVisible())throw new Error('Menú móvil no abre');await page.keyboard.press('Escape');if(await page.locator('.menu-toggle').getAttribute('aria-expanded')!=='false')throw new Error('Menú móvil no cierra');checks.push('Menú móvil y cierre con Escape');
for(const width of [390,1366]){
  await page.setViewportSize({width,height:850});
  await page.goto(base+'/student-zone/#perfil');
  await page.waitForURL(base+'/aprende/#perfil');
  const exit=page.locator('.site-header .brand');await exit.waitFor({state:'visible'});
  const box=await exit.boundingBox();if(!box||box.y<0||box.y>120)throw new Error('Volver al inicio no está visible arriba');
  await page.locator('#perfil').waitFor({state:'visible'});
  await page.locator('.learn-local-nav a[href="#inicio"]').click();await page.locator('#inicio').waitFor({state:'visible'});
  if(await page.locator('.aprende-welcome h2').textContent()!=='Hello!')throw new Error('Saludo ficticio presente');
  await exit.click();await page.waitForURL(base+'/');
  if(!await page.locator('a[href="https://www.youtube.com/@CoffeeChismeConversations"]').count())throw new Error('Podcast no enlazado');
  await page.goto(base+'/cursos/business-english/');
  await page.locator('a[href*="actividad/listening/"]').first().click();
  await page.waitForFunction(()=>document.querySelector('audio')?.duration>0);
  const media=await page.locator('audio').evaluate(a=>({src:a.currentSrc,duration:a.duration}));
  if(!media.src.endsWith('listening-v9.mp3')||media.duration<15)throw new Error('Audio de listening V9 incorrecto');
  await page.locator('.one-app-actions a').filter({hasText:'EnglishSmart Aprende'}).click();
  await page.waitForURL(base+'/aprende/#practica');
}
checks.push('V11: redirección de Student Zone, regreso a Aprende, saludo, podcast y carga del audio en Business English en móvil y escritorio');
await page.goto(base+'/aprende/');
if(await page.locator('#inicio .one-practice-grid a').count()!==9)throw new Error('V11: prácticas incompletas');
if(await page.locator('.learn-local-nav a').count()!==4)throw new Error('V11: navegación de aprendizaje incompleta');
if(await page.locator('#main-navigation a').filter({hasText:'Student Zone'}).count())throw new Error('V11: acceso separado a Student Zone');
await page.locator('.learn-local-nav a[href="#progreso"]').click();
await page.waitForURL(base+'/aprende/#progreso');
await page.locator('#progreso').waitFor({state:'visible'});
await page.locator('.history-item').first().waitFor();
if(await page.locator('.history-item').count()!==9)throw new Error('V11: historial perdido al integrar el hub');
checks.push('V11: catálogo, nueve actividades, progreso y biblioteca bajo un único acceso');
for(const width of [390,1366]){
  await page.setViewportSize({width,height:850});
  await page.goto(base+'/');
  const cards=page.locator('#podcast-episodios .v91-podcast-card');
  if(await cards.count()!==3)throw new Error('V9.1: deben verse tres episodios');
  if(await page.locator('#testimonios .v3-video').count()!==3)throw new Error('V9.1: testimonios no conservados');
  const first=cards.first();
  await first.locator('[data-video]').click();
  const frame=page.locator('.v10-video-dialog iframe');
  if(!(await frame.getAttribute('src')).endsWith('/jt-D8Q2R9ss'))throw new Error('V9.1: reproductor incorrecto');
  await page.keyboard.press('Escape');
  await page.locator('.v10-video-dialog').waitFor({state:'detached'});
  if(await page.locator('#podcast-episodios iframe').count())throw new Error('V10: el reproductor debe cerrarse y descargarse');
  await page.goto(base+'/aprende/podcast/');
  if(await page.locator('#podcast-episodios .v91-podcast-card').count()!==5)throw new Error('V9.1: catálogo podcast incompleto');
}
checks.push('V10: tres capítulos en inicio, cinco en catálogo, testimonios preservados y modal bajo demanda en móvil y escritorio');

const res=await page.goto(base+'/ruta-que-no-existe/');if(res.status()!==404)throw new Error('404 incorrecto');await loadImages();if(await page.locator('h1').count()!==1)throw new Error('Página 404 incorrecta');checks.push('404 con estado HTTP correcto y navegación propia');
await writeFile(path.join(root,'docs/browser-results.json'),JSON.stringify({date:new Date().toISOString(),checks,errors,overflows,badImages,a11y,networkErrors:networkErrors.filter(x=>!x.url.includes('ruta-que-no-existe'))},null,2));console.log(JSON.stringify({checks,errors,overflows,badImages,a11yCount:a11y.length,networkErrors:networkErrors.filter(x=>!x.url.includes('ruta-que-no-existe'))}));await browser.close();if(errors.length||overflows.length||badImages.some(x=>x.images.some(u=>u.startsWith(base+'/')))||a11y.length||networkErrors.some(x=>!x.url.includes('ruta-que-no-existe')))process.exitCode=1;
