const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('religion-pax-3d.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].map(m => m[1]);

assert.ok(scripts.length >= 2, 'Les scripts du jeu doivent être présents.');
for (const [index, code] of scripts.entries()) {
  try {
    new Function(code);
  } catch (error) {
    throw new Error(`Syntaxe invalide dans le script ${index + 1}: ${error.message}`);
  }
}

assert.match(html, /const PROGRESS_KEY='religion-pax-progress-v2'/);
assert.match(html, /localStorage\.setItem\(PROGRESS_KEY/);
assert.match(html, /localStorage\.getItem\(PROGRESS_KEY/);
assert.match(html, /function shuffleOptions\(options\)/);
assert.match(html, /Math\.floor\(Math\.random\(\)\*\(i\+1\)\)/);
assert.match(html, /function playDungeonTransition\(nextIndex\)/);
assert.match(html, /PROCHAINE COMMUNAUTÉ/);
assert.match(html, /DONJON TERMINÉ/);
assert.doesNotMatch(html, /function openDungeonMap\(\)/);
assert.match(html, /currentDungeon\+1.*\/4/);
assert.match(html, /if\(currentDungeon<dungeons\.length-1\)playDungeonTransition\(currentDungeon\+1\)/);

// The four dungeons must remain in their intended fixed order.
const dungeonNames = ['Le judaïsme', 'L’islam', 'Le christianisme', 'Le bouddhisme'];
let previous = -1;
for (const name of dungeonNames) {
  const pos = html.indexOf(name);
  assert.ok(pos > previous, `Ordre des donjons incorrect autour de: ${name}`);
  previous = pos;
}

// Every trial keeps three propositions; the renderer is responsible for shuffling them.
const trialBlocks = [...html.matchAll(/\\[([^\\]]+),([^\\]]+),([^\\]]+)\\],0\\]/g)];
assert.ok(trialBlocks.length >= 20, 'Les 20 épreuves doivent conserver trois propositions.');

console.log('Religion PAX — tests OK');
console.log('- syntaxe des scripts: OK');
console.log('- sauvegarde localStorage: OK');
console.log('- ordre fixe des 4 donjons: OK');
console.log('- transition de fin vers le donjon suivant: OK');
console.log('- propositions randomisées: OK');
