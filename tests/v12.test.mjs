import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {faqs,assessment,activities,courses} from '../src/data.mjs';
import {renderPage,routes} from '../src/pages.mjs';
const ctx={link:r=>r,asset:n=>'/assets/'+n};
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
test('V12: preserve approved FAQ and learning content',()=>{
 assert.equal(digest(faqs),'daaa94a912575a50e60c03c5d5d876f4fdec01f0cffc0ecde17138b2c288f672');
 assert.equal(digest(assessment),'132777ca410411d52bf0f26c66e25a8a62dc2847b81d55b229229173ac570f60');
 assert.equal(digest(activities),'c51b5a707e9af1e07cbbb3b8be26c67c71a0196d768c89aaf52bd50596d00865');
 assert.equal(routes.length,52);
});
test('V12: approved messaging, contextual links and private partnership enquiry',()=>{
 const home=renderPage('/',ctx).body;
 assert.match(home,/Aprende inglés de una forma diferente/);
 assert.match(home,/Tu primera conversación comienza aquí/);
 assert.match(home,/Evalúa tu inglés gratis/);
 assert.match(home,/Explora nuestros cursos/);
 assert.match(home,/Solicita más información/);
 const labels=['Comienza tu aprendizaje','Impulsa tu carrera','Encuentra tu plan ideal','Prepárate para tu próximo reto'];
 for(let i=0;i<courses.length;i++){
   const page=renderPage('/cursos/'+courses[i].slug+'/',ctx).body;
   assert.ok(home.includes(courses[i].description));
   assert.ok(page.includes(labels[i]));
   assert.match(page,/https:\/\/wa\.me\//);
 }
 assert.match(renderPage('/blog/',ctx).body,/Explora los episodios/);
 assert.match(renderPage('/contacto/',ctx).body,/Hablemos de tus metas por WhatsApp/);
});
