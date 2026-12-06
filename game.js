const state={trust:0,parts:0,met:new Set()};
const people=[
 {id:"lina",name:"Lina",role:"La charpentière",text:"« J'ai construit la première pièce. Mais elle ne suffit pas. Avant de me demander de réparer, demande-moi pourquoi je pense que le pont doit être construit ainsi. »",part:"La structure"},
 {id:"samir",name:"Samir",role:"Le veilleur",text:"« Je peux sécuriser le passage. Certains habitants racontent des choses sur les autres rives. Je préfère les rencontrer moi-même avant de les croire. »",part:"La corde"},
 {id:"noa",name:"Noa",role:"La passeuse",text:"« Je connais le courant. Pour traverser, il faudra aussi faire confiance à ceux qui ne pensent pas comme nous. »",part:"Le lien"}
];
const $=s=>document.querySelector(s);
function render(){ $("#trust").textContent=state.trust; $("#parts").textContent=state.parts; $("#bridgePieces").innerHTML=Array.from({length:state.parts},()=>'<span class="piece"></span>').join(""); }
function meet(p){
 if(state.met.has(p.id)) return;
 state.met.add(p.id); state.trust++; state.parts++;
 const card=document.querySelector('[data-id="'+p.id+'"]'); card.classList.add("done");
 card.querySelector("button").textContent="Rencontre accomplie ✓";
 $("#message").textContent=p.name+" t'a confié : "+p.part+". Tu as écouté avant d'agir.";
 render();
 if(state.parts===3) win();
}
function win(){
 $("#dialogue").innerHTML='<p class="speaker">Le pont s’éveille</p><p>Les trois pièces s’assemblent. Aucune n’était suffisante seule. Le héros comprend la première règle des Gardiens du Lien : <strong>la différence n’est pas un obstacle à supprimer, mais une réalité à comprendre et à relier.</strong></p>';
 $("#people").hidden=true;
 $("#message").textContent="Premier passage réussi. La véritable aventure commence de l'autre côté.";
}
function start(){
 $("#dialogue").hidden=true; $("#people").hidden=false;
 $("#people").innerHTML=people.map(p=>`<article class="person" data-id="${p.id}"><h2>${p.name}</h2><strong>${p.role}</strong><p>${p.text}</p><button>Écouter</button></article>`).join("");
 $("#people").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>meet(people[i]));
}
document.querySelector("[data-start]").onclick=start; render();
