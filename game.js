const SAVE_KEY="gardiens-partie-1";
const state={scene:"intro",trust:0,parts:0,journal:[],met:[]};
const people=[
 {id:"lina",name:"Lina",role:"charpentière",part:"La structure",value:"écouter",text:"« J'ai construit la première pièce. Elle ne suffit pas. Avant de me demander de réparer, demande-moi pourquoi je pense que le pont doit être construit ainsi. »"},
 {id:"samir",name:"Samir",role:"veilleur",part:"La corde",value:"vérifier",text:"« J'entends beaucoup de choses sur les gens de l'autre rive. Je préfère les rencontrer moi-même avant de les croire. »"},
 {id:"noa",name:"Noa",role:"passeuse",part:"Le lien",value:"coopérer",text:"« Je connais le courant. Pour traverser, chacun devra apporter quelque chose que les autres n'ont pas. »"}
];
const $=s=>document.querySelector(s);
function save(){localStorage.setItem(SAVE_KEY,JSON.stringify(state))}
function load(){try{Object.assign(state,JSON.parse(localStorage.getItem(SAVE_KEY))||{})}catch{}}
function renderHUD(){$("#trust").textContent=state.trust;$("#parts").textContent=state.parts;$("#journal").textContent=state.journal.length}
function say(speaker,text){$("#dialogue").innerHTML='<p class="speaker">'+speaker+'</p><p>'+text+'</p>'}
function choices(items){$("#choices").innerHTML=items.map((x,i)=>'<button data-choice="'+i+'">'+x.label+'</button>').join("");items.forEach((x,i)=>document.querySelector('[data-choice="'+i+'"]').onclick=x.action)}
function journalAdd(word){if(!state.journal.includes(word)){state.journal.push(word);renderHUD()}}
function drawBridge(){$("#bridgePieces").innerHTML=Array.from({length:state.parts},()=>'<span class="piece"></span>').join("")}
function intro(){
 state.scene="rumor"; say("Le carnet du héros","Un gouffre coupe le chemin. Au loin, quelqu'un murmure : « C'est sûrement l'autre rive qui a détruit le pont. »");
 choices([
  {label:"Croire la rumeur",action:()=>{say("Le héros","Tu ne sais pas si c'est vrai. Tu décides pourtant de partir avec cette idée en tête.");$("#message").textContent="Une rumeur peut sembler pratique… mais elle n'est pas encore un fait."; verify();}},
  {label:"L'ignorer",action:()=>{say("Le héros","Tu passes ton chemin. Mais une question reste dans ton esprit : et si la rumeur était fausse ?");verify();}},
  {label:"Aller vérifier",action:()=>{state.trust++;journalAdd("vérifier");say("Le héros","Tu ne sais pas encore qui a raison. Alors tu vas rencontrer les personnes concernées.");verify();}}
 ]);renderHUD()
}
function verify(){state.scene="people";choices([]);$("#people").innerHTML=people.map(p=>'<article class="person" data-id="'+p.id+'"><h2>'+p.name+'</h2><div class="role">'+p.role+'</div><p>'+p.text+'</p><button>Écouter</button></article>').join("");people.forEach(p=>document.querySelector('[data-id="'+p.id+'"] button').onclick=()=>meet(p))}
function meet(p){if(state.met.includes(p.id))return;state.met.push(p.id);state.trust++;state.parts++;journalAdd(p.value);const card=document.querySelector('[data-id="'+p.id+'"]');card.classList.add("done");card.querySelector("button").textContent="Écouté ✓";drawBridge();renderHUD();$("#message").textContent=p.name+" te confie : "+p.part+".";if(state.parts===3)finish()}
function finish(){state.scene="ending";$("#people").innerHTML="";say("Le pont s'éveille","Les trois contributions s'assemblent. Aucune n'était suffisante seule.");$("#choices").innerHTML=`<div class="ending"><h2>Partie 1 terminée</h2><p>Tu découvres une inscription sous le pont :</p><p><strong>« Celui qui veut séparer les rives commence toujours par raconter une histoire sur l'autre rive. »</strong></p><p>Le symbole gravé à côté ressemble à une page déchirée. Quelqu'un semble vouloir empêcher les habitants de se rencontrer.</p></div>`;$("#message").textContent="Nouvel indice : quelqu'un cherche à transformer les différences en méfiance.";save()}
function reset(){localStorage.removeItem(SAVE_KEY);location.reload()}
$("#reset").onclick=reset;load();drawBridge();renderHUD();intro();
