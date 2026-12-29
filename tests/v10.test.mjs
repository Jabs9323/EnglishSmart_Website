import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderPage,routes} from '../src/pages.mjs';
import {courses,faqs} from '../src/data.mjs';
const ctx={link:r=>r,asset:n=>'/assets/'+n};
test('V10: four courses, compact home and all key conversion paths',()=>{
  const home=renderPage('/',ctx).body;
  assert.equal(routes.length,52);
  for(const c of courses)assert.ok(home.includes('href="/cursos/'+c.slug+'/"'));
  for(const term of ['Comprende','Practica','Mejora','Aplica','/aprende/','/aprende/podcast/#podcast-episodios','/nosotros/','/becas-y-convenios/','/contacto/'])assert.ok(home.includes(term),term);
  assert.match(home,/v10-partner-actions/);
  assert.doesNotMatch(home,/v61-benefits|v61-business/);
  assert.match(renderPage('/becas-y-convenios/',ctx).body,/v61-benefits/);
  assert.match(renderPage('/becas-y-convenios/',ctx).body,/v10-partner-info/);
});
test('V10: build identity, noindex and isolated video controls',async()=>{
  const home=await readFile('dist/index.html','utf8');
  assert.match(home,/name="englishsmart-release" content="12.2.1"/);
  assert.match(home,/name="robots" content="noindex, nofollow"/);
  assert.equal((home.match(/aria-haspopup="dialog"/g)||[]).length,6);
  assert.doesNotMatch(home,/<iframe/);
  const client=await readFile('dist/v3-client.js','utf8');
  assert.match(client,/dialog.showModal\(\)/);
  assert.match(client,/frame.remove\(\)/);
});
test('V10.0.1: footer has four distinct content groups and preserves the contact panel',async()=>{
  const home=await readFile('dist/index.html','utf8');
  for(const group of ['footer-brand','footer-explore','footer-contact','footer-community'])assert.ok(home.includes('class="'+group+'"'),group);
  assert.match(home,/class="footer-community"><h2>Redes y podcast<\/h2><div class="footer-social">/);
  assert.match(home,/class="v6-faq-close"><h2>¿Tienes dudas sobre nuestros cursos\?<\/h2><a class="button primary" href="\.\/contacto\/"/);
  assert.match(home,/class="footer-podcast"/);
});
test('V10.0.2: personalized information without company selection; social links only in footer',async()=>{
  for(const route of ['/','/becas-y-convenios/']){
    const body=renderPage(route,ctx).body;
    assert.match(body,/Solicita más información/);
    assert.doesNotMatch(body,/v3-company-select|Consulta los beneficios de tu convenio|tarifa especial/i);
    assert.match(body,/PepsiCo/);
    assert.match(body,/Peterson Spring/);
    assert.match(body,/https:\/\/wa\.me\//);
  }
  for(const route of ['/','/blog/']){
    const html=await readFile('dist'+route+'index.html','utf8');
    assert.doesNotMatch(html,/id="english-in-action"|English in Action/);
    assert.equal((html.match(/class="v3-social-link"/g)||[]).length,4);
    assert.match(html,/class="footer-podcast"/);
  }
  assert.match(renderPage('/',ctx).body,/id="podcast-episodios"/);
});
test('V10.0.3: one partnership call to action for eligible collaborators',()=>{
  for(const route of ['/','/becas-y-convenios/']){
    const body=renderPage(route,ctx).body;
    assert.equal((body.match(/id="v10-partner-info"/g)||[]).length,1);
    assert.match(body,/Si tu organización tiene un convenio con EnglishSmart/);
    assert.doesNotMatch(body,/v10-partner-business|v61-business|Solicita información para tu empresa/);
  }
});
test('V11: hub integrates catalog, practice, progress and library with one public entry',async()=>{
  const h=renderPage('/',ctx).body;
  assert.doesNotMatch(h,/>Student Zone<|Ir a Student Zone/);
  assert.equal((h.match(/Comienza a aprender/g)||[]).length,1);
  const hub=renderPage('/aprende/',ctx).body;
  assert.doesNotMatch(hub,/class="breadcrumbs"/);
  assert.match(hub,/class="learn-local-nav"/);
  for(const id of ['inicio','explorar','practica','progreso','perfil','student-progress','student-stats','student-history','weekly-goal','learning-recommendation','learning-path-progress']){
    assert.equal((hub.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
  }
  assert.equal((hub.match(/data-learning-favorites/g)||[]).length,1);
  assert.equal((hub.match(/data-learning-recent/g)||[]).length,1);
  const dashboard=hub.match(/class="one-practice-grid">(.*?)<\/div>/s)[1];
  assert.equal((dashboard.match(/\/student-zone\/actividad\//g)||[]).length,9);
  assert.equal(renderPage('/student-zone/',ctx).body,hub);
  const legacy=await readFile('dist/student-zone/index.html','utf8');
  assert.match(legacy,/rel="canonical" href="[^"]*\/aprende\/"/);
  const app=await readFile('dist/app.js','utf8');
  assert.ok(app.includes("location.replace(url('/aprende/')+(location.hash||'#practica'))"));
  assert.ok(app.includes('englishsmart-website-progress'));
  const learning=await readFile('dist/hub.js','utf8');
  assert.ok(learning.includes('englishsmart-learning-v2'));
});
test('V11.1: blog prioritizes articles and features all five podcast episodes, without breadcrumb or promotional banner',()=>{
  const blog=renderPage('/blog/',ctx).body;
  assert.match(blog,/<h1>Blog <em>EnglishSmart\.<\/em><\/h1>/);
  assert.doesNotMatch(blog,/class="breadcrumbs"|blog-hub-callout|English in Action|original-blog|original-post|blog-practice-link|Más lecturas de EnglishSmart/);
  assert.ok(blog.indexOf('id="articulos"')<blog.indexOf('id="podcast"'));
  assert.equal((blog.match(/data-article-search=/g)||[]).length,4);
  assert.equal((blog.match(/data-video=/g)||[]).length,5);
  assert.equal((blog.match(/class="v3-video v91-podcast-card"/g)||[]).length,5);
  assert.match(blog,/href="\/aprende\/podcast\/#podcast-episodios"/);
  assert.match(blog,/id="blog-search"/);
  assert.match(blog,/id="blog-category"/);
});

test('V11.1.5: friendly FAQs preserve the questions and verified institutional details',()=>{
  const home=renderPage('/',ctx).body;
  const contact=renderPage('/contacto/',ctx).body;
  assert.equal(faqs.length,8);
  for(const [q,r] of faqs.slice(0,6)){assert.ok(home.includes(q));assert.ok(home.includes(r));}
  for(const [q,r] of faqs.slice(3,7)){assert.ok(contact.includes(q));assert.ok(contact.includes(r));}
  assert.match(home,/grupos de hasta 12 estudiantes/);
  assert.match(faqs[2][1],/Beginner, Intermediate y Advanced/);
  assert.doesNotMatch(faqs[2][1],/\bA1\b|\bB2\b/);
  assert.match(home,/transferencia o depósito/);
  assert.doesNotMatch(home,/La oferta publicada de EnglishSmart|La demostración integrada|Las promociones anteriores no se presentan/);
});
