import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {podcastEpisodes,podcastUrl} from '../src/v3.mjs';
test('V9.1: five verified long-form episodes, newest first, with original IDs',()=>{
  assert.deepEqual(podcastEpisodes.map(e=>e.episode),[5,4,3,2,1]);
  assert.deepEqual(podcastEpisodes.map(e=>e.id),['jt-D8Q2R9ss','vkIWfFhKi1w','pfMTs9eOihg','4CCwjTk5wHw','Mub9RGpRino']);
});
test('V9.1: episode cards on the homepage and podcast page with privacy-aware playback',async()=>{
  for(const route of ['dist/index.html','dist/aprende/podcast/index.html']){
    const html=await readFile(route,'utf8');
    const expected=route==='dist/index.html'?podcastEpisodes.slice(0,3):podcastEpisodes;
    const section=html.match(/<section[^>]*id="podcast-episodios"[^>]*>(.*?)<\/section>/s)?.[1];
    assert.ok(section,route);
    assert.equal((section.match(/class="v3-video v91-podcast-card"/g)||[]).length,expected.length);
    assert.doesNotMatch(section,/<iframe/);
    for(const e of expected){
      assert.ok(section.includes('watch?v='+e.id));
      assert.ok(section.includes('/vi/'+e.id+'/hqdefault.jpg'));
      assert.ok(section.includes('data-video="'+e.id+'"'));
    }
    assert.ok(section.includes(podcastUrl+'/videos'));
  }
  const home=await readFile('dist/index.html','utf8');
  assert.equal((home.match(/id="testimonios"/g)||[]).length,1);
  assert.equal((home.match(/class="v3-video"/g)||[]).length,3);
});
