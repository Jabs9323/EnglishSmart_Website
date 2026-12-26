import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {routes} from '../src/pages.mjs';
import {assessment,activities,institution} from '../src/data.mjs';
import {podcastUrl} from '../src/v3.mjs';
const html=route=>readFile('dist'+route+'index.html','utf8');
test('V9 removes physical address and geolocation links from all public pages',async()=>{
  assert.equal(institution.address,undefined);
  for(const route of routes)assert.doesNotMatch(await html(route),/Camino Real|Misión San Carlos|76900|PostalAddress|google\.com\/maps\/search/);
});
test('V9 homepage and podcast link direct to the approved channel, with brand icon attributes',async()=>{
  const home=await html('/');
  assert.match(home,/20 años abriendo puertas/);
  for(const network of ['instagram','facebook','tiktok','youtube'])assert.ok(home.includes('data-social="'+network+'"'));
  for(const route of ['/','/blog/','/aprende/podcast/'])assert.ok((await html(route)).includes(podcastUrl));
});
test('V9 focused routes include a visible top return link, without a fictional profile',async()=>{
  for(const route of routes.filter(r=>r.startsWith('/student-zone/actividad/')||r==='/evaluacion-de-nivel/')){
    const header=(await html(route)).match(/<header[^>]*>(.*?)<\/header>/s)[1];
    assert.match(header,/class="one-home-link" href="(?:\.\.\/)+">← Volver al inicio/);
    if(route.startsWith('/student-zone/actividad/'))assert.match(header,/>EnglishSmart Aprende<\/a>/);
  }
  const student=await html('/aprende/');
  assert.match(student,/<h2>Hello!<\/h2>/);
  assert.doesNotMatch(student,/Hello, Alex|Yellow 6|nivel ficticio/);
});
test('V9 replacement audio is linked, and the learning script and answer stay aligned',async()=>{
  assert.equal(activities.listening.audio,'listening-v9.mp3');
  assert.equal(assessment.at(-1).audio,'listening-v9.mp3');
  assert.equal(assessment.at(-1).options[assessment.at(-1).answer],'By bus');
  assert.match(activities.listening.transcript,/We take the bus to the park/);
  assert.ok((await stat('dist/assets/listening-v9.mp3')).size>10000);
  assert.ok((await html('/aprende/podcast/')).includes('listening-v9.mp3'));
});
