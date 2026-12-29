import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderPage} from '../src/pages.mjs';
const ctx={link:r=>r,asset:n=>'/assets/'+n};
test('V12.1: separate corporate offer, verified reference logos, and business enquiry',async()=>{
 const company=renderPage('/empresas/',ctx).body;
 assert.match(company,/Clases grupales e individuales/);
 assert.match(company,/Recursos Humanos/);
 assert.match(company,/Empresas que han confiado en EnglishSmart/);
 const logos=[...company.matchAll(/src="\/assets\/(clientes-[\w-]+\.png)" alt="([^"]+)"/g)];
 assert.equal(logos.length,10);assert.equal(new Set(logos.map(x=>x[1])).size,10);
 for(const [,file,alt] of logos){assert.ok(alt);const bytes=await readFile('dist/assets/'+file);assert.equal(bytes.subarray(1,4).toString(),'PNG');}
 assert.doesNotMatch(company,/company-metrics|export-company|empresa ficticia|clientes vigentes/);
 const target=company.match(/href="(https:\/\/wa\.me\/[^"]+)"/)[1];
 assert.match(new URL(target).searchParams.get('text'),/capacitación en inglés para nuestros colaboradores/);
 assert.match(company,/href="\/cursos\/business-english\/"/);
 assert.match(company,/href="\/becas-y-convenios\/"/);
 for(const route of ['/','/cursos/','/becas-y-convenios/'])assert.match(renderPage(route,ctx).body,/href="\/empresas\/"/);
 assert.doesNotMatch(renderPage('/becas-y-convenios/',ctx).body,/clientes-bticino|corporate-client-grid/);
 const html=await readFile('dist/empresas/index.html','utf8');
 assert.match(html,/canonical" href="[^"]*\/empresas\/"/);
 assert.match(html,/aria-current="page">Empresas/);
 assert.match(await readFile('dist/sitemap.xml','utf8'),/\/empresas\/<\/loc>/);
});
test('V12.1: focused assessment title has normal tracking and readable line height',async()=>{
 const assessment=renderPage('/evaluacion-de-nivel/',ctx).body;
 assert.match(assessment,/<h1>Evaluación de inglés<\/h1>/);
 assert.match(assessment,/id="start-assessment"/);
 const css=await readFile('dist/v3.css','utf8');
 assert.match(css,/\.one-focused \.one-exam-start h1\{[^}]*letter-spacing:normal;line-height:1\.3/);
});

test('V12.2: homepage corporate section precedes partnerships and shares the complete client grid',()=>{
 const home=renderPage('/',ctx).body;
 const corporate=home.match(/<section[^>]*id="empresas"[^>]*>[\s\S]*?<\/section>/)[0];
 const partners=home.match(/<section[^>]*id="convenios"[^>]*>[\s\S]*?<\/section>/)[0];
 assert.ok(home.indexOf(corporate)<home.indexOf(partners));
 assert.match(corporate,/<h2[^>]*>Inglés para empresas<\/h2>/);
 const logos=html=>[...html.matchAll(/src="\/assets\/(clientes-[\w-]+\.png)" alt="([^"]+)"/g)].map(m=>m.slice(1));
 assert.deepEqual(logos(corporate),logos(renderPage('/empresas/',ctx).body));
 assert.equal(logos(corporate).length,10);
 assert.match(corporate,/href="\/empresas\/"/);
 const target=corporate.match(/href="(https:\/\/wa\.me\/[^"]+)"/)[1];
 assert.match(new URL(target).searchParams.get('text'),/capacitación en inglés para nuestros colaboradores/);
 assert.doesNotMatch(corporate,/team.webp|PepsiCo|Peterson Spring/);
 assert.match(partners,/PepsiCo/);
 assert.match(partners,/Peterson Spring/);
 assert.doesNotMatch(partners,/clientes-/);
});
