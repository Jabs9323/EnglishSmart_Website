import assert from 'node:assert/strict';
import {chromium,webkit,devices} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {assessment} from '../src/data.mjs';
const base=process.env.TEST_URL||'http://127.0.0.1:4180';
await mkdir('docs/screenshots',{recursive:true});
const results=[];
const variants=[
 ['WebKit iPhone SE',webkit,{...devices['iPhone SE']}],
 ['WebKit iPhone 13',webkit,{...devices['iPhone 13']}],
 ['WebKit iPhone 13 sin fuentes de marca',webkit,{...devices['iPhone 13']},true],
 ['Chromium Android',chromium,{...devices['Pixel 5']}],
 ['Chromium pantalla estrecha',chromium,{viewport:{width:320,height:568},isMobile:true,hasTouch:true}]
];
async function heading(page,label){
 const h=await page.locator('#assessment-root h1').evaluate(el=>{
   const s=getComputedStyle(el),box=el.getBoundingClientRect();
   const node=el.firstChild, words=[];
   if(node?.nodeType===Node.TEXT_NODE){
     for(const match of node.textContent.matchAll(/\S+/g)){
       const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);
       for(const r of range.getClientRects())words.push({left:r.left,right:r.right,top:r.top});
     }
   }
   const overlap=words.some((a,i)=>i>0&&Math.abs(a.top-words[i-1].top)<2&&a.left<words[i-1].right-1);
   return {text:el.textContent,spacing:parseFloat(s.letterSpacing),font:s.fontFamily,size:parseFloat(s.fontSize),line:parseFloat(s.lineHeight),overlap,width:box.width,scroll:el.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth+1};
 });
 assert.match(h.font,/-apple-system/i,label);
 assert.ok(h.spacing>=0&&h.line>=h.size*1.25,label+JSON.stringify(h));
 assert.ok(!h.overlap&&!h.overflow&&h.scroll<=h.width+1,label+JSON.stringify(h));
 return h;
}
for(const [label,engine,options,blockFonts] of variants){
 const browser=await engine.launch({headless:true});
 try{
   const context=await browser.newContext(options);
   if(blockFonts)await context.route(/\.(woff2|ttf)(\?.*)?$/i,r=>r.abort());
   const page=await context.newPage();
   await page.goto(base+'/evaluacion-de-nivel/');
   assert.equal(await page.locator('#assessment-root h1').textContent(),'Evaluación de inglés');
   const start=await heading(page,label+' inicio');
   await page.screenshot({path:'docs/screenshots/exam-mobile-'+results.length+'.png',fullPage:true});
   await page.locator('#start-assessment').click();
   for(let i=0;i<assessment.length;i++){
     await heading(page,label+' pregunta '+(i+1));
     await page.locator('.assessment-option').nth(assessment[i].answer).click();
     await page.locator('[data-assessment-next]').click();
   }
   const result=await heading(page,label+' resultado');
   assert.equal(await page.locator('.score-pill b').textContent(),'100%');
   results.push({label,width:options.viewport.width,start,result,questions:assessment.length});
 }finally{await browser.close()}
}
await writeFile('docs/exam-mobile-results.json',JSON.stringify(results,null,2));
console.log(JSON.stringify({mobileAssessment:results,errors:[]}));
