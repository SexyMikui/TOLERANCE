/* =========================================================
   ANIMATIONS
   ========================================================= */
const PCOL={red:['#ef4444','#f97316','#facc15'],green:['#22c55e','#86efac','#facc15'],blue:['#38bdf8','#bae6fd','#fff'],gold:['#f59e0b','#fde047','#fff'],conf:['#f26b1d','#2563eb','#22c55e','#a855f7','#facc15','#ef4444','#0d9488']};
function burst(x,y,cols,n=12,spread=80,size=7,dur=700){
  for(let i=0;i<n;i++){
    const d=document.createElement('i');d.className='ptc';
    const s=size*(.6+Math.random()*.8);
    d.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${cols[i%cols.length]}`;
    document.body.appendChild(d);
    const a=Math.random()*Math.PI*2,r=spread*(.4+Math.random()*.8);
    d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+20}px)) rotate(${Math.random()*540}deg) scale(.3)`,opacity:0}],{duration:dur*(.7+Math.random()*.6),easing:'cubic-bezier(.15,.8,.35,1)'}).onfinish=()=>d.remove();
  }
}
function burstAt(el,cols,n,spread,size){if(!el)return;const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,cols,n,spread,size)}
function confetti(n=90){
  for(let i=0;i<n;i++){
    const d=document.createElement('i');d.className='ptc';
    const w=6+Math.random()*6;
    d.style.cssText=`left:${Math.random()*100}vw;top:-20px;width:${w}px;height:${w*.5}px;background:${PCOL.conf[i%PCOL.conf.length]}`;
    document.body.appendChild(d);
    d.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${innerHeight+40}px) rotate(${Math.random()*900}deg)`,opacity:.8}],{duration:1800+Math.random()*1600,delay:Math.random()*500,easing:'cubic-bezier(.3,.1,.6,1)'}).onfinish=()=>d.remove();
  }
}
function flashScreen(col='#fff',dur=350){const d=document.createElement('div');d.className='sflash';d.style.background=col;document.body.appendChild(d);d.animate([{opacity:.85},{opacity:0}],{duration:dur}).onfinish=()=>d.remove()}
function showcase(id,dur=1000){
  return new Promise(res=>{
    const d=document.createElement('div');d.className='showcase';d.innerHTML=cardHTML(id);document.body.appendChild(d);
    d.animate([{transform:'translate(-50%,-30%) scale(.4) rotate(-8deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.04) rotate(0)',opacity:1,offset:.22},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.78},{transform:'translate(-50%,-70%) scale(.85)',opacity:0}],{duration:dur,easing:'cubic-bezier(.3,1.2,.5,1)'}).onfinish=()=>d.remove();
    const r=CARDS[id].r;if(['L','M','P'].includes(r))setTimeout(()=>burst(innerWidth/2,innerHeight*.42,r==='M'?PCOL.conf:PCOL.gold,26,170,8,900),dur*.2);
    setTimeout(res,dur*.75);
  });
}
const uEl=uid=>document.querySelector(`[data-k="u${uid}"]`);
async function animAttack(pi,un,ref){
  const g0=G;G.anim=true;
  const a=uEl(un.uid),t=ref.hero?$('#h'+ref.pi):uEl(ref.u.uid);
  if(a&&t){
    const ra=a.getBoundingClientRect(),rt=t.getBoundingClientRect();
    const dx=(rt.left+rt.width/2)-(ra.left+ra.width/2),dy=(rt.top+rt.height/2)-(ra.top+ra.height/2);
    a.style.zIndex=20;
    a.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${-dx*.08}px,${-dy*.08}px) scale(1.08)`,offset:.3},{transform:`translate(${dx*.82}px,${dy*.82}px) scale(1.15)`,offset:.75},{transform:`translate(${dx*.7}px,${dy*.7}px) scale(1.1)`}],{duration:330,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'});
    await sleep(300);
    burst(rt.left+rt.width/2,rt.top+rt.height/2,PCOL.red,14,60,7,500);
    if(ref.hero){t.classList.remove('hit');void t.offsetWidth;t.classList.add('hit');document.querySelector('.gwrap').animate([{transform:'translate(0,0)'},{transform:'translate(-5px,3px)'},{transform:'translate(5px,-3px)'},{transform:'translate(0,0)'}],{duration:260})}
  }
  if(G!==g0)return;attack(pi,un,ref);G.anim=false;render();
}
let tiltEl=null;
document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('#modal .card, #cgrid .card, .recap .card, .flip.open .card');
  if(tiltEl&&tiltEl!==c){tiltEl.style.transform='';tiltEl.classList.remove('tilt')}
  tiltEl=c;if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.classList.add('tilt');c.style.transform=`perspective(800px) rotateY(${x*18}deg) rotateX(${-y*18}deg) scale(1.02)`;
  c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%');
});
document.addEventListener('pointerleave',()=>{if(tiltEl){tiltEl.style.transform='';tiltEl.classList.remove('tilt');tiltEl=null}});

/* =========================================================
   RENDU DU PLATEAU
   ========================================================= */
const KWI={garde:['🛡','Garde','Les ennemis doivent attaquer cette unité avant tout le reste (héros compris).'],rapide:['⚡','Rapide','Peut attaquer dès le tour où elle est posée.'],bouclier:['✨','Bouclier','Annule la prochaine source de dégâts, puis disparaît.'],rupture:['☠','Rupture','Détruit toute unité à laquelle elle inflige des dégâts.'],vol:['♻','Rendement','Les dégâts qu’elle inflige rendent autant d’ECTS à son héros.']};
function heroHTML(pi){
  const p=P(pi);let pips='';for(let i=0;i<p.maxMana;i++)pips+=`<span class="pip ${i<p.mana?'f':''}"></span>`;
  const turn=G.cur===pi&&!G.over;
  return `<span class="hav">${p.av}</span><div class="hmid"><div class="hn">${p.name}${turn?'<span class="hturn">à jouer</span>':''}</div><div class="hs"><span title="Heures disponibles ce tour (pour poser des cartes)">⏱ <b>${p.mana}</b>/${p.maxMana} h</span><span title="Cartes restantes dans la pioche">🂠 ${p.deck.length}</span>${pi===1?`<span title="Cartes dans la main adverse">✋ ${p.hand.length}</span>`:''}${p.fat?`<span title="Pioche vide : chaque pioche fait perdre de plus en plus d’ECTS" style="color:var(--red)">fatigue ${p.fat}</span>`:''}</div><div class="pips">${pips}</div>${p.terr?`<div class="terr" data-tid="${p.terr}">🏞️ ${CARDS[p.terr].n.replace(' · terrain','')}</div>`:''}</div><div class="hhp" title="ECTS = points de vie. À 0, c’est perdu."><b>${Math.max(0,p.hp)}</b><small>ECTS</small></div>`;
}
function unitHTML(un,pi){
  const d=CARDS[un.id];const cl=['unit'];
  if(has(un,'garde'))cl.push('garde');if(has(un,'bouclier'))cl.push('shield');if(has(un,'rupture'))cl.push('rupt');
  if(un.frozen)cl.push('frozen');
  if(pi===0&&G.cur===0&&!G.busy&&un.ready&&un.atk>0)cl.push('ready');
  if(G.sel&&G.sel.uid===un.uid)cl.push('sel');
  const nm=d.stu?d.stu.pre:d.n;
  const kws=un.kw.filter(k=>KWI[k]).map(k=>`<i class="k-${k}" title="${KWI[k][1]}">${KWI[k][0]}</i>`).join('')+(un.frozen?'<i class="k-fz" title="Gelée">❄</i>':'');
  let st='';if(pi===G.cur&&!G.over){if(un.ready&&un.atk>0)st=pi===0?'<b class="ust go" title="Prête à attaquer">⚔</b>':'';else if(!un.frozen&&!un.att&&un.atk>0)st='<b class="ust zz" title="Vient d’arriver : attaquera au prochain tour">z</b>';else if(un.att)st='<b class="ust dn" title="A déjà attaqué ce tour">✓</b>'}
  if(un.att||(pi===G.cur&&!un.ready))cl.push('spent');
  return `<div class="${cl.join(' ')} r-${d.r}" style="--fc:${FAM[d.f].c}" data-k="u${un.uid}" data-ref="u:${pi}:${un.uid}"><div class="ukw">${kws}</div>${st}<div class="uart">${artSVG(un.id)}</div><span class="un">${nm}</span><span class="ua" title="Attaque">${un.atk}</span><span class="uh ${un.hp<un.max?'dmg':''}" title="Points de vie">${un.hp}</span></div>`;
}
function curTargets(){
  if(G.sel){const l=[];const t=tauntsOf(1);
    if(t.length)t.forEach(u=>l.push('u:1:'+u.uid));else{P(1).board.filter(alive).forEach(u=>l.push('u:1:'+u.uid));l.push('h:1')}
    return l}
  if(G.pend){return validTargets(0,CARDS[P(0).hand[G.pend.idx]]).map(r=>r.hero?'h:'+r.pi:'u:'+r.pi+':'+r.u.uid)}
  return[];
}
function render(){
  if(!G)return;
  $('#h0').innerHTML=heroHTML(0);$('#h1').innerHTML=heroHTML(1);
  $('#h0').dataset.ref='h:0';$('#h1').dataset.ref='h:1';
  const prev={};document.querySelectorAll('#game .unit').forEach(el=>{prev[el.dataset.k]={r:el.getBoundingClientRect(),h:el.outerHTML}});
  $('#b0').innerHTML=P(0).board.map(u=>unitHTML(u,0)).join('');
  $('#b1').innerHTML=P(1).board.map(u=>unitHTML(u,1)).join('');
  [0,1].forEach(i=>{$('#b'+i).dataset.n=`${P(i).board.length}/${BOARD_MAX}`;if(!P(i).board.length)$('#b'+i).innerHTML=`<span class="bempty">${i?'Établi adverse vide':'Ton établi : pose des unités ici'}</span>`});
  $('#game').classList.toggle('myturn',G.cur===0&&!G.over);$('#game').classList.toggle('theirturn',G.cur===1&&!G.over);
  [0,1].forEach(i=>{const b=$('#b'+i),t=P(i).terr;b.classList.toggle('terrOn',!!t);b.style.setProperty('--tc',t?FAM[CARDS[t].f].c:'transparent')});
  const now=new Set();document.querySelectorAll('#game .unit').forEach(el=>{now.add(el.dataset.k);if(!prev[el.dataset.k]){el.classList.add('enter');setTimeout(()=>burstAt(el,PCOL.gold,8,40,5),180)}});
  Object.entries(prev).forEach(([k,p])=>{if(now.has(k))return;
    const g=document.createElement('div');g.className='ghost';g.innerHTML=p.h;g.style.left=p.r.left+'px';g.style.top=p.r.top+'px';document.body.appendChild(g);
    g.animate([{transform:'scale(1) rotate(0)',opacity:1,filter:'none'},{transform:'scale(1.15) rotate(-4deg)',opacity:1,filter:'brightness(2)',offset:.25},{transform:'translateY(26px) scale(.5) rotate(18deg)',opacity:0,filter:'grayscale(1) blur(2px)'}],{duration:650,easing:'ease-in'}).onfinish=()=>g.remove();
    setTimeout(()=>burst(p.r.left+p.r.width/2,p.r.top+p.r.height/2,['#9ca3af','#4b5563','#f97316','#1f2430'],16,70,7,700),120);
  });
  G._prev=prev;
  const me=P(0),myTurn=G.cur===0&&!G.busy;
  $('#hand').style.setProperty('--ov',me.hand.length<=4?'4px':me.hand.length<=6?'-4px':'-12px');
  $('#hand').innerHTML=me.hand.map((id,i)=>{const d=CARDS[id];const ok=myTurn&&d.c<=me.mana&&!(d.t==='u'&&me.board.length>=BOARD_MAX);return cardHTML(id,'sm '+(ok?'play':'no')).replace('data-id=',`data-hi="${i}" data-id=`)}).join('');
  $('#log').textContent=G.log||'';const gt=$('#gTurn');if(gt)gt.textContent='Tour '+(G.turn||1);
  const eb=$('#endT');eb.disabled=!myTurn;eb.textContent=myTurn?'Fin du tour':'Tour adverse…';
  const canDo=myTurn&&(me.hand.some(id=>CARDS[id].c<=me.mana)||me.board.some(u=>u.ready&&u.atk>0));
  eb.classList.toggle('glow',myTurn&&!canDo);
  document.querySelectorAll('.tgt').forEach(e=>e.classList.remove('tgt'));
  curTargets().forEach(r=>{const el=document.querySelector(`[data-ref="${r}"]`);if(el)el.classList.add('tgt')});
  const bn=$('#banner');
  if(G.sel){bn.classList.add('on');$('#bannerT').textContent=tauntsOf(1).length?`${CARDS[G.sel.id].n} : une unité 🛡 Garde bloque le passage, attaque-la d’abord`:`${CARDS[G.sel.id].n} attaque : touche une unité ennemie ou le héros adverse`}
  else if(G.pend){bn.classList.add('on');const dd=CARDS[me.hand[G.pend.idx]];$('#bannerT').textContent=`${dd.n} : `+({E:'choisis un ennemi (unité ou héros)',EU:'choisis une unité ennemie',AU:'choisis une de tes unités',U:'choisis une unité'}[dd.tg]||'choisis une cible')}
  else bn.classList.remove('on');
  if(bn.classList.contains('on')){const mr=$('#game .mid').getBoundingClientRect();bn.style.top=(mr.top+mr.height/2)+'px'}
  (G.fx||[]).forEach((f,i)=>{
    const el=document.querySelector(`[data-k="${f.key}"]`);const pv=G._prev&&G._prev[f.key];if(!el&&!pv)return;
    if(el&&f.cls==='shake'){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');if(f.key[0]==='h'){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}
    const r=el?el.getBoundingClientRect():pv.r;
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    if(f.txt[0]==='-')burst(cx,cy,PCOL.red,9,50,6,550);else if(f.txt[0]==='+')burst(cx,cy,PCOL.green,8,45,5,600);else if(f.txt==='❄')burst(cx,cy,PCOL.blue,10,50,6,600);else if(f.txt==='Bouclier')burst(cx,cy,PCOL.gold,10,50,6,600);const s=document.createElement('span');
    s.className='float '+(f.cls==='shake'?'':f.cls);s.textContent=f.txt;
    s.style.left=(r.left+r.width/2-14+(i%3)*8)+'px';s.style.top=(r.top+r.height/3)+'px';
    document.body.appendChild(s);setTimeout(()=>s.remove(),1000);
  });
  G.fx=[];
}
function resolveRef(str){
  const [t,pi,uid]=str.split(':');
  if(t==='h')return{hero:true,pi:+pi};
  const un=P(+pi).board.find(x=>x.uid===+uid);return un?{u:un,pi:+pi}:null;
}
$('#game').addEventListener('click',e=>{
  if(!G||G.over||G.anim)return;
  const hc=e.target.closest('[data-hi]');
  if(hc){if(G.sel||G.pend){G.sel=null;G.pend=null;render()}openHandCard(+hc.dataset.hi);return}
  const el=e.target.closest('[data-ref]');if(!el)return;
  const ref=resolveRef(el.dataset.ref);if(!ref)return;
  const myTurn=G.cur===0&&!G.busy;
  if(el.classList.contains('tgt')&&myTurn){
    if(G.sel){const un=G.sel;G.sel=null;render();animAttack(0,un,ref);return}
    if(G.pend){const idx=G.pend.idx;G.pend=null;const sid=P(0).hand[idx];if(CARDS[sid].t==='s')showcase(sid,800);playCard(0,idx,ref);render();return}
  }
  if(ref.u&&ref.pi===0&&myTurn&&ref.u.ready&&ref.u.atk>0&&!G.pend){
    if(G.sel&&G.sel.uid===ref.u.uid){G.sel=null;render();inspect(ref.u);return}
    G.sel=ref.u;render();return;
  }
  if(ref.u){inspect(ref.u);return}
});
function openDuelLog(){if(!G)return;const h=(G.hist||[]).slice(-18).reverse();modal(`<div class="mbox dlog"><h3>Journal du duel</h3><ol>${h.map(e=>`<li class="${e.pi?'them':'me'}"><small>T${e.turn}</small>${e.t}</li>`).join('')||'<li>Rien pour l’instant.</li>'}</ol><div class="acts"><button class="btn" data-x>Fermer</button></div></div>`)}
function openDuelHelp(){modal(`<div class="mbox dhelp"><h3>Comment jouer</h3>
<ol class="steps"><li><b>But :</b> faire tomber les <b>ECTS</b> de l’adversaire à 0. Chacun commence à 30.</li>
<li><b>Chaque tour</b> tu pioches 1 carte et tu gagnes 1 <b>heure ⏱</b> de plus (10 max). Les heures servent à payer les cartes (chiffre en haut à gauche de la carte).</li>
<li><b>Jouer une carte :</b> touche-la dans ta main puis « Jouer ». Contour vert = jouable, carte grisée = pas assez d’heures.</li>
<li><b>Attaquer :</b> touche une de tes unités marquée <b class="ust go" style="position:static;display:inline-grid">⚔</b>, puis sa cible (contour rouge). Les deux unités s’infligent leurs dégâts. <b class="ust zz" style="position:static;display:inline-grid">z</b> = vient d’arriver, elle attaquera au tour suivant.</li>
<li><b>Fin du tour</b> quand tu as fini (le bouton clignote quand il ne te reste rien à faire).</li></ol>
<h4>Mots-clés</h4><div class="kwl">${Object.values(KWI).map(([i,n,t])=>`<div class="irow"><b>${i}</b><div><strong>${n}</strong><span>${t}</span></div></div>`).join('')}<div class="irow"><b>❄</b><div><strong>Gel</strong><span>L’unité gelée ne peut pas attaquer à son prochain tour.</span></div></div></div>
<p class="dsmall">Touche n’importe quelle unité pour voir ses détails, et le journal au milieu pour revoir les dernières actions.</p><div class="acts"><button class="btn pri" data-x>C’est parti</button></div></div>`)}
$('#log').onclick=openDuelLog;$('#gHelp').onclick=openDuelHelp;
$('#bannerX').onclick=()=>{if(G){G.sel=null;G.pend=null;render()}};
$('#endT').onclick=()=>{if(G&&G.cur===0&&!G.busy&&!G.anim&&!G.over){G.sel=null;G.pend=null;G.busy=true;render();endTurn()}};
$('#quit').onclick=()=>{
  modal(`<div class="mbox"><h3>Abandonner ?</h3><p>La partie comptera comme une défaite.</p><div class="acts"><button class="btn" data-x>Continuer</button><button class="btn dark" id="qq">Abandonner</button></div></div>`);
  $('#qq').onclick=()=>{closeModal();if(G&&!G.over){G.over=true;endGame(false)}};
};

/* ---------- modales ---------- */
function modal(html){const m=$('#modal');delete m.dataset.lock;m.innerHTML=html;m.classList.add('on')}
function closeModal(){const md=$('#modal');md.classList.remove('on');delete md.dataset.lock}
$('#modal').addEventListener('click',e=>{if(e.target.closest('[data-x]')||(e.target.id==='modal'&&!$('#modal').dataset.lock))closeModal()});
function inspect(un){
  const mine=G.p[0].board.includes(un),st=[];
  if(un.frozen)st.push(['❄','Gelée','Ne pourra pas attaquer à son prochain tour.']);
  if(mine&&G.cur===0){if(un.ready&&un.atk>0)st.push(['⚔','Prête','Touche-la puis choisis une cible pour attaquer.']);else if(un.att)st.push(['✓','A déjà attaqué','Elle pourra rejouer au prochain tour.']);else if(un.atk<=0)st.push(['0','0 en attaque','Une unité sans attaque ne peut pas attaquer.']);else if(!un.frozen)st.push(['z','Vient d’arriver','Une unité attaque à partir du tour suivant (sauf ⚡ Rapide).'])}
  const d=CARDS[un.id],bon=[];if(un.tb)bon.push('bonus de terrain');if(un.rb)bon.push('règle du jour');
  const rows=[...un.kw.filter(k=>KWI[k]).map(k=>KWI[k]),...st].map(([i,n,t])=>`<div class="irow"><b>${i}</b><div><strong>${n}</strong><span>${t}</span></div></div>`).join('');
  modal(`<div class="ibox">${cardHTML(un.id,'lg',{atk:un.atk,hp:un.hp})}<div class="iinfo"><div class="ihead">${mine?'Ton unité':'Unité adverse'} · <b>${un.atk}</b> ATQ / <b>${un.hp}</b>${un.hp<un.max?` sur ${un.max}`:''} PV${bon.length?` <small>(${bon.join(', ')})</small>`:''}</div>${rows||'<div class="irow"><div><span>Pas de mot-clé.</span></div></div>'}</div></div><div class="acts"><button class="btn" data-x>Fermer</button></div>`);
}
function openHandCard(i){
  const me=P(0),id=me.hand[i],d=CARDS[id];
  const myTurn=G.cur===0&&!G.busy;
  let why='';
  if(!myTurn)why='Ce n\'est pas ton tour';else if(d.c>me.mana)why=`Il te faut ${d.c} h`;else if(d.t==='u'&&me.board.length>=BOARD_MAX)why='Établi plein';
  else if(d.tg&&!validTargets(0,d).length)why='Aucune cible valide';
  else if(d.t==='s'&&(d.play||[]).length&&(d.play||[]).every(x=>['sum','sumBuff','sumR','clone','hurt'].includes(x[0]))&&me.board.length>=BOARD_MAX)why='Établi plein (6 unités max)';
  const kwHelp=(d.kw||[]).filter(k=>KWI[k]).map(k=>`<div class="irow"><b>${KWI[k][0]}</b><div><strong>${KWI[k][1]}</strong><span>${KWI[k][2]}</span></div></div>`).join('');
  const how=d.t==='u'?'Unité : elle va sur ton établi'+((d.kw||[]).includes('rapide')?' et peut attaquer tout de suite.':' et pourra attaquer au prochain tour.'):d.t==='f'?'Terrain : reste en jeu et renforce tes cartes concernées (remplace ton terrain actuel).':'Méthode : effet immédiat, puis la carte est défaussée.';
  modal(`<div class="ibox">${cardHTML(id,'lg')}<div class="iinfo"><div class="ihead">${how}</div>${kwHelp}</div></div><div class="acts"><button class="btn" data-x>Fermer</button><button class="btn pri" id="doPlay" ${why?'disabled':''}>${why||'Jouer · '+d.c+' h'+(d.tg?' → choisir la cible':'')}</button></div>`);
  const b=$('#doPlay');if(b&&!why)b.onclick=()=>{closeModal();
    if(d.tg){G.pend={idx:i};render()}else{if(d.t!=='u'||['L','M','P'].includes(d.r))showcase(id,800);playCard(0,i,null);render()}};
}
function endGame(win){
  if(win){qProg('win');if(G.opp.story)qProg('story')}const o=G.opp;const rew=win?Math.round(o.rew*((G.buffs||{}).caresse?1.5:1)):20;S.t+=rew;win?S.w++:S.l++;save();if(win){confetti(140);setTimeout(()=>confetti(80),700)}
  modal(`<div class="mbox"><div style="font-size:52px">${win?'🎓':'📉'}</div><h3>${win?'Semestre validé !':'Ajourné…'}</h3><p>${win?`Tu as battu ${o.n}.`:`Défaite contre ${o.n}. Rattrapage ?`}<br><b style="color:var(--ink)">+${rew} 🎟 tickets RU</b><span id="mbody"></span></p><div class="acts"><button class="btn" id="eMenu">Menu</button><button class="btn pri" id="eAgain">Rejouer</button></div></div>`);$('#modal').dataset.lock=1;
  if(o.story){
    let extra='';if(win){const r=storyReward(o.story);if(r.out.length)extra=`<br>Tu récupères : <b style="color:var(--ink)">${r.out.join(', ')}</b>`}
    $('#mbody').innerHTML+=extra;
    if(!win&&o.story.startsWith('tour')){stS().tour=0;save();$('#mbody').innerHTML+='<br>Éliminé du tournoi… Retente ta chance depuis le quart de finale.'}
    $('#eMenu').textContent="Retour à l'exploration";$('#eMenu').onclick=()=>{closeModal();G=null;go('story');if(win&&o.story==='cheffe')setTimeout(()=>{confetti(160)},400)};
    $('#eAgain').onclick=()=>{closeModal();startGame(o)};return;
  }
  {const rt=G&&G.ret;if(rt==='story')$('#eMenu').textContent='Retour au campus';$('#eMenu').onclick=()=>{closeModal();G=null;go(rt==='story'?'story':'menu')}}
  $('#eAgain').onclick=()=>{closeModal();startGame(o.k)};
}

