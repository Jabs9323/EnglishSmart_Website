import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderPage,routes} from '../src/pages.mjs';
import {courses} from '../src/data.mjs';
const ctx={link:r=>r,asset:n=>'/assets/'+n};
test('V10: four courses, compact home and all key conversion paths',()=>{
  const home=renderPage('/',ctx).body;
  assert.equal(routes.length,52);
  for(const c of courses)assert.ok(home.includes('href="/cursos/'+c.slug+'/"'));
  for(const term of ['Comprende','Practica','Mejora','Aplica','/aprende/','/aprende/podcast/#podcast-episodios','/nosotros/','/becas-y-convenios/','/contacto/'])assert.ok(home.includes(term),term);
  assert.match(home,/v10-partner-actions/);
  assert.doesNotMatch(home,/v61-benefits|v61-business/);
  assert.match(renderPage('/becas-y-convenios/',ctx).body,/v61-benefits/);
  assert.match(renderPage('/becas-y-convenios/',ctx).body,/v61-business/);
});
test('V10: build identity, noindex and isolated video controls',async()=>{
  const home=await readFile('dist/index.html','utf8');
  assert.match(home,/name="englishsmart-release" content="10.0.1"/);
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
