import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../religion-pax-3d.html', import.meta.url), 'utf8');
const inlineScripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const threeModulePath=new URL('../static/three.module.js',import.meta.url);
const threeCorePath=new URL('../static/three.core.js',import.meta.url);
for(const script of inlineScripts) new Function(script);

const checks = [
  ['loader GIF', html.includes('static/chargement.gif')],
  ['loader arrêté après démarrage 3D', html.includes('function bootGame(THREE){\nwindow.__paxBoot.started=true') && html.includes('window.__paxBoot.finished=true;finishLoading();')],
  ['diagnostic démarrage', html.includes('ERR-JS-STARTUP') && html.includes('ERR-SCRIPT-NOT-EXECUTED') && html.includes('ERR-BOOT-TIMEOUT') && html.includes('window.__paxBoot.phase')],
  ['syntaxe JavaScript inline valide', inlineScripts.length >= 2],
  ['Three.js local', html.includes("./static/three.module.js?version=0.172.0")],
  ['Three.js local diagnostic', html.includes('ERR-THREE-LOCAL') && html.includes('window.__paxBoot.finished=true;')],
  ['Three.js core local', fs.existsSync(threeCorePath) && html.includes("./static/three.module.js?version=0.172.0")],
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
