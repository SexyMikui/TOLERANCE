/* =====================================================================
   MOTEUR DE QUÊTES v72 — nouveaux types d'étapes
   Les quêtes restent décrites comme avant (QS), avec en plus :
   · duel:{n,av,rar,fam,rew,boss}  → l'étape se gagne en battant ce personnage aux cartes
   · ev:'win', n:3                → compter un événement depuis le début de l'étape
                                    (win, play, play_f:CON, kill, pack, mach, talk, gift,
                                     bet, betwin, terr, stu, story, visit:campus, photo, qdone…)
   · own:{f:'CON', r:'R', n:8}     → posséder N cartes différentes (famille / rareté)
   · visit:['ru','food']          → passer dans ces lieux (dans n'importe quel ordre)
   · auto:true                    → l'étape se valide toute seule dès que c'est fait
                                    (sinon il faut retourner voir le personnage npc)
   · rew.rand:[['E',1],['R',2]]   → cartes aléatoires de cette rareté en récompense
   Le texte d'une étape à compteur affiche sa progression, ex. « (2/3) ».
   ===================================================================== */
(function(){
const evc=()=>{const s=stS();return s.evc||(s.evc={})};
window.QE2={evc};

/* ---------- compteur d'événements ---------- */
{const _qp=qProg;qProg=function(k,n=1){try{const e=evc();e[k]=(e[k]||0)+n}catch(e){}return _qp.apply(this,arguments)}}
const bump=(k,n=1)=>{try{const e=evc();e[k]=(e[k]||0)+n;save()}catch(e){}};
QE2.bump=bump;
{const _sw=switchMap;switchMap=function(to){bump('visit:'+to);bump('visit');return _sw.apply(this,arguments)}}
{const _qa=questAdvance;questAdvance=function(q,st){const r=_qa.apply(this,arguments);try{if(st.done)bump('qdone');snap(q,st)}catch(e){}return r}}
document.addEventListener('click',e=>{if(e.target&&e.target.id==='phShot')bump('photo')},true);

/* ---------- valeur de départ d'une étape (pour compter à partir de maintenant) ---------- */
function snap(q,st){if(!st||st.done)return;if(st.bAt===st.st&&st.b)return;st.b={...evc()};st.bAt=st.st;st.vis=[]}
const since=(st,k)=>(evc()[k]||0)-((st.b||{})[k]||0);
const ownCount=o=>COLL.filter(id=>owned(id)&&(!o.f||CARDS[id].f===o.f)&&(!o.r||CARDS[id].r===o.r)&&(!o.t||CARDS[id].t===o.t)).length;
function progress(q,step,st){
  if(step.ev)return[Math.min(step.n||1,since(st,step.ev)),step.n||1];
  if(step.own)return[Math.min(step.own.n,ownCount(step.own)),step.own.n];
  if(step.visit)return[step.visit.filter(m=>since(st,'visit:'+m)>0||(st.vis||[]).includes(m)).length,step.visit.length];
  return null}
function stepDone(q,step,st){const p=progress(q,step,st);return p?p[0]>=p[1]:true}
QE2.progress=progress;

/* ---------- préparation des nouvelles quêtes ---------- */
const DUELS={};
QE2.add=function(list){list.forEach(q=>{
  q.steps.forEach((step,i)=>{
    const base=step.t;
    if(step.ev||step.own||step.visit){
      Object.defineProperty(step,'t',{get(){const st=qsS()[q.id];if(!st||st.st!==i)return base;const p=progress(q,step,st);return p?`${base} (${p[0]}/${p[1]})`:base},configurable:true});
      if(step.npc&&!step.need){step.need=()=>{const st=qsS()[q.id];return st?stepDone(q,step,st):false};step.needLines=step.needLines||['Tu n’as pas encore fini. Regarde ton objectif en haut à gauche.']}
    }
    if(step.duel){const k='q:'+q.id+':'+i;DUELS[k]={q,i};STORY_DUELS[k]={smart:true,rew:120,...step.duel,card:null,story:k}}
  });
  QS.push(q)})};

/* ---------- duels de quête ---------- */
{const _qh=questHook;questHook=function(id){const qs=qsS();
  for(const q of QS){const st=qs[q.id];if(!st||st.done)continue;const step=q.steps[st.st];if(!step||!step.duel||step.npc!==id)continue;
    const k='q:'+q.id+':'+st.st,d=step.duel;
    return{lines:step.lines&&step.lines.length?step.lines:[`On règle ça aux cartes ?`],choices:[{t:`⚔ Duel contre ${d.n}`,go:()=>({lines:[d.boss?'C’est le moment de vérité. Donne tout !':'En garde !'],duel:k})},{t:'Plus tard',go:()=>({lines:['Reviens quand ton deck est prêt.']})}]}}
  /* plusieurs quêtes chez le même personnage : l'histoire principale d'abord */
  const s=stS();if(!qs||!Object.values(qs).some(st=>st&&!st.done&&QS.some(q=>qs[q.id]===st&&q.steps[st.st]&&(q.steps[st.st].npc===id||(q.steps[st.st].any||[]).includes(id))))){
    const av=QS.filter(q=>q.giver===id&&!qs[q.id]&&(!q.req||q.req(s)));const main=av.find(q=>q.ch==='main');
    if(main&&av[0]!==main){const q=main;return{lines:q.intro,choices:[{t:'✅ Accepter la quête',go:()=>{qs[q.id]={st:0};s.track=q.id;save();renderStory();setTimeout(trackRender,50);return{lines:[`Quête « ${q.n} » acceptée.`,`Objectif : ${q.steps[0].t}.`]}}},{t:'Plus tard',go:()=>({lines:['Pas de souci, repasse quand tu veux.']})}]}}}
  return _qh.apply(this,arguments)}}
{const _sr=storyReward;storyReward=function(k){if(!String(k).startsWith('q:'))return _sr.apply(this,arguments);
  const D=DUELS[k];if(!D)return{first:false,out:[]};const st=qsS()[D.q.id];const step=D.q.steps[D.i];
  if(st&&!st.done&&st.st===D.i){setTimeout(()=>{if(step.win&&step.win.length)toast('💬 '+step.win[step.win.length-1]);questAdvance(D.q,st)},600)}
  return{first:true,out:[]}}}

/* ---------- étapes automatiques + valeur de départ ---------- */
function tick(){try{if(!S||!S.story)return;const qs=qsS();for(const q of QS){const st=qs[q.id];if(!st||st.done)continue;snap(q,st);const step=q.steps[st.st];if(!step)continue;
    if(step.visit&&typeof ST!=='undefined'&&ST&&step.visit.includes(ST.map)){st.vis=st.vis||[];if(!st.vis.includes(ST.map)){st.vis.push(ST.map);save()}}
    if(step.auto&&!step.duel&&stepDone(q,step,st)){questAdvance(q,st);return}}}catch(e){}}
setInterval(tick,1000);

/* ---------- récompenses aléatoires ---------- */
{const _qr=questReward;questReward=function(q){const out=_qr.apply(this,arguments);try{((q.rew||{}).rand||[]).forEach(([r,n])=>{for(let i=0;i<n;i++){const pool=COLL.filter(id=>CARDS[id].r===r);const id=pool[(Math.random()*pool.length)|0];if(id){S.col[id]=(S.col[id]||0)+1;out.push(`« ${CARDS[id].n} » (${RAR[r].n})`)}}});save()}catch(e){}return out}}

/* ---------- nouveaux personnages ---------- */
const NEW={};
QE2.npc=function(map,n,talk){NEW[n.id]={...n,talk:talk||['Salut !']};const M=MAPS[map];if(!M)return;const f=M.npcs;M.npcs=function(){const l=f.apply(this,arguments);if(!l.some(x=>x.id===n.id)&&(!n.show||n.show()))l.push(n);return l}};
{const _ns=npcScript;npcScript=function(id){if(NEW[id]){const qh=questHook(id);if(qh)return qh;const L=NEW[id].talk;return{lines:[L[(Math.random()*L.length)|0]]}}return _ns.apply(this,arguments)}}

/* ---------- objectif principal : la chaîne d'histoire ---------- */
window.MAIN_CHAIN=['nuit','audit','diplome'];
function whoName(g){if(g==='tech')return 'le technicien d’atelier';if(NEW[g])return NEW[g].n;if(String(g).startsWith('t:'))return g.slice(2);
  for(const k in MAPS){try{const n=MAPS[k].npcs().find(x=>x.id===g);if(n)return n.n.split(' · ')[0]}catch(e){}}return g}
QE2.who=whoName;
QE2.chain=function(ids){const i=MAIN_CHAIN.indexOf('diplome');MAIN_CHAIN.splice(i,0,...ids)};
curObjective=function(){const s=stS(),qs=qsS();
  const cur=q=>{const st=qs[q.id];return{h:q.n,t:q.steps[st.st].t}};
  const tq=QS.find(q=>q.id===s.track&&qs[q.id]&&!qs[q.id].done);if(tq)return cur(tq);
  if(!s.intro)return{h:'La rentrée',t:'Parle au délégué de promo (département GMP)'};
  if(piecesFound()<4){const miss=['tech','cao','lean','maths'].filter(k=>!s.won[k]).map(k=>PCE[k]);return{h:`Épreuves de la rentrée · ${piecesFound()}/4`,t:`Bats ${miss.join(', ')} (département GMP)`}}
  if(!s.won.cheffe)return{h:'Le duel de la direction',t:'Bats Pierre Malige dans le département GMP'};
  for(const id of MAIN_CHAIN){const q=QS.find(x=>x.id===id);if(!q)continue;
    if(!qs[id]&&(!q.req||q.req(s))){const who=whoName(q.giver);return{h:q.n,t:`Va voir ${who} (${q.where})`}}
    if(qs[id]&&!qs[id].done)return cur(q)}
  const aq=QS.find(q=>qs[q.id]&&!qs[q.id].done);if(aq)return cur(aq);
  const nq=QS.find(q=>!qs[q.id]&&(!q.req||q.req(s)));if(nq)return{h:'Nouvelle quête',t:`${nq.n} : va voir le personnage marqué ❗ (${nq.where})`};
  return{h:'Tout est fait',t:'Complète ta collection et remets ton titre en jeu au Tournoi des GMP'}};
})();
