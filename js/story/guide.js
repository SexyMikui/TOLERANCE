/* =====================================================================
   GUIDE DU JOUEUR
   · une balise lumineuse (colonne orange) au-dessus de la personne à aller voir,
     ou au-dessus de la porte à prendre si elle est dans un autre lieu
   · une flèche + distance sous l'objectif, en haut à gauche
   · « 📖 Histoire » : le résumé de l'histoire jusqu'ici, chapitre par chapitre,
     les commandes et un petit lexique (ECTS, heures, établi…)
   · « ❓ Que faire ? » : l'objectif expliqué simplement, avec le trajet
   · un tutoriel de 4 bulles la première fois qu'on arrive sur le campus
   ===================================================================== */
(function(){
const G2={t:0,target:null,path:null};window.GUIDE=G2;
const guideOn=()=>{try{return stS().guide!==0}catch(e){return true}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapName=k=>(MAPS[k]&&MAPS[k].name)||k;

/* ---------- qui faut-il aller voir ? ---------- */
function targetIds(){
  const s=stS(),qs=qsS();
  const fromStep=q=>{const st=qs[q.id];const step=q.steps[st.st];if(!step)return[];
    if(step.npc)return[step.npc];if(step.any)return step.any.filter(x=>!(st.got||[]).includes(x));return[]};
  const tq=QS.find(q=>q.id===s.track&&qs[q.id]&&!qs[q.id].done);if(tq)return{ids:fromStep(tq),why:tq.n};
  if(!s.intro)return{ids:['deleg'],why:'La rentrée'};
  if(piecesFound()<4)return{ids:['tech','cao','lean','maths'].filter(k=>!s.won[k]),why:'Épreuves de la rentrée'};
  if(!s.won.cheffe)return{ids:['cheffe'],why:'Le duel de la direction'};
  for(const id of (window.MAIN_CHAIN||['nuit','audit','diplome'])){const q=QS.find(x=>x.id===id);if(!q)continue;
    if(!qs[id]&&(!q.req||q.req(s)))return{ids:[q.giver||'cheffe'],why:q.n};
    if(qs[id]&&!qs[id].done)return{ids:fromStep(q),why:q.n}}
  const aq=QS.find(q=>qs[q.id]&&!qs[q.id].done);if(aq)return{ids:fromStep(aq),why:aq.n};
  const nq=QS.find(q=>!qs[q.id]&&(!q.req||q.req(s)));if(nq)return{ids:[nq.giver],why:nq.n};
  return{ids:[],why:''};
}
let NPC_CACHE=null,NPC_T=0;
function npcIndex(){const now=performance.now();if(NPC_CACHE&&now-NPC_T<4000)return NPC_CACHE;const idx={};
  for(const k in MAPS){let l=[];try{l=MAPS[k].npcs()}catch(e){}l.forEach(n=>{(idx[n.id]=idx[n.id]||[]).push({map:k,x:n.x,y:n.y,n:n.n})})}
  NPC_CACHE=idx;NPC_T=now;return idx}
/* plus court chemin entre deux lieux par les portes (la Mégane sert de raccourci vers les lieux sans porte) */
function route(from,to,hid){if(from===to)return[];const prev={[from]:null},q=[from];
  while(q.length){const m=q.shift();for(const e of (MAPS[m].exits||[])){if((e.hidden&&!hid)||!MAPS[e.to]||e.to in prev)continue;prev[e.to]={m,e};if(e.to===to){const p=[];let c=to;while(prev[c]){p.unshift(prev[c]);c=prev[c].m}return p}q.push(e.to)}}
  return hid?null:route(from,to,true)}
function resolve(){
  const T=targetIds();G2.why=T.why;if(!T.ids.length||!ST)return null;const idx=npcIndex(),here=ST.map;
  let best=null;
  for(const id of T.ids){for(const loc of (idx[id]||[])){
    if(loc.map===here){const d=Math.hypot(loc.x-ST.x,loc.y-ST.y);if(!best||best.r.length||d<best.d)best={id,loc,r:[],d}}
    else{const r=route(here,loc.map);if(r&&(!best||(best.r.length&&r.length<best.r.length)))best={id,loc,r,d:1e9}
      else if(!r&&!best){const meg=(idx.megane||[]).find(l=>l.map===here);best={id,loc,r:null,car:meg?{map:here,x:meg.x,y:meg.y}:null,d:1e9}}}}}
  return best}

/* ---------- balise 3D ---------- */
function beacon(){if(G2.b||!T3||!T3.scene)return G2.b;const g=new THREE.Group();
  const col=new THREE.Mesh(new THREE.CylinderGeometry(.75,1.1,70,20,1,true),new THREE.MeshBasicMaterial({color:'#ff8a3d',transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));col.position.y=35;g.add(col);
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.75),new THREE.MeshStandardMaterial({color:'#ffb15c',emissive:'#ff7a1a',emissiveIntensity:1.4,roughness:.3}));gem.position.y=7.4;g.add(gem);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,40),new THREE.MeshBasicMaterial({color:'#ff9a4a',transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.12;g.add(ring);
  g.userData={gem,ring,col};g.visible=false;T3.scene.add(g);G2.b=g;return g}
function targetPos(best){if(!best)return null;
  if(!best.r)return best.car?{x:best.car.x,z:best.car.y,lab:'Prends la Mégane d’Amaury'}:null;
  if(!best.r.length){const c=T3&&T3.chars&&T3.chars[best.id];if(c&&c.g){const w=typeof charWP==='function'?charWP(c):c.g.position;return{x:w.x,z:w.z,lab:best.loc.n}}return{x:best.loc.x,z:best.loc.y,lab:best.loc.n}}
  const e=best.r[0].e;return{x:e.x,z:e.y,lab:'Porte : '+(e.label||mapName(e.to))}}

/* ---------- HUD : flèche + distance ---------- */
function hud(){let el=document.getElementById('gdHud');if(el)return el;el=document.createElement('div');el.id='gdHud';
  el.innerHTML=`<div class="gd-dir"><i id="gdArr">➤</i><span id="gdTxt"></span></div><div class="gd-btns"><button id="gdStory" title="L’histoire jusqu’ici">📖 Histoire</button><button id="gdWhat" title="Que dois-je faire ?">❓ Que faire ?</button></div>`;
  const st=document.getElementById('story');st&&st.appendChild(el);
  el.querySelector('#gdStory').onclick=e=>{e.stopPropagation();openStoryBook()};el.querySelector('#gdWhat').onclick=e=>{e.stopPropagation();openWhatNow()};
  const ot=document.getElementById('objTrack');if(ot){ot.style.cursor='pointer';ot.title='Que faire ? (clic)';ot.addEventListener('click',e=>{e.stopPropagation();openWhatNow()})}
  return el}

function tick(dt){
  if(!T3||!T3.active||!ST){if(G2.b)G2.b.visible=false;return}
  const el=hud();G2.t-=dt;if(G2.t<=0){G2.t=.5;try{G2.target=resolve()}catch(e){G2.target=null}}
  const on=guideOn()&&!T3.fight&&!ST.dlg&&!window.INTRO_ON;const tp=on?targetPos(G2.target):null;const b=beacon();
  el.classList.toggle('off',!tp);
  if(!b)return;b.visible=!!tp;if(!tp)return;
  const y=typeof heightAt==='function'?heightAt(tp.x,tp.z):0;b.position.set(tp.x,y,tp.z);
  const t=T3.t||0;b.userData.gem.rotation.y+=dt*2;b.userData.gem.position.y=7.4+Math.sin(t*2.4)*.45;const s=1+((t*.8)%1)*.8;b.userData.ring.scale.set(s,s,s);b.userData.ring.material.opacity=.75*(1-((t*.8)%1));
  const near=Math.hypot(tp.x-ST.x,tp.z-ST.y);b.userData.col.material.opacity=near<8?.08:.22;
  /* flèche relative à la caméra */
  const ya=(T3.yawS??YAW),fx=-Math.sin(ya),fz=-Math.cos(ya),rx=Math.cos(ya),rz=-Math.sin(ya),dx=tp.x-ST.x,dz=tp.z-ST.y;
  const ang=Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz);const arr=el.querySelector('#gdArr');arr.style.transform=`rotate(${(ang*180/Math.PI-90).toFixed(1)}deg)`;
  const m=Math.round(near/2.45);el.querySelector('#gdTxt').innerHTML=`<b>${near<4?'Tu y es !':m+' m'}</b> · ${esc(tp.lab)}`;
}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{tick(dt)}catch(e){console.warn('guide',e)}}}
{const _g=go;go=function(id){const r=_g.apply(this,arguments);if(id!=='story'&&G2.b)G2.b.visible=false;if(id==='story')setTimeout(maybeTutorial,1500);return r}}

/* ---------- « Que faire ? » ---------- */
function openWhatNow(){const o=curObjective(),best=resolve();let how='';
  if(best&&best.r&&best.r.length)how=`<p class="gw-route">🗺️ Trajet : <b>${esc(mapName(ST.map))}</b>${best.r.map(x=>` → <b>${esc(mapName(x.e.to))}</b>`).join('')}</p><p class="dsmall">Suis la colonne de lumière orange : elle indique la porte à prendre.</p>`;
  else if(best&&best.r&&!best.r.length)how=`<p class="gw-route">📍 C’est ici, dans <b>${esc(mapName(ST.map))}</b>.</p><p class="dsmall">La colonne de lumière orange est au-dessus de <b>${esc(best.loc.n)}</b>. Approche-toi et appuie sur <kbd>E</kbd> (ou le bouton en bas).</p>`;
  else if(best&&best.car)how=`<p class="gw-route">🚗 Ce lieu n’a pas de porte : monte dans <b>la Mégane d’Amaury</b> pour y aller.</p>`;
  modal(`<div class="mbox gw"><div class="gw-ic">🧭</div><h3>${esc(o.h)}</h3><p class="gw-obj">${esc(o.t)}</p>${how}
   <div class="gw-tips"><div><b>💬 Parler</b><span>Approche-toi d’un personnage et appuie sur E.</span></div><div><b>⚔️ Duel</b><span>Les profs te défient aux cartes : gagne pour avancer.</span></div><div><b>📱 Téléphone</b><span>Touche T : boosters, deck, journal, carte.</span></div></div>
   <div class="acts"><button class="btn" id="gwBook">📖 L’histoire</button><button class="btn pri" data-x>C’est parti</button></div></div>`);
  const bb=document.getElementById('gwBook');if(bb)bb.onclick=openStoryBook}

/* ---------- le livre de l'histoire ---------- */
function storyChapters(){const s=stS(),qs=qsS(),won=s.won||{},n=piecesFound();
  const qd=id=>qs[id]&&qs[id].done;
  return[
   {t:'Prologue · La rentrée',done:!!s.intro,txt:'Septembre, campus de la Fleuriaye à Carquefou. Tu fais ta rentrée en BUT Génie Mécanique et Productique à l’IUT de Nantes. Mais l’ambiance est tendue : la halle technologique, le cœur du département, est menacée par un audit. Eliott Bureau, le délégué, t’explique la tradition : avant tout, il faut passer les épreuves de la rentrée.'},
   {t:'Chapitre 1 · Les épreuves de la rentrée',done:n>=4,prog:`${n}/4`,txt:'Quatre profs te défient aux cartes, et chacun remet une pièce gravée à ceux qui le battent. Épreuve A : le technicien d’atelier (Grégoire Beau). B : Sébastien Le Loch en salle CAO. C : Tony Maurin en salle d’organisation. D : Isabelle Nicolleau en maths. Tous sont dans le département GMP.',lock:!s.intro},
   {t:'Chapitre 2 · Le duel de la direction',done:!!won.cheffe,txt:'La dernière épreuve : Pierre Malige, le chef du département. Il cherche des étudiants solides pour défendre la halle face à l’audit, et il joue avec son deck le plus solide.',lock:n<4},
   {t:'Chapitre 3 · La nuit à la halle',done:qd('nuit'),txt:'Tu as passé les épreuves… mais cette nuit, la Bellotti s’est arrêtée en plein cycle : broche bloquée, alarme, pièce à moitié usinée. À trois semaines de l’audit, le technicien a besoin de toi pour comprendre ce qui s’est passé.',lock:!won.cheffe},
   {t:'Chapitre 4 · L’audit',done:qd('audit'),txt:'Hélène Verdier, du cabinet Optimax, attend dans le hall. Elle doit décider si la halle technologique coûte trop cher. Elle ne connaît pas l’usinage, mais elle connaît les chiffres : à toi de la convaincre.',lock:!qd('nuit')},
   {t:'Saison 2 · Le Grand Prix des IUT',done:qd('s2c8'),prog:(window.S2_IDS?S2_IDS.filter(qd).length+'/'+S2_IDS.length:''),txt:'Pierre Malige inscrit le département au Grand Prix des IUT. Monte une équipe, écris le cahier des charges, conçois la Fleuriaye-01, usine ses pièces, trouve 2 000 € de sponsors, fais-la homologuer… et découvre qui a saboté la voiture la veille de la course face à Saint-Nazaire.',lock:!qd('audit')},
   {t:'Chapitre 5 · Le diplôme',done:qd('diplome'),txt:'La dernière ligne droite : pour valider ton BUT GMP, termine au moins six quêtes du département et bats au moins dix enseignants en duel.',lock:!qd('s2c8')},
   {t:'Et après…',done:false,txt:'Le Tournoi des GMP (Angers, Le Mans, Rennes), la MRC League, les sorties à Nantes en Mégane, les quêtes du secrétariat et du Super U… et 1 332 cartes à collectionner.',lock:!qd('diplome')},
  ]}
function openStoryBook(){const ch=storyChapters();const cur=ch.findIndex(c=>!c.done);const o=curObjective();
  modal(`<div class="mbox gbook"><h3>📖 L’histoire jusqu’ici</h3>
   <div class="gb-tabs"><button class="on" data-gt="h">Histoire</button><button data-gt="c">Commandes</button><button data-gt="l">Lexique</button></div>
   <div class="gb-p" data-gp="h">
    <div class="gb-now"><small>Objectif actuel</small><b>${esc(o.h)}</b><span>${esc(o.t)}</span></div>
    ${ch.map((c,i)=>`<div class="gb-ch ${c.done?'ok':i===cur?'cur':c.lock?'lock':''}"><span class="gb-n">${c.done?'✓':i===cur?'▶':c.lock?'🔒':i}</span><div><b>${esc(c.t)}${c.prog?` <code>${c.prog}</code>`:''}</b><p>${c.lock?'Termine le chapitre précédent pour lire la suite.':esc(c.txt)}</p></div></div>`).join('')}
   </div>
   <div class="gb-p" data-gp="c" hidden>
    <div class="gb-keys">
     <div><kbd>Z</kbd><kbd>Q</kbd><kbd>S</kbd><kbd>D</kbd> / <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / flèches<span>Marcher (Maj : courir)</span></div>
     <div><kbd>Clic droit</kbd> ou toucher le sol<span>Aller à un endroit</span></div>
     <div><kbd>E</kbd><span>Parler, entrer, ramasser</span></div>
     <div><kbd>T</kbd><span>Téléphone : boosters, deck, collection, journal</span></div>
     <div><kbd>M</kbd><span>Carte complète</span></div>
     <div><kbd>F</kbd><span>Monter / descendre de voiture</span></div>
     <div><kbd>A</kbd> <kbd>R</kbd><span>Tourner la caméra (ou glisser la souris)</span></div>
     <div><kbd>Échap</kbd><span>Libérer la souris</span></div>
    </div>
   </div>
   <div class="gb-p" data-gp="l" hidden>
    <dl class="gb-lex">
     <dt>ECTS</dt><dd>Tes points de vie en duel (30 au départ). À 0, tu es ajourné.</dd>
     <dt>Heures ⏱</dt><dd>L’énergie pour jouer des cartes. +1 par tour, jusqu’à 10.</dd>
     <dt>Établi</dt><dd>Ta zone de jeu : 6 unités maximum.</dd>
     <dt>Unité</dt><dd>Machine, prof, élève… elle reste sur l’établi et attaque au tour suivant.</dd>
     <dt>Méthode</dt><dd>Carte à effet immédiat (lean, maths, logiciels…).</dd>
     <dt>Terrain</dt><dd>Carte qui reste en jeu et renforce un type d’unités.</dd>
     <dt>🛡 Garde</dt><dd>L’adversaire doit l’abattre en premier.</dd>
     <dt>⚡ Rapide</dt><dd>Attaque dès son arrivée.</dd>
     <dt>✨ Bouclier</dt><dd>Ignore les premiers dégâts.</dd>
     <dt>☠ Rupture</dt><dd>Détruit toute unité qu’elle blesse.</dd>
     <dt>Booster</dt><dd>5 cartes. Un gratuit toutes les 10 min, sinon 100 🎟.</dd>
     <dt>🎟 Tickets RU</dt><dd>La monnaie du jeu : gagne des duels et des quêtes.</dd>
    </dl>
   </div>
   <div class="acts"><button class="btn" id="gbIntro">🎬 Revoir l’introduction</button><button class="btn pri" data-x>Fermer</button></div></div>`);
  {const bi=document.getElementById('gbIntro');if(bi)bi.onclick=()=>{closeModal();if(!document.querySelector('#story.on'))go('story');setTimeout(()=>window.INTRO&&INTRO.play(),document.querySelector('#story.on')?200:3000)}}
  document.querySelectorAll('#modal [data-gt]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#modal [data-gt]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#modal [data-gp]').forEach(p=>p.hidden=p.dataset.gp!==b.dataset.gt)})}
window.openStoryBook=openStoryBook;window.openWhatNow=openWhatNow;G2.resolve=resolve;G2.route=route;

/* ---------- tutoriel de bienvenue ---------- */
const TUTO=[
 ['#objTrack','📍 Ton objectif','Il est toujours affiché ici. Clique dessus si tu ne sais plus quoi faire.'],
 ['#gdHud','🧭 Le guide','La flèche et la colonne de lumière orange te montrent où aller.'],
 ['#phBtn','📱 Ton téléphone','Touche T : ouvre tes boosters (10 gratuits !), règle ton deck, lis ton journal.'],
 ['#gdStory','📖 L’histoire','Un résumé de l’aventure, les commandes et le vocabulaire du jeu.'],
];
function maybeTutorial(){try{const s=stS();if(s.tuto70||window.INTRO_ON||!document.querySelector('#story.on')||document.querySelector('#modal.on')||document.querySelector('#cine.on'))return;s.tuto70=1;save();showTuto(0)}catch(e){}}
function showTuto(i){document.querySelectorAll('.gd-tip').forEach(e=>e.remove());if(i>=TUTO.length)return;const [sel,h,t]=TUTO[i];const tg=document.querySelector(sel);
  if(!tg||!tg.offsetParent){showTuto(i+1);return}
  const r=tg.getBoundingClientRect();const d=document.createElement('div');d.className='gd-tip';
  d.innerHTML=`<small>${i+1}/${TUTO.length}</small><b>${h}</b><p>${t}</p><div><button data-sk>Passer</button><button data-nx class="pri">${i<TUTO.length-1?'Suivant':'Compris !'}</button></div>`;
  document.body.appendChild(d);const w=d.offsetWidth,hh=d.offsetHeight;
  let x=r.left+r.width/2-w/2,y=r.bottom+12;if(y+hh>innerHeight-10){y=r.top-hh-12;d.classList.add('up')}
  x=Math.max(10,Math.min(innerWidth-w-10,x));d.style.left=x+'px';d.style.top=y+'px';
  tg.classList.add('gd-focus');const done=()=>{tg.classList.remove('gd-focus');d.remove()};
  d.querySelector('[data-nx]').onclick=()=>{done();showTuto(i+1)};d.querySelector('[data-sk]').onclick=()=>done()}
window.replayTutorial=()=>{stS().tuto70=0;save();maybeTutorial()};
})();
