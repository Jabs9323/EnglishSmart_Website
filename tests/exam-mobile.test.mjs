import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('V12.2.1: assessment headings use isolated, native-font critical CSS in HTML',async()=>{
 const html=await readFile('dist/evaluacion-de-nivel/index.html','utf8');
 const css=html.match(/<style id="assessment-critical">([\s\S]*?)<\/style>/)?.[1];
 assert.ok(css);
 assert.ok(html.indexOf('id="assessment-critical"')>html.indexOf('v3.css'));
 assert.match(css,/font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif/);
 assert.match(css,/letter-spacing:\.01em;word-spacing:normal;line-height:1\.35/);
 assert.match(css,/-webkit-text-size-adjust:100%/);
 for(const selector of ['.one-exam-start h1','.assessment-question h1','.assessment-result h1','.assessment-result h2'])assert.ok(css.includes(selector));
 const home=await readFile('dist/index.html','utf8');
 assert.doesNotMatch(home,/id="assessment-critical"/);
});
