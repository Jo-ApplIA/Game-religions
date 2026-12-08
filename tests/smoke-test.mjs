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
  ['ordre des 4 donjons imposé', html.includes("currentDungeon+1") && html.includes("if(currentDungeon<dungeons.length-1)playDungeonTransition(currentDungeon+1)")],
  ['transition fin de donjon', html.includes('DONJON TERMINÉ') && html.includes('PROCHAINE COMMUNAUTÉ')],
  ['progression locale', html.includes("localStorage.setItem(PROGRESS_KEY") && html.includes("localStorage.getItem(PROGRESS_KEY")],
  ['propositions aléatoires', html.includes('function shuffleOptions(options)') && html.includes('Math.random()')],
  ['paysages distincts', html.includes('function applyDungeonLandscape(index)') && html.includes('PAX_DUNGEON_LANDSCAPE') && html.includes('index===0') && html.includes('index===1') && html.includes('index===2')],
  ['paysage appliqué par donjon', html.includes('applyDungeonLandscape(currentDungeon)') && html.includes('baseHouses.forEach(h=>h.visible=false)')],
  ['ZQSD controls', html.includes('data-k="w"') && html.includes('data-k="a"') && html.includes('data-k="s"') && html.includes('data-k="d"')],
  ['interaction key', html.includes("if(e.key.toLowerCase()==='e')interact()")],
  ['flèches directionnelles', html.includes("arrowup:'w'") && html.includes("arrowleft:'a'") && html.includes("arrowdown:'s'") && html.includes("arrowright:'d'")],
  ['caméra souris', html.includes("cameraYaw") && html.includes("canvas.addEventListener('pointermove'") && html.includes("canvas.addEventListener('wheel'")],
  ['joystick tactile', html.includes('id="touchLook"') && html.includes('applyJoy') && html.includes("touchLook?.addEventListener('pointerdown'")],
  ['navigation relative caméra', html.includes("const worldX=inputX*cos+inputZ*sin") && html.includes("const worldZ=-inputX*sin+inputZ*cos")],
  ['interface immersive', html.includes('#lookHint') && html.includes('#crosshair') && html.includes('backdrop-filter:blur')],
  ['maisons stylisées', html.includes('function house(') && html.includes('windowPanel') && html.includes('doorPanel') && html.includes('const awning')],
  ['PNJ détaillés', html.includes('function npc(') && html.includes('const legL') && html.includes('const torso') && html.includes('const hair') && html.includes('isMarker')],
  ['Harmos stylisé', html.includes('heroTunic') && html.includes('const cape=') && html.includes('heroBuckle')],
  ['UI mobile compacte', html.includes('#hud{padding:10px 10px 0') && html.includes('#hud .small{display:none}') && html.includes('#dialog{left:10px;bottom:max(88px') && html.includes('#controls .ctrl{width:44px;height:44px')],
  ['UI mobile très compacte', html.includes('@media(max-width:420px) and (max-height:760px)') && html.includes('#touchLook{width:86px;height:86px}')],


  ['witness declared before npcs', html.indexOf('const witness=') < html.indexOf('const npcs=')],
];

for (const [name, ok] of checks) {
  assert.ok(ok, `ÉCHEC: ${name}`);
  console.log(`OK: ${name}`);
}

console.log(`\nSmoke tests réussis : ${checks.length}/${checks.length}`);
