/* =====================================================================
   v65 — JEU EN LIGNE : pseudo, joueurs visibles, chat, duels de cartes entre joueurs
   Réglages : ONLINE_CFG (en haut du fichier). Sans configuration Firebase, le mode en ligne
   reste éteint (sauf ?local=1 dans l'adresse : test sur un seul ordinateur, plusieurs onglets).
   ===================================================================== */
const NET={on:false,mode:'',uid:'',players:{},rem:{},chat:[],lastSend:0,lookKey:'',duelWait:null};
function netEnabled(){return !!(ONLINE_CFG&&ONLINE_CFG.firebase)||/[?&]local=1/.test(location.search)}
function loadJS(src){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
async function netInit(){if(NET.started||!netEnabled())return;NET.started=1;const cfg=ONLINE_CFG.firebase;
  if(cfg){try{const V='https://www.gstatic.com/firebasejs/10.12.2/';await loadJS(V+'firebase-app-compat.js');await loadJS(V+'firebase-auth-compat.js');await loadJS(V+'firebase-database-compat.js');
      firebase.initializeApp(cfg);await firebase.auth().signInAnonymously();NET.uid=firebase.auth().currentUser.uid;NET.db=firebase.database();NET.mode='fb';
      const me=NET.db.ref('tol/players/'+NET.uid);me.onDisconnect().remove();
      NET.db.ref('tol/players').on('value',s=>{NET.players=s.val()||{};netPlayersChanged()});
      NET.db.ref('tol/chat').limitToLast(40).on('child_added',s=>netChatIn(s.val()));
      NET.db.ref('tol/inbox/'+NET.uid).on('child_added',s=>{const m=s.val();s.ref.remove();netMsg(m)});}
    catch(e){console.warn('En ligne indisponible',e);toast('⚠️ Connexion au serveur impossible : jeu hors ligne');NET.mode='';return}}
  else{NET.mode='local';NET.uid='L'+Math.random().toString(36).slice(2,9);NET.bc=new BroadcastChannel('tolerance-net');
    NET.bc.onmessage=e=>{const d=e.data;if(d.k==='p'){if(d.data)NET.players[d.uid]=d.data;else delete NET.players[d.uid];netPlayersChanged()}if(d.k==='c')netChatIn(d.m);if(d.k==='m'&&d.to===NET.uid)netMsg(d.m)};
    addEventListener('beforeunload',()=>NET.bc.postMessage({k:'p',uid:NET.uid,data:null}));
    setInterval(()=>{const now=Date.now();let ch=0;Object.keys(NET.players).forEach(u=>{if(u!==NET.uid&&now-(NET.players[u].t||0)>8000){delete NET.players[u];ch=1}});if(ch)netPlayersChanged()},2000)}
  NET.on=true;netUI();netAsk();}
function netSetMe(force){if(!NET.on||!S.pseudo)return;const now=Date.now();if(!force&&now-NET.lastSend<140)return;NET.lastSend=now;
  let look;try{look=JSON.stringify(playerOpts())}catch(e){look=''}
  const d={n:S.pseudo,map:ST?ST.map:'menu',x:ST?+ST.x.toFixed(2):0,y:ST?+ST.y.toFixed(2):0,yaw:+(YAW||0).toFixed(3),mv:ST&&ST.moving?1:0,duel:G&&G.net?1:0,t:now};if(look!==NET.lookKey||force||now%10<1){d.look=look;NET.lookKey=look}
  if(NET.mode==='fb'){const r=NET.db.ref('tol/players/'+NET.uid);if(d.look)r.set(d);else r.update(d)}else{NET.players[NET.uid]={...(NET.players[NET.uid]||{}),...d};NET.bc.postMessage({k:'p',uid:NET.uid,data:NET.players[NET.uid]})}}
function netSend(to,m){m={...m,from:NET.uid,fn:S.pseudo};if(NET.mode==='fb')NET.db.ref('tol/inbox/'+to).push(m);else NET.bc.postMessage({k:'m',to,m})}
function netChat(txt){txt=String(txt||'').trim().slice(0,160);if(!txt||!NET.on)return;const m={n:S.pseudo,txt,t:Date.now()};if(NET.mode==='fb')NET.db.ref('tol/chat').push(m);else{NET.bc.postMessage({k:'c',m});netChatIn(m)}}
/* ---------- pseudo ---------- */
function netAsk(force){if(S.pseudo&&!force)return;modal(`<div class="mbox"><h3>👋 Choisis ton pseudo</h3><p>Il s'affichera au-dessus de ton personnage pour les autres joueurs en ligne.</p>
  <input id="psd" maxlength="16" value="${(S.pseudo||'').replace(/"/g,'')}" placeholder="ex. Dark Bethus" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;font-size:16px"><div class="acts"><button class="btn pri" id="psdOk">C'est parti</button></div></div>`);
  const i=$('#psd');i.focus();i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('#psdOk').click()});
  $('#psdOk').onclick=()=>{const v=i.value.replace(/[<>&"]/g,'').trim().slice(0,16);if(v.length<2){i.style.borderColor='#dc2626';return}S.pseudo=v;save();closeModal();netSetMe(true);toast('Tu es en ligne sous le pseudo « '+v+' »')}}
/* ---------- interface : compteur, liste, chat ---------- */
function netUI(){if($('#net65'))return;const w=document.createElement('div');w.id='net65';w.innerHTML=`<style>
  #net65{position:fixed;left:14px;bottom:96px;z-index:65;display:flex;flex-direction:column;gap:6px;align-items:flex-start;font:500 13px/1.35 system-ui,sans-serif;max-width:min(360px,70vw)}
  #net65 .nb{display:flex;gap:6px}#net65 button{white-space:nowrap;border:0;border-radius:20px;padding:6px 12px;background:rgba(15,23,42,.82);color:#fff;font:600 13px system-ui;cursor:pointer}
  #net65 .log{display:flex;flex-direction:column;gap:3px}#net65 .log div{background:rgba(15,23,42,.6);color:#fff;padding:3px 9px;border-radius:9px;transition:opacity 1s}
  #net65 .log b{color:#fdba74}#net65 input{width:min(320px,66vw);padding:8px 11px;border-radius:12px;border:0;font-size:15px;display:none}</style>
  <div class="log" id="netLog"></div><input id="netIn" maxlength="160" placeholder="Écris un message… (Entrée pour envoyer)"><div class="nb"><button id="netOn">🟢 1 en ligne</button><button id="netCh">💬 Chat</button></div>`;
  document.body.appendChild(w);const inp=$('#netIn');$('#netCh').onclick=()=>{inp.style.display=inp.style.display==='block'?'none':'block';if(inp.style.display==='block')inp.focus()};$('#netOn').onclick=netList;
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){netChat(inp.value);inp.value='';inp.style.display='none';inp.blur()}if(e.key==='Escape'){inp.style.display='none';inp.blur()}});inp.addEventListener('keyup',e=>e.stopPropagation());
  document.addEventListener('keydown',e=>{if(e.key==='Enter'&&NET.on&&document.activeElement===document.body&&!document.querySelector('#modal.on')){inp.style.display='block';inp.focus();e.preventDefault()}});
  setInterval(()=>{const show=NET.on&&(document.querySelector('#story.on')||document.querySelector('#menu.on'));w.style.display=show?'flex':'none';const n=Object.keys(NET.players).length||1;$('#netOn').textContent='🟢 '+n+' en ligne';
    [...$('#netLog').children].forEach(d=>{if(Date.now()-d.dataset.t>14000)d.style.opacity=0;if(Date.now()-d.dataset.t>16000)d.remove()})},500)}
function netChatIn(m){if(!m||!m.txt)return;const el=$('#netLog');if(!el)return;const d=document.createElement('div');d.dataset.t=Date.now();d.innerHTML=`<b>${String(m.n).replace(/[<>&]/g,'')}</b> : ${String(m.txt).replace(/[<>&]/g,'')}`;el.appendChild(d);while(el.children.length>6)el.firstChild.remove()}
function netList(){const P=Object.entries(NET.players);modal(`<div class="mbox"><h3>🟢 Joueurs en ligne (${P.length||1})</h3><div style="display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow:auto">
  ${P.map(([u,p])=>`<div style="display:flex;align-items:center;gap:10px;justify-content:space-between;padding:8px 10px;border-radius:12px;background:rgba(0,0,0,.05)"><div><b>${String(p.n||'?').replace(/[<>&]/g,'')}</b>${u===NET.uid?' (toi)':''}<br><small>${(MAPS[p.map]&&MAPS[p.map].name)||'Menu'}${p.duel?' · en duel':''}</small></div>
  ${u===NET.uid||p.duel?'':`<button class="btn pri" data-duel="${u}">⚔️ Défier</button>`}</div>`).join('')}</div><p class="dsmall">Défie un joueur : vous jouez chacun avec votre propre deck.</p><div class="acts"><button class="btn" id="psChg">Changer de pseudo</button><button class="btn" data-x>Fermer</button></div></div>`);
  document.querySelectorAll('[data-duel]').forEach(b=>b.onclick=()=>{const u=b.dataset.duel;netSend(u,{type:'inv'});NET.duelWait=u;closeModal();toast('⚔️ Défi envoyé à '+(NET.players[u]||{}).n+'… en attente de sa réponse')});$('#psChg').onclick=()=>netAsk(true)}
/* ---------- autres joueurs en 3D ---------- */
function nameSprite(t){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.font='bold 30px system-ui';const w=Math.min(250,g.measureText(t).width+28);g.fillStyle='rgba(15,23,42,.78)';g.beginPath();g.roundRect?g.roundRect(128-w/2,10,w,44,14):g.rect(128-w/2,10,w,44);g.fill();g.fillStyle='#fdba74';g.textAlign='center';g.fillText(t,128,43);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(6,1.5,1);s.renderOrder=999;return s}
function netPlayersChanged(){/* rien : la boucle 3D lit NET.players */}
function netRemTick(dt){if(!NET.on||!T3||!T3.root||!ST)return;const live=new Set();
  Object.entries(NET.players).forEach(([u,p])=>{if(u===NET.uid||!p||p.map!==ST.map||!on3D()||p.duel)return;live.add(u);let R=NET.rem[u];
    if(!R||(p.look&&p.look!==R.lk)){if(R&&R.c.g.parent)R.c.g.parent.remove(R.c.g);let o;try{o=JSON.parse(p.look||(R&&R.lk)||'{}')}catch(e){o={}}o.noBlob=false;o.seed=o.seed||p.n;const c=makeChar(o);const sp=nameSprite(p.n||'?');sp.position.y=6.3/(.9*(o.height||1));c.g.add(sp);c.g.position.set(p.x,0,p.y);R=NET.rem[u]={c,lk:p.look||(R&&R.lk),ph:0}}
    if(R.c.g.parent!==T3.root)T3.root.add(R.c.g);const g=R.c.g,k=Math.min(1,dt*10);g.position.x+=(p.x-g.position.x)*k;g.position.z+=(p.y-g.position.z)*k;try{g.position.y=heightAt(g.position.x,g.position.z)}catch(e){}
    g.rotation.y=lerpAng(g.rotation.y,(p.yaw||0)+Math.PI,k);const mv=p.mv&&Date.now()-(p.t||0)<1500;if(mv){R.ph+=dt*9;swing(R.c,R.ph,.6)}else swing(R.c,0,0)});
  Object.keys(NET.rem).forEach(u=>{if(!live.has(u)){const R=NET.rem[u];if(R.c.g.parent)R.c.g.parent.remove(R.c.g);if(!NET.players[u])delete NET.rem[u]}})}
/* ---------- messages : invitations et duel ---------- */
function netMsg(m){if(!m||!m.type)return;const who=String(m.fn||'Un joueur').replace(/[<>&]/g,'');
  if(m.type==='inv'){if(G){netSend(m.from,{type:'no',why:'occupé'});return}modal(`<div class="mbox"><div style="font-size:46px">⚔️</div><h3>${who} te défie !</h3><p>Duel de cartes en ligne, chacun avec son deck.</p><div class="acts"><button class="btn" id="dNo">Refuser</button><button class="btn pri" id="dYes">Accepter</button></div></div>`);
    $('#dNo').onclick=()=>{closeModal();netSend(m.from,{type:'no'})};$('#dYes').onclick=()=>{closeModal();if(S.deck.length!==DECK){S.deck=completeDeck(S.deck);save()}netSend(m.from,{type:'acc',deck:JSON.stringify(S.deck)});
      G={net:{role:'guest',peer:m.from,peerName:who},p:[],opp:{n:who,av:'🧑‍🔧',rew:40},waiting:true};toast('Duel accepté ! Chargement…')};return}
  if(m.type==='no'){if(NET.duelWait===m.from){NET.duelWait=null;toast(who+(m.why?' est déjà occupé':' a refusé le duel'))}return}
  if(m.type==='acc'){if(NET.duelWait!==m.from||G)return;NET.duelWait=null;let deck=[];try{deck=JSON.parse(m.deck)}catch(e){}pvpHostStart(m.from,who,deck);return}
  if(m.type==='snap'){if(G&&G.net&&G.net.role==='guest'&&G.net.peer===m.from)pvpApply(m.s);return}
  if(m.type==='act'){if(G&&G.net&&G.net.role==='host'&&G.net.peer===m.from)pvpHostAct(m);return}
  if(m.type==='quit'){if(G&&G.net&&G.net.peer===m.from&&!G.over){G.over=true;toast(who+' a quitté le duel');setTimeout(()=>endGame(true),300)}return}}
/* ---------- duel en ligne : l'hôte fait tourner la partie, l'invité envoie ses actions ---------- */
function pvpHostStart(gu,gn,deck){if(S.deck.length!==DECK){S.deck=completeDeck(S.deck);save()}deck=(deck||[]).filter(id=>CARDS[id]);if(deck.length<DECK)deck=completeDeck(deck);
  G={p:[mkPlayer('Toi','🧑‍🔧',S.deck,false),mkPlayer(gn,'🧑‍🎓',deck,false)],cur:0,over:false,opp:{n:gn,av:'🧑‍🎓',rew:40,k:-1},sel:null,pend:null,busy:false,log:'Duel en ligne contre '+gn+' !',net:{role:'host',peer:gu,peerName:gn}};
  G.rule=ruleToday();const RU=G.rule;G.p.forEach(p=>{if(RU.mana)p.maxMana+=RU.mana;if(RU.hp){p.hp=p.max=RU.hp}});G.buffs={};
  for(let i=0;i<3+(RU.draw||0);i++)draw(0,true);for(let i=0;i<4+(RU.draw||0);i++)draw(1,true);G.ret=document.querySelector('#story.on')?'story':'menu';G.hist=[];log(G.log);go('game');startTurn(0)}
function pvpSnap(fx){const o={p:G.p,cur:G.cur,over:G.over,turn:G.turn,log:G.log,hist:(G.hist||[]).slice(-20),rule:G.rule,fx};netSend(G.net.peer,{type:'snap',s:JSON.stringify(o)})}
function pvpApply(s){let o;try{o=JSON.parse(s)}catch(e){return}const net=G.net,wasCur=G.cur,first=!!G.waiting;const me=o.p[1],op=o.p[0];me.name='Toi';op.name=net.peerName;me.ai=false;op.ai=false;
  const sel=G.sel?G.sel.uid:null,pend=G.pend;
  G={p:[me,op],cur:1-o.cur,over:o.over,turn:o.turn,log:o.log,hist:(o.hist||[]).map(h=>({...h,pi:1-h.pi})),rule:o.rule,fx:(o.fx||[]).map(f=>({...f,key:String(f.key).replace(/^h([01])/,(m0,d)=>'h'+(1-d))})),busy:false,anim:false,net,opp:{n:net.peerName,av:'🧑‍🔧',rew:40},buffs:{},ret:G.ret||(document.querySelector('#story.on')?'story':'menu'),endShown:G.endShown};
  G.sel=sel&&G.cur===0?me.board.find(u=>u.uid===sel)||null:null;G.pend=G.cur===0?pend:null;
  if(!document.querySelector('#game.on'))go('game');render();if(G.cur===0&&(wasCur!==0||first)&&!G.over)flash('À toi !');
  if(o.over&&!G.endShown){G.endShown=1;setTimeout(()=>endGame(me.hp>0),700)}}
function pvpRefOut(t){return t?{pi:1-t.pi,hero:!!t.hero,uid:t.u?t.u.uid:null}:null}
function pvpRefIn(r){if(!r)return null;if(r.hero)return{hero:true,pi:r.pi};const u=P(r.pi).board.find(x=>x.uid===r.uid);return u?{u,pi:r.pi}:null}
function pvpHostAct(m){if(!G||G.over||G.cur!==1)return;if(m.a==='play'){playCard(1,m.idx,pvpRefIn(m.t));render()}else if(m.a==='atk'){const un=P(1).board.find(x=>x.uid===m.uid);if(un)attack(1,un,pvpRefIn(m.t));render()}else if(m.a==='end'){G.busy=true;render();endTurn()}}
{const _pc=playCard;playCard=function(pi,idx,t){if(G&&G.net&&G.net.role==='guest'){netSend(G.net.peer,{type:'act',a:'play',idx,t:pvpRefOut(t)});G.busy=true;return true}return _pc(pi,idx,t)}}
{const _at=attack;attack=function(pi,un,ref){if(G&&G.net&&G.net.role==='guest'){netSend(G.net.peer,{type:'act',a:'atk',uid:un.uid,t:pvpRefOut(ref)});G.busy=true;return}return _at(pi,un,ref)}}
{const _et=endTurn;endTurn=function(){if(G&&G.net&&G.net.role==='guest'){if(G.cur===0)netSend(G.net.peer,{type:'act',a:'end'});G.busy=true;return}return _et()}}
{const _r=render;render=function(){const fx=G&&G.net&&G.net.role==='host'&&G.fx?[...G.fx]:null;const r=_r.apply(this,arguments);if(G&&G.net&&G.net.role==='host'){clearTimeout(NET.snT);const f=fx;NET.snT=setTimeout(()=>{if(G&&G.net)pvpSnap(f||[])},30)}return r}}
{const _eg=endGame;endGame=function(win){if(!(G&&G.net))return _eg(win);const net=G.net,rew=win?40:10;S.t+=rew;S.pvp=S.pvp||{w:0,l:0};win?S.pvp.w++:S.pvp.l++;save();if(win)confetti(120);
  modal(`<div class="mbox"><div style="font-size:52px">${win?'🏆':'🤝'}</div><h3>${win?'Victoire en ligne !':'Défaite en ligne'}</h3><p>${win?'Tu as battu':'Bien joué à'} <b>${net.peerName}</b>.<br><b style="color:var(--ink)">+${rew} 🎟 tickets RU</b><br><small>Bilan en ligne : ${S.pvp.w} victoire(s), ${S.pvp.l} défaite(s)</small></p><div class="acts"><button class="btn pri" id="pvOk">Retour</button></div></div>`);
  $('#pvOk').onclick=()=>{closeModal();const rt=G&&G.ret;G=null;go(rt==='story'?'story':'menu')}}}
/* quitter l'écran de duel en cours = abandon */
{const _go=go;go=function(id){if(id!=='game'&&G&&G.net&&!G.over&&document.querySelector('#game.on')){netSend(G.net.peer,{type:'quit'});G=null}const r=_go.apply(this,arguments);if(NET.on&&id==='story')setTimeout(()=>netSetMe(true),300);return r}}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{netRemTick(dt);netSetMe()}catch(e){}}}
/* hors exploration (menu, duel) on continue de signaler sa présence */
setInterval(()=>{try{if(NET.on&&!document.querySelector('#story.on'))netSetMe(true)}catch(e){}},2500);
/* ---------- mot de passe d'accès (version en ligne) ---------- */
async function pwGate(){const h=ONLINE_CFG&&ONLINE_CFG.passwordHash;if(!h||!/^https?:/.test(location.protocol))return;try{if(localStorage.getItem('tol_pw')===h)return}catch(e){}
  const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:9999;background:#0f172a;display:flex;align-items:center;justify-content:center;font-family:system-ui';d.innerHTML=`<div style="background:#fff;padding:28px;border-radius:18px;max-width:340px;width:90%;text-align:center"><div style="font-size:40px">🔒</div><h2 style="margin:8px 0">TOLÉRANCE</h2><p style="color:#475569">Jeu réservé à la promo GMP. Entre le mot de passe :</p><input id="pwI" type="password" style="width:100%;padding:11px;border-radius:10px;border:1px solid #cbd5e1;font-size:16px"><button id="pwB" style="margin-top:12px;width:100%;padding:11px;border:0;border-radius:10px;background:#f26b1d;color:#fff;font-weight:700;font-size:16px">Entrer</button><p id="pwM" style="color:#dc2626;min-height:20px"></p></div>`;
  document.body.appendChild(d);const go2=async()=>{if(await sha($('#pwI').value)===h){try{localStorage.setItem('tol_pw',h)}catch(e){}d.remove()}else $('#pwM').textContent='Mot de passe incorrect'};$('#pwB').onclick=go2;$('#pwI').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')go2()})}
pwGate();setTimeout(netInit,800);

