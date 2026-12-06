import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../religion-pax-3d.html', import.meta.url), 'utf8');

const checks = [
  ['loader GIF', html.includes('static/chargement.gif')],
  ['loader arrêté après démarrage 3D', html.includes('function bootGame(){\ntry{') && html.includes('finishLoading();\n}catch(error){')],
  ['Three.js fallback CDN', html.includes('cdnjs.cloudflare.com') && html.includes('unpkg.com') && html.includes('jsdelivr.net')],
  ['Harmos héros', html.includes('Harmos') && html.includes('L’affaire Harmos')],
  ['confiance narrative', html.includes('relationship={trust:0') && html.includes('Confiance de Pax')],
  ['4 dungeons', (html.match(/name:'[^']+'/g) || []).length >= 4],
  ['20 trials', (html.match(/\['[^']+','[^']+',\[/g) || []).length >= 20],
  ['dungeon map', html.includes('openDungeonMap') && html.includes('dungeonMap')],
  ['ZQSD controls', html.includes('data-k="w"') && html.includes('data-k="a"') && html.includes('data-k="s"') && html.includes('data-k="d"')],
  ['interaction key', html.includes("if(k==='e')interact()")],
  ['witness declared before npcs', html.indexOf('const witness=') < html.indexOf('const npcs=')],
];

for (const [name, ok] of checks) {
  assert.ok(ok, `ÉCHEC: ${name}`);
  console.log(`OK: ${name}`);
}

console.log(`\nSmoke tests réussis : ${checks.length}/${checks.length}`);
