import {test} from 'node:test';import assert from 'node:assert/strict';import {renderPage,routes} from '../src/pages.mjs';const ctx={link:r=>r,asset:n=>'/assets/'+n};test('V4 home compact and ordered',()=>{const html=renderPage('/',ctx).body;let last=-1;for(const marker of ['home-hero','id="cursos"','v3-pillar','id="testimonios"','v3-community','v3-partners','id="aprende"','id="podcast-episodios"','v3-blog-bridge','faq-section']){const i=html.indexOf(marker,last+1);assert.ok(i>last,marker);last=i;}assert.doesNotMatch(html,/class="levels-section"|class="company-chart"|class="scholarship-band"/);assert.equal((html.match(/id="english-in-action"/g)||[]).length,0);});

test('Interior capabilities preserved',()=>{
  for(const route of ['/niveles/','/metodologia/','/recursos/','/student-zone/','/blog/','/evaluacion-de-nivel/','/encuentra-tu-curso/']){
    assert.ok(routes.includes(route),`Missing route: ${route}`);
    const {body}=renderPage(route,ctx);
    if(route==='/evaluacion-de-nivel/'){
      assert.match(body,/<div\b[^>]*\bid="assessment-root"/,'Assessment mount is missing');
      assert.match(body,/<button\b[^>]*\bid="start-assessment"/,'Assessment start button is missing');
    }else{
      assert.ok(body.length>500,`Incomplete page: ${route}`);
    }
  }
});
test('Corporate route offers dedicated training without fictitious dashboard',()=>{assert.ok(routes.includes('/empresas/'));const html=renderPage('/empresas/',ctx).body;assert.match(html,/becas-y-convenios/);assert.doesNotMatch(html,/company-metrics|export-company/);});
