/* =========================================================
   SAUVEGARDE + BOOSTER GRATUIT TOUTES LES 10 MIN
   ========================================================= */
const KEY='tolerance_gmp_v1';
const FREE_MS=10*60*1000,FREE_CAP=10;
let S;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){
  try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
  if(!S||!S.col||!S.v3){
    S={t:100,col:{},deck:[],w:0,l:0,free:10,lastFree:Date.now(),v3:1};
    save();
  }
  Object.keys(S.col).forEach(id=>{if(!CARDS[id])delete S.col[id]});
  S.deck=S.deck.filter(id=>CARDS[id]);
  if(!S.lastFree)S.lastFree=Date.now();
}
function tickFree(){
  const now=Date.now();
  if(S.free>=FREE_CAP){S.lastFree=now;return}
  const n=Math.floor((now-S.lastFree)/FREE_MS);
  if(n>0){S.free=Math.min(FREE_CAP,S.free+n);S.lastFree+=n*FREE_MS;if(S.free>=FREE_CAP)S.lastFree=now;save();
    if(document.querySelector('#menu.on'))renderMenu();
    if(document.querySelector('#booster.on')&&!PK)renderBooster();}
}
function freeLeft(){const ms=Math.max(0,FREE_MS-(Date.now()-S.lastFree));const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
setInterval(()=>{if(!S)return;tickFree();document.querySelectorAll('[data-timer]').forEach(e=>e.textContent=S.free>=FREE_CAP?'réserve pleine':freeLeft())},1000);
const owned=id=>S.col[id]||0;

/* =========================================================
   UTILITAIRES
   ========================================================= */
const $=q=>document.querySelector(q);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const sleep=ms=>new Promise(r=>setTimeout(r,ms*(typeof G!=="undefined"&&G&&window.DUEL_SPEED?window.DUEL_SPEED:1)));
function toast(t,d){const e=$('#toast');e.classList.toggle('top',!!(document.querySelector('#dlg.on')||document.querySelector('#modal.on')));e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),d||2200)}
function gearSVG(color,r=100){return `<path d="${gearPath(r,14,16)}" fill="none" stroke="${color}" stroke-width="5"/><circle r="${r*.38}" fill="none" stroke="${color}" stroke-width="5"/><circle r="${r*.12}" fill="${color}"/>`}
$('#gearLogo').innerHTML=gearSVG('#16181d');
const KWRE=/(Garde|Rapide|Bouclier|Rupture|Rendement|Mise en service|Fin de vie|Fin de tour|Gèle|gèle|Jumeau numérique|Binôme|Pièce de puzzle)/g;
const fmt=t=>(t||'').replace(KWRE,'<b>$1</b>');

function cardHTML(id,cls='',ov){
  const d=CARDS[id],f=FAM[d.f],r=RAR[d.r];
  const a=ov?ov.atk:d.a,h=ov?ov.hp:d.h;
  const typ=d.stu?`Élève · Gr. ${d.stu.g} · ${statsOf(id).price} 🎟`:(d.t==='u'?'Unité':d.t==='f'?'🏞️ Terrain':'Méthode');
  const hv=hsh(id+'#da');const st=d.stu?statsOf(id):null;const full=(d.r==='L'||d.r==='M')&&!d.stu;
  const dv=`bg${hv%10} fr${(hv>>>5)%7}${full?' full':''}`;const ac=`hsl(${(hv>>>9)%360} 72% 55%)`;
  return `<div class="card r-${d.r} ${d.t==='f'?'terrain':''} ${dv} ${cls}" style="--fc:${f.c};--rc:${r.c};--ac:${ac}" data-id="${id}"><div class="c-in">
  <div class="c-top"><span class="c-cost">${d.c}</span><span class="c-name">${d.n}</span></div>
  <div class="c-art">${artSVG(id)}${st?`<span class="c-ovr">${st.ovr}<small>GÉN</small><i>${st.style.slice(0,3).toUpperCase()}</i></span>`:''}<span class="c-fam">${f.n}</span><span class="c-no">${d.tok?'jeton':String(d.no).padStart(3,'0')+'/'+NTOT}</span></div>
  <div class="c-type">${typ}</div>
  <div class="c-box"><div class="c-txt">${fmt(d.x)||'<span style="opacity:.45">—</span>'}</div>${st?statsHTML(id)+`<div class="c-price">Valeur ${st.price} 🎟</div>`+(cls.includes('lg')&&d.fl?`<div class="c-fl">${d.fl}</div>`:''):d.fl?`<div class="c-fl">${d.fl}</div>`:''}</div>
  <div class="c-bot">${d.t==='u'?`<span class="c-atk">${a}</span>`:'<span style="width:2.45em"></span>'}<span class="c-gem">${r.n}</span>${d.t==='u'?`<span class="c-hp">${h}</span>`:'<span style="width:2.45em"></span>'}</div></div></div>`;
}
const backHTML=()=>`<div class="cback"><svg viewBox="-110 -110 220 220">${gearSVG('#f26b1d')}</svg><b>TOLÉRANCE</b></div>`;

/* =========================================================
   NAVIGATION
   ========================================================= */
function go(id){
  if(typeof PH!=='undefined'&&PH.open){if(PH_APPS_SCREENS.includes(id)){phoneOpenScreen(id);return}if(id==='menu'){phoneHomeScreen();return}closePhone(true)}
  if(id!=='menu'&&T3&&T3.menu)menuLeave();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
  $('#'+id).classList.add('on');$('#'+id).scrollTop=0;
  ({menu:renderMenu,story:openStory,play:renderPlay,booster:()=>{PK=null;renderBooster()},collection:renderColl,deck:renderDeck})[id]?.();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
function tixAll(){document.querySelectorAll('[data-tix]').forEach(e=>e.textContent='🎟 '+S.t)}
function renderMenu(){setTimeout(()=>{try{qBadge();phoneBadges()}catch(e){}},0);
  const uniq=COLL.filter(id=>owned(id)).length;try{const s=stS(),ch=$('#mChips'),pl=$('#mPlay span');const started=s.intro||uniq>0;if(pl)pl.textContent=started?'Continuer l’aventure':'Jouer';
    if(ch)ch.innerHTML=started?`<b><i>🧩</i>${piecesFound()}/4 pièces</b><b><i>🎓</i>${Object.keys(s.tw||{}).length} profs battus</b><b><i>🃏</i>${uniq}/${NTOT} cartes</b><b><i>🎟</i>${S.t} tickets</b>`:''}catch(e){}const f=$('#mFoot');if(f)f.textContent=`${uniq}/${NTOT} cartes · ${S.t} tickets · campus de la Fleuriaye, Carquefou`;
  setTimeout(menuScene,30);
}

/* =========================================================
   CHOIX ADVERSAIRE
   ========================================================= */
const OPP=[
 {k:0,n:'Les GEII',av:'⚡',lvl:'BUT1 · facile',d:"Le département voisin. Ils câblent bien, mais ils usinent mal.",rar:['C','PC'],rew:60,smart:false},
 {k:1,n:'Les QLIO',av:'📦',lvl:'BUT2 · moyen',d:"Experts en flux et en logistique. Ils ont un Kanban pour tout.",rar:['C','PC','R','E','P'],rew:90,smart:true},
 {k:2,n:'Le Jury de soutenance',av:'🧑‍⚖️',lvl:'BUT3 · difficile',d:"Ils ont lu ton rapport. En entier. Et ils ont des légendaires.",rar:['C','PC','R','E','L','P'],rew:140,smart:true},
];
function renderPlay(){
  tixAll();
  $('#opps').innerHTML=OPP.map(o=>`<button class="opp" data-opp="${o.k}"><span class="av">${o.av}</span><h3>${o.n}</h3><p>${o.d}</p><div class="tags"><span class="tag">${o.lvl}</span><span class="tag">victoire +${o.rew} 🎟</span></div></button>`).join('');
  $('#deckNote').textContent=S.deck.length===DECK?`Ton deck : ${DECK} cartes, prêt.`:`Ton deck a ${S.deck.length}/${DECK} cartes : il sera complété avec tes cartes, puis avec des cartes communes prêtées si besoin. Ouvre tes boosters d'abord !`;
}
$('#opps').addEventListener('click',e=>{const b=e.target.closest('[data-opp]');if(b)startGame(+b.dataset.opp)});

