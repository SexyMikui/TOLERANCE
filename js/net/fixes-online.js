/* =====================================================================
   v67 — correctifs : duels robustes (déconnexion, coups vérifiés, main cachée),
   chat limité, sauvegarde en ligne avec code, jour par défaut, plantes plus belles.
   ===================================================================== */
(function(){
/* ?local=1 : test sans serveur, même si la config Firebase est remplie */
if(/[?&]local=1/.test(location.search)&&typeof ONLINE_CFG!=='undefined')ONLINE_CFG.firebase=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 1. l'hôte vérifie chaque coup de l'invité ---------- */
const resnap=()=>{try{if(G&&G.net)pvpSnap([])}catch(e){}};
pvpHostAct=function(m){
  if(!G||G.over||G.cur!==1||G.anim){resnap();return}
  const p=P(1);
  if(m.a==='play'){const id=p.hand[m.idx],d=id&&CARDS[id];
    if(!d||d.c>p.mana||(d.t==='u'&&p.board.length>=BOARD_MAX)){resnap();return}
    let t=null;if(d.tg){t=pvpRefIn(m.t);const ok=t&&validTargets(1,d).some(r=>r.hero?(t.hero&&r.pi===t.pi):(t.u===r.u));if(!ok){resnap();return}}
    playCard(1,m.idx,t);render()}
  else if(m.a==='atk'){const un=p.board.find(x=>x.uid===m.uid),t=pvpRefIn(m.t),T=tauntsOf(0);
    if(!un||!t||t.pi!==0||!un.ready||un.atk<=0||!alive(un)||(T.length&&!(t.u&&T.includes(t.u)))){resnap();return}
    attack(1,un,t);render()}
  else if(m.a==='end'){G.busy=true;render();endTurn()}
  else resnap();
};

/* ---------- 2. l'invité ne reçoit plus la main ni l'ordre de pioche de l'hôte ---------- */
pvpSnap=function(fx){
  const hide=(p,i)=>({...p,deck:new Array(p.deck.length).fill(0),hand:i===0?new Array(p.hand.length).fill(0):p.hand});
  const o={p:G.p.map(hide),cur:G.cur,over:G.over,turn:G.turn,log:G.log,hist:(G.hist||[]).slice(-20),rule:G.rule,fx};
  netSend(G.net.peer,{type:'snap',s:JSON.stringify(o)});
};

/* ---------- 3. fermeture d'onglet / coupure en plein duel = abandon ---------- */
let DQ=null,dqFor=null,gone=0,waitT=0;
function dqClear(){if(DQ){try{DQ.cancel()}catch(e){}DQ=null}dqFor=null}
addEventListener('beforeunload',()=>{try{if(G&&G.net&&!G.over)netSend(G.net.peer,{type:'quit'})}catch(e){}});
setInterval(()=>{try{
  const live=G&&G.net&&!G.over&&!G.waiting;
  if(live&&dqFor!==G.net){dqClear();dqFor=G.net;
    if(NET.mode==='fb'){const r=NET.db.ref('tol/inbox/'+G.net.peer).push();DQ=r.onDisconnect();DQ.set({type:'quit',from:NET.uid,fn:S.pseudo||''})}}
  if(!live&&dqFor)dqClear();
  /* l'adversaire a disparu de la liste des joueurs : victoire par abandon */
  if(live&&NET.players&&!NET.players[G.net.peer]){gone+=1;if(gone>=4){gone=0;G.over=true;toast((G.net.peerName||'L’adversaire')+' s’est déconnecté·e',3000);endGame(true)}}else gone=0;
  /* invitation acceptée mais la partie ne démarre jamais */
  if(G&&G.waiting){waitT+=1;if(waitT>=12){waitT=0;G=null;toast('Le duel n’a pas pu démarrer',3000);if(!document.querySelector('#story.on'))go('menu')}}else waitT=0;
}catch(e){}},2000);

/* ---------- 4. chat : un message toutes les 1,5 s ---------- */
{let last=0;const _c=netChat;netChat=function(t){const n=Date.now();if(n-last<1500){toast('Doucement sur le chat 🙂');return}last=n;return _c.apply(this,arguments)}}

/* ---------- 5. sauvegarde en ligne avec code de récupération ---------- */
const ALPH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode=()=>{const a=new Uint32Array(12);crypto.getRandomValues(a);return [...a].map(v=>ALPH[v%ALPH.length]).join('')};
const fmtCode=c=>c?c.replace(/(.{4})(?=.)/g,'$1-'):'';
const cloudOn=()=>NET&&NET.on&&NET.mode==='fb'&&NET.db;
let cT=0;
function cloudPush(){if(!cloudOn())return;if(!S.cloud){S.cloud=newCode();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  NET.db.ref('tol/saves/'+S.cloud).set({d:JSON.stringify(S),t:Date.now(),n:String(S.pseudo||'').slice(0,16)}).catch(e=>console.warn('sauvegarde en ligne',e))}
{const _s=save;save=function(){const r=_s.apply(this,arguments);clearTimeout(cT);cT=setTimeout(cloudPush,6000);return r}}
setTimeout(()=>{if(cloudOn())cloudPush()},8000);
function cloudRestore(){
  modal(`<div class="mbox"><h3>☁️ Récupérer une sauvegarde</h3><p>Entre le code affiché sur ton autre appareil (12 caractères).</p><input id="clI" maxlength="16" autocomplete="off" placeholder="XXXX-XXXX-XXXX" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-size:18px;text-transform:uppercase;letter-spacing:.08em"><p id="clM" style="color:#dc2626;min-height:18px"></p><div class="acts"><button class="btn" data-x>Annuler</button><button class="btn pri" id="clOk">Récupérer</button></div></div>`);
  const i=$('#clI');i.focus();i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('#clOk').click()});i.addEventListener('keyup',e=>e.stopPropagation());
  $('#clOk').onclick=async()=>{const c=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==12){$('#clM').textContent='Le code fait 12 caractères';return}
    if(!cloudOn()){$('#clM').textContent='Pas connecté au serveur';return}
    let v=null;try{v=(await NET.db.ref('tol/saves/'+c).once('value')).val()}catch(e){}
    if(!v||!v.d){$('#clM').textContent='Aucune sauvegarde avec ce code';return}
    let o;try{o=JSON.parse(v.d)}catch(e){$('#clM').textContent='Sauvegarde illisible';return}
    modal(`<div class="mbox"><h3>Remplacer ta progression ?</h3><p>Sauvegarde de <b>${esc(v.n||'?')}</b> du ${new Date(v.t).toLocaleString('fr-FR')}.<br>Ta progression actuelle sur cet appareil sera remplacée.</p><div class="acts"><button class="btn" data-x>Annuler</button><button class="btn pri" id="clGo">Remplacer</button></div></div>`);
    $('#clGo').onclick=()=>{o.cloud=c;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}location.reload()}};
}
{const _l=netList;netList=function(){const r=_l.apply(this,arguments);try{const box=document.querySelector('#modal .mbox'),acts=box&&box.querySelector('.acts');if(box&&acts&&cloudOn()){if(!S.cloud)cloudPush();
  const d=document.createElement('div');d.style.cssText='margin:12px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(242,107,29,.08);text-align:left;font-size:14px';
  d.innerHTML=`☁️ <b>Sauvegarde en ligne</b> (automatique)<br>Ton code : <b style="font-family:monospace;font-size:16px;letter-spacing:.05em">${fmtCode(S.cloud)}</b><br><small>Note-le : il permet de récupérer ta progression si tu changes d’appareil ou vides ton navigateur.</small><br><button class="btn" id="clR" style="margin-top:8px;padding:8px 14px">Récupérer avec un code</button>`;
  box.insertBefore(d,acts);$('#clR').onclick=cloudRestore}}catch(e){}return r}}

/* ---------- 6. jour par défaut (le réglage ☀️ permet toujours de choisir) ---------- */
try{const s=stS();if(s.tod===undefined){s.tod='day';try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}}catch(e){}

/* ---------- 7. plantes en pot plus organiques ---------- */
plant=function(R,x,z){
  const h=(Math.abs(Math.sin(x*12.9898+z*78.233))*43758.5453)%1;
  const pot=new THREE.Mesh(geo('pot67',()=>new THREE.CylinderGeometry(.62,.46,1.05,18)),mat('#b8653a',{roughness:.8}));pot.position.set(x,.52,z);pot.castShadow=pot.receiveShadow=true;R.add(pot);
  const rim=new THREE.Mesh(geo('potr67',()=>new THREE.TorusGeometry(.62,.07,8,20)),mat('#a3552f',{roughness:.8}));rim.rotation.x=Math.PI/2;rim.position.set(x,1.04,z);R.add(rim);rim.userData.noSolid=1;
  const soil=new THREE.Mesh(geo('soil67',()=>new THREE.CircleGeometry(.58,16)),mat('#3b2a1e',{roughness:1}));soil.rotation.x=-Math.PI/2;soil.position.set(x,1.0,z);R.add(soil);
  const GR=['#3f7d3a','#4e9447','#2f6a33','#5aa04f'];const n=6+Math.floor(h*3);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+h*3,r=i===0?0:.32+((h*7+i*.37)%1)*.25;
    const b=new THREE.Mesh(geo('leaf67',()=>new THREE.SphereGeometry(.55,12,9)),mat(GR[(i+Math.floor(h*4))%4],{roughness:.85}));
    b.position.set(x+Math.cos(a)*r,1.55+(i===0?.55:((i*.61+h)%1)*.55),z+Math.sin(a)*r);b.scale.set(1,.8+((i*.3+h)%1)*.4,1);b.castShadow=true;b.userData.noSolid=1;R.add(b)}
};
})();

