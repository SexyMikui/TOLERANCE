/* =====================================================================
   TABLEAU DES MISSIONS (BDE) — du contenu qui ne s'arrête jamais
   Trois missions par jour, tirées au hasard, plus difficiles à mesure
   qu'on en termine. Elles avancent toutes seules pendant qu'on joue ;
   on récupère la récompense auprès de Lisa (hall) ou dans le journal 📜.
   Les trois réussies le même jour = un booster bonus.
   ===================================================================== */
(function(){
if(typeof QE2==='undefined')return;
const T=[
 ['win','Gagne {n} duels',[2,3,4],60],['kill','Détruis {n} unités adverses',[8,12,16],50],['play','Joue {n} cartes',[12,18,25],45],
 ['play_f:CON','Joue {n} cartes Conception',[4,6,8],50],['play_f:PRO','Joue {n} cartes Productique',[4,6,8],50],['play_f:LEAN','Joue {n} cartes Lean & Orga',[3,5,7],50],
 ['play_f:SCI','Joue {n} cartes Sciences',[4,6,8],50],['play_f:CAMP','Joue {n} cartes Campus',[4,6,8],50],['stu','Joue {n} élèves de la promo',[3,5,7],55],
 ['terr','Pose {n} terrains',[1,2,3],55],['pack','Ouvre {n} boosters',[1,2,3],35],['mach','Usine {n} pièces à la halle',[1,2,3],70],
 ['talk','Discute avec {n} personnes',[5,8,12],40],['gift','Ramasse {n} colis surprise',[1,2],60],['bet','Parie sur {n} combats de la MRC',[1,2],50],
 ['visit','Change de lieu {n} fois',[5,8,12],40],['story','Gagne {n} duels d’histoire ou de quête',[1,2,3],80],['qdone','Termine {n} quêtes',[1,2],90],
];
const day=()=>new Date().toISOString().slice(0,10);
const st=()=>{const s=stS();return s.mis||(s.mis={day:'',list:[],lvl:0,total:0})};
const evc=()=>QE2.evc();
function roll(){const M=st();const lv=Math.min(2,Math.floor(M.total/9));const pool=[...T].sort(()=>Math.random()-.5).slice(0,3);
  M.list=pool.map(([k,t,ns,r])=>{const n=ns[Math.min(ns.length-1,lv)];return{k,n,t:t.replace('{n}',n),rew:Math.round(r*(1+lv*.4)*(n/ns[0])**.5),b:evc()[k]||0}});M.day=day();M.bonus=0;save()}
function check(){if(!S||!S.story)return;const M=st();if(M.day!==day()||!M.list.length)roll();
  M.list.forEach(m=>{if(!m.ok&&(evc()[m.k]||0)-m.b>=m.n){m.ok=1;save();try{toast(`📋 Mission réussie : ${m.t} — récompense chez Lisa (hall) ou dans le journal`)}catch(e){}}})}
setInterval(check,1500);
const prog=m=>Math.min(m.n,(evc()[m.k]||0)-m.b);
function openMissions(){check();const M=st();
  modal(`<div class="mbox opts"><h3>📋 Missions du BDE</h3><p class="dsmall">Trois missions par jour. Elles avancent toutes seules pendant que tu joues.</p>
   ${M.list.map((m,i)=>`<div class="op-row" style="cursor:default"><span><b>${m.ok?'✅':'⬜'} ${m.t}</b><small>${prog(m)}/${m.n} · +${m.rew} 🎟</small></span>${m.cl?'<em>Récupéré</em>':m.ok?`<button class="btn pri" data-mc="${i}">Récupérer</button>`:'<em>En cours</em>'}</div>`).join('')}
   <p class="dsmall">${M.list.every(m=>m.cl)?(M.bonus?'🎁 Bonus du jour récupéré. Nouvelles missions demain !':''):'🎁 Les trois missions récupérées = 1 booster bonus.'} · Missions réussies : ${M.total}</p>
   <div class="acts">${M.list.every(m=>m.cl)?'<button class="btn" id="mcNew">Nouvelles missions (50 🎟)</button>':''}<button class="btn pri" data-x>Fermer</button></div></div>`);
  document.querySelectorAll('#modal [data-mc]').forEach(b=>b.onclick=()=>{const m=M.list[+b.dataset.mc];if(!m.ok||m.cl)return;m.cl=1;M.total++;S.t+=m.rew;
    if(M.list.every(x=>x.cl)&&!M.bonus){M.bonus=1;S.free+=1;try{confetti(120)}catch(e){}toast('🎁 Bonus : +1 booster !')}save();try{sfx('coin',1)}catch(e){}tixAll&&tixAll();openMissions()});
  const nb=document.getElementById('mcNew');if(nb)nb.onclick=()=>{if(S.t<50){toast('Il faut 50 🎟');return}S.t-=50;roll();openMissions()}}
window.openMissions=openMissions;
/* Lisa propose le tableau, en plus de ses quêtes */
{const _ns=npcScript;npcScript=function(id){const r=_ns.apply(this,arguments);if(id!=='lisa')return r;
  const add={t:'📋 Tableau des missions',go:()=>{setTimeout(()=>{closeDlg();openMissions()},10);return{lines:['Voilà les missions du jour !']}}};
  if(r&&r.choices){r.choices.push(add);return r}return{lines:(r&&r.lines)||['Salut !'],choices:[add,{t:'À plus !',go:()=>({lines:['Bonne journée !']})}]}}}
/* le journal affiche les missions */
{const _ql=openQuestLog;openQuestLog=function(){_ql.apply(this,arguments);try{const box=document.querySelector('#modal .mbox'),acts=box&&box.querySelector('.acts');if(!acts)return;check();const M=st();
  const d=document.createElement('div');d.innerHTML=`<h4>📋 Missions du jour (${M.list.filter(m=>m.ok).length}/${M.list.length})</h4>${M.list.map(m=>`<div class="qrow ${m.ok?'ok':''}"><div><b>${m.ok?'✓':'•'} ${m.t}</b><small>${prog(m)}/${m.n} · +${m.rew} 🎟${m.cl?' · récupéré':''}</small></div></div>`).join('')}`;
  box.insertBefore(d,acts);const b=document.createElement('button');b.className='btn';b.textContent='📋 Missions';b.onclick=openMissions;acts.prepend(b)}catch(e){}}}
})();
