const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('religion-pax-3d.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);

assert.ok(scripts.length >= 2, 'Les scripts du jeu doivent être présents.');
for (const [index, code] of scripts.entries()) {
  try {
    new Function(code);
  } catch (error) {
    throw new Error(`Syntaxe invalide dans le script ${index + 1}: ${error.message}`);
  }
}

assert.match(html, /const PROGRESS_KEY='religion-pax-progress-v3'/);
assert.match(html, /localStorage\.setItem\(PROGRESS_KEY/);
assert.match(html, /localStorage\.getItem\(PROGRESS_KEY/);
assert.match(html, /version:3/);
assert.match(html, /position:\{x:player\.position\.x,y:player\.position\.y,z:player\.position\.z\}/);
assert.match(html, /saved\.position&&Number\.isFinite\(saved\.position\.x\)/);
assert.match(html, /function clearProgress\(\)/);
assert.match(html, /function shuffleOptions\(options\)/);
assert.match(html, /Math\.floor\(Math\.random\(\)\*\(i\+1\)\)/);
assert.match(html, /function playDungeonTransition\(nextIndex\)/);
assert.match(html, /PROCHAINE COMMUNAUTÉ/);
assert.match(html, /DONJON TERMINÉ/);
assert.doesNotMatch(html, /function openDungeonMap\(\)/);
assert.match(html, /currentDungeon\+1.*\/4/);
assert.match(html, /if\(currentDungeon<dungeons\.length-1\)playDungeonTransition\(currentDungeon\+1\)/);
assert.match(html, /function applyDungeonLandscape\(index\)/);
assert.match(html, /PAX_DUNGEON_LANDSCAPE/);
assert.match(html, /const groundSegments=isMobile\?20:32;const groundGeo=new THREE\.PlaneGeometry\(70,70,groundSegments,groundSegments\)/);
assert.match(html, /const isMobile=matchMedia\('\(max-width:799px\)'\)/);
assert.match(html, /antialias:!isMobile/);
assert.match(html, /devicePixelRatio,isMobile\?1\.15:1\.6/);
assert.match(html, /isMobile\?1024:1536/);
assert.match(html, /function rock\(x,z,s=1/);
assert.match(html, /function shrub\(x,z,s=1/);
assert.match(html, /function grassTuft\(x,z,s=1/);
assert.match(html, /function stonePath\(x,z,w,d/);
assert.match(html, /function pond\(x,z,w,d/);
assert.match(html, /function mountainBackdrop\(c1,c2\)/);
assert.match(html, /function scatterField\(index\)/);
assert.match(html, /function temple\(x,z,w,d,h,wall,roof\)/);
assert.match(html, /function dome\(x,z,r,c\)/);
assert.match(html, /baseHouses\.forEach\(h=>h\.visible=false\)/);
assert.match(html, /index===0/);
assert.match(html, /index===1/);
assert.match(html, /index===2/);
assert.match(html, /else\{/);
assert.ok((html.match(/applyDungeonLandscape\(currentDungeon\)/g)||[]).length >= 2, 'Le paysage doit être appliqué au chargement et à chaque changement de donjon.');


// The four dungeons must remain in their intended fixed order.
const dungeonNames = ['Le judaïsme', 'L’islam', 'Le christianisme', 'Le bouddhisme'];
let previous = -1;
for (const name of dungeonNames) {
  const pos = html.indexOf(name);
  assert.ok(pos > previous, `Ordre des donjons incorrect autour de: ${name}`);
  previous = pos;
}

// Every trial keeps three propositions; the renderer is responsible for shuffling them.
const answerSets = (html.match(/\],0\]/g) || []).length;
assert.ok(answerSets >= 20, 'Les 20 épreuves doivent conserver trois propositions.');

console.log('Religion PAX — tests OK');
console.log('- syntaxe des scripts: OK');
console.log('- sauvegarde localStorage: OK');
console.log('- ordre fixe des 4 donjons: OK');
console.log('- transition de fin vers le donjon suivant: OK');
console.log('- propositions randomisées: OK');
console.log('- paysages distincts par donjon: OK');
