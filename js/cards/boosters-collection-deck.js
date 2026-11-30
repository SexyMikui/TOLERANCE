/* =========================================================
   BOOSTERS — révélation carte par carte
   ========================================================= */
let PK=null;
const RANK={M:6,L:5,P:4,E:3,R:2,PC:1,C:0};
const byRar=(a,b)=>RANK[CARDS[b].r]-RANK[CARDS[a].r]||CARDS[a].no-CARDS[b].no;
const packsAvail=()=>S.free+Math.floor(S.t/100);
function payPack(){qProg('pack');if(S.free>0){if(S.free>=FREE_CAP)S.lastFree=Date.now();S.free--}else S.t-=100}
function rollRar(guar){
  const x=Math.random();
  if(guar){if(x<.012)return'M';if(x<.08)return'L';if(x<.26)return'E';return'R'}
  if(x<.002)return'M';if(x<.014)return'L';if(x<.05)return'E';if(x<.15)return'R';if(x<.42)return'PC';return'C';
}
function openPack(){
  const out=[];
  for(let i=0;i<5;i++){
    if(i===0&&Math.random()<.6){out.push(rnd(STUDENT_IDS));continue}
    const r=rollRar(i===4);const pool=COLL.filter(id=>CARDS[id].r===r);out.push(rnd(pool));
  }
  return out.sort((a,b)=>RANK[CARDS[a].r]-RANK[CARDS[b].r]);
}
const ODDS_N={C:.58,PC:.27,R:.10,E:.036,L:.012,M:.002},ODDS_G={R:.74,E:.18,L:.068,M:.012};
function oddsHTML(){
  const pc=v=>(v*100<1?(v*100).toFixed(1):(v*100).toFixed(v*100<10?1:0)).replace('.',',')+' %';
  const rows=['C','PC','R','E','L','M'].map(r=>{const n=ODDS_N[r]||0,g=ODDS_G[r]||0;const one=1-(1-.4*n)*Math.pow(1-n,3)*(1-g);
    return `<tr><td><i style="background:${RAR[r].c}"></i>${RAR[r].n}</td><td>${pc(n)}</td><td>${g?pc(g):'—'}</td><td><b>${pc(one)}</b></td></tr>`}).join('');
  return `<details class="odds" open><summary>Chances d’obtention</summary><table><thead><tr><th>Rareté</th><th>Cartes 1 à 4</th><th>5ᵉ carte</th><th>Au moins 1 / booster</th></tr></thead><tbody>${rows}
   <tr><td><i style="background:${RAR.P.c}"></i>${RAR.P.n}</td><td colspan="2">60 % sur la 1ʳᵉ carte</td><td><b>60 %</b></td></tr></tbody></table>
   <p>La 5ᵉ carte est toujours Rare ou mieux. Les cartes sont révélées de la moins rare à la plus rare.</p></details>`;
}
function renderBooster(){
  tixAll();
  const can=S.free>0||S.t>=100;
  $('#bst').innerHTML=`<div class="pack" id="pack"><b>GMP</b><small>BOOSTER · 5 CARTES</small></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn pri" id="buy" ${can?'':'disabled'}>${S.free>0?`Ouvrir gratuitement (${S.free})`:'Ouvrir · 100 🎟'}</button>
  <button class="btn dark" id="buy10" ${packsAvail()>=10?'':'disabled'}>Ouvrir ×10 ${S.free>=10?'· gratuit':S.free>0?`· ${S.free} gratuits + ${(10-S.free)*100} 🎟`:'· 1000 🎟'}</button></div>
  <div class="timer">Booster gratuit toutes les 10 min<br>${S.free>=FREE_CAP?'<b>Réserve pleine</b> (10 max)':`Prochain dans <b data-timer>${freeLeft()}</b>`}</div>${oddsHTML()}`;
  const go2=()=>{if(!can||$('#buy').disabled)return;$('#buy').disabled=true;const pk=$('#pack');pk.classList.add('shakeP');setTimeout(()=>{pk.classList.remove('shakeP');pk.classList.add('tear');flashScreen('#fff',420);burstAt(pk,PCOL.conf,40,200,9)},650);setTimeout(doOpen,1150)};
  $('#buy').onclick=go2;$('#pack').onclick=go2;
  $('#buy10').onclick=()=>{if(packsAvail()<10)return;$('#buy10').disabled=true;$('#buy').disabled=true;const pk=$('#pack');pk.classList.add('shakeP');setTimeout(()=>{pk.classList.remove('shakeP');pk.classList.add('tear');flashScreen('#fff',500);burstAt(pk,PCOL.conf,80,260,10)},650);setTimeout(()=>doOpenMulti(10),1150)};
}
function doOpen(){
  payPack();
  const cards=openPack();const isNew=[];const seen={};
  cards.forEach(id=>{isNew.push(!owned(id)&&!seen[id]);seen[id]=1});
  cards.forEach(id=>S.col[id]=owned(id)+1);save();tixAll();
  PK={cards,isNew,i:0,open:false};
  showPackCard();
}
function showPackCard(){
  const {cards,isNew,i}=PK;const id=cards[i];const r=CARDS[id].r;
  $('#bst').innerHTML=`<div class="stage" id="stage"><div class="rays" style="--rcol:${RAR[r].c}"></div>
    <div class="flip enter" id="pflip"><div class="inner"><div class="bk">${backHTML()}</div><div class="fr">${cardHTML(id)}</div></div>
    <span class="rlabel" style="background:${RAR[r].c}">${RAR[r].n.toUpperCase()}</span>${isNew[i]?'<span class="newb">NOUVEAU</span>':''}</div></div>
    <div class="pdots">${cards.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>
    <p class="hint" id="phint">Touche la carte pour la retourner</p>
    <button class="btn" id="pskip">Tout révéler</button>`;
  PK.open=false;
  $('#pflip').onclick=()=>{
    if(!PK.open){PK.open=true;$('#pflip').classList.add('open');
      setTimeout(()=>{const st=$('#stage');if(st&&['R','E','L','M','P'].includes(r))st.classList.add('b-'+r);
        const fl=$('#pflip');if(!fl)return;
        if(r==='M'){flashScreen('#fff',600);burstAt(fl,PCOL.conf,60,260,10);confetti(120)}
        else if(r==='L'||r==='P'){flashScreen(r==='L'?'#fde68a':'#99f6e4',450);burstAt(fl,r==='L'?PCOL.gold:['#0d9488','#99f6e4','#fff'],44,220,9)}
        else if(r==='E'){burstAt(fl,['#a855f7','#e9d5ff','#fff'],30,180,8)}
        else if(r==='R'){burstAt(fl,['#3b82f6','#bfdbfe','#fff'],20,150,7)}
        else burstAt(fl,['#d1d5db','#fff'],8,90,5);},380);
      $('#phint').textContent=i<4?'Touche encore pour la carte suivante':'Touche pour voir le récap';}
    else{PK.i++;if(PK.i<cards.length)showPackCard();else packRecap()}
  };
  $('#pskip').onclick=packRecap;
}

function doOpenMulti(n){
  const all=[];for(let i=0;i<n;i++){payPack();all.push(...openPack())}
  const seen={};const isNew=all.map(id=>{const r=!owned(id)&&!seen[id];seen[id]=1;return r});
  all.forEach(id=>S.col[id]=owned(id)+1);save();tixAll();
  const idx=all.map((_,i)=>i).sort((a,b)=>byRar(all[a],all[b]));
  const cards=idx.map(i=>all[i]),nw=idx.map(i=>isNew[i]);
  PK={multi:true,cards,isNew:nw};
  const cnt={};cards.forEach(id=>cnt[CARDS[id].r]=(cnt[CARDS[id].r]||0)+1);
  const sum=['M','L','P','E','R','PC','C'].filter(r=>cnt[r]).map(r=>`<span class="rpill" style="--rc:${RAR[r].c}"><i></i>${cnt[r]} ${RAR[r].n}</span>`).join('');
  const nnew=nw.filter(Boolean).length;
  $('#bst').innerHTML=`<h3 style="font-size:20px">${n} boosters · ${cards.length} cartes</h3>
   <div class="rsum">${sum}<span class="rpill" style="--rc:var(--acc)"><i></i>${nnew} nouvelles</span></div>
   <div class="mgrid" id="mgrid">${cards.map((id,k)=>`<div class="flip" data-k="${k}"><div class="inner"><div class="bk">${backHTML()}</div><div class="fr">${cardHTML(id)}</div></div>${nw[k]?'<span class="newb">NEW</span>':''}</div>`).join('')}</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" id="mskip">Tout révéler</button><button class="btn" data-go="collection">Collection</button><button class="btn pri" id="again">Retour aux boosters</button><button class="btn dark" id="again10" ${packsAvail()>=10?'':'disabled'}>Encore ×10</button></div>`;
  const flips=[...document.querySelectorAll('#mgrid .flip')];
  let i=flips.length-1,stop=false;
  const step=()=>{if(stop||i<0)return;const f=flips[i];f.classList.add('open');const r=CARDS[cards[i]].r;
    if(['E','L','M','P'].includes(r))setTimeout(()=>{burstAt(f,r==='M'?PCOL.conf:r==='L'?PCOL.gold:r==='P'?['#0d9488','#99f6e4','#fff']:['#a855f7','#e9d5ff','#fff'],r==='M'?50:24,r==='M'?180:100,7);if(r==='M'){flashScreen('#fff',500);confetti(100)}},300);
    i--;setTimeout(step,i<10?140:55)};
  setTimeout(step,300);
  $('#mskip').onclick=()=>{stop=true;flips.forEach(f=>f.classList.add('open'))};
  $('#mgrid').onclick=e=>{const f=e.target.closest('.flip');if(!f)return;if(!f.classList.contains('open')){f.classList.add('open');return}modal(cardHTML(cards[+f.dataset.k],'lg')+'<div class="acts"><button class="btn" data-x>Fermer</button></div>')};
  $('#again').onclick=()=>{stop=true;PK=null;renderBooster()};
  $('#again10').onclick=()=>{if(packsAvail()<10)return;stop=true;doOpenMulti(10)};
}
function packRecap(){
  const idx=PK.cards.map((_,i)=>i).sort((a,b)=>byRar(PK.cards[a],PK.cards[b]));const cards=idx.map(i=>PK.cards[i]),isNew=idx.map(i=>PK.isNew[i]);
  $('#bst').innerHTML=`<h3 style="font-size:20px">Ton booster</h3><div class="recap">${cards.map((id,k)=>`<div class="slot" data-c="${id}">${cardHTML(id)}${isNew[k]?'<span class="cnt" style="background:var(--acc)">NOUVEAU</span>':''}</div>`).join('')}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-go="collection">Collection</button><button class="btn pri" id="again">Booster suivant</button></div>
  <div class="timer">${S.free?`${S.free} booster${S.free>1?'s':''} gratuit${S.free>1?'s':''} en réserve`:`Prochain gratuit dans <b data-timer>${freeLeft()}</b>`}</div>`;
  $('#bst').querySelector('.recap').onclick=e=>{const s=e.target.closest('[data-c]');if(s)modal(cardHTML(s.dataset.c,'lg')+'<div class="acts"><button class="btn" data-x>Fermer</button></div>')};
  $('#again').onclick=()=>{PK=null;renderBooster()};
}
$('#bBack').onclick=()=>{PK=null;go('menu')};

/* =========================================================
   COLLECTION
   ========================================================= */
let cf={fam:'all',rar:'all',own:false,q:'',sort:'rar'};
function chipRow(el,items,cur,cb){el.innerHTML=items.map(([k,n])=>`<button class="chip ${k===cur||(k==='own'&&cf.own)?'on':''}" data-k="${k}">${n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-k]');if(b)cb(b.dataset.k)}}
const norm=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function renderColl(){
  tixAll();
  const uniq=COLL.filter(id=>owned(id)).length,promo=STUDENT_IDS.filter(id=>owned(id)).length;
  $('#cprog').innerHTML=`${uniq} / ${NTOT} cartes découvertes · Promo GMP3 : ${promo}/${STUDENT_IDS.length}<div class="bar"><i style="width:${uniq/NTOT*100}%"></i></div>`;
  chipRow($('#cfam'),[['all','Toutes'],...Object.entries(FAM).map(([k,f])=>[k,f.n]),['terr','🏞️ Terrains'],['own','Possédées']],cf.fam,k=>{if(k==='own')cf.own=!cf.own;else cf.fam=k;renderColl()});
  chipRow($('#crar'),[['all','Toutes raretés'],...RORD.map(r=>[r,RAR[r].n])],cf.rar,k=>{cf.rar=k;renderColl()});
  chipRow($('#csort'),[['rar','Tri : rareté'],['no','Numéro'],['cost','Coût'],['name','Nom']],cf.sort,k=>{cf.sort=k;renderColl()});
  const q=norm(cf.q);
  const list=COLL.filter(id=>{const d=CARDS[id];return(cf.fam==='all'||(cf.fam==='terr'?d.t==='f':d.f===cf.fam))&&(cf.rar==='all'||d.r===cf.rar)&&(!cf.own||owned(id))&&(!q||norm(d.n+' '+(d.fl||'')+' '+(d.x||'')).includes(q))});
  const SO={rar:byRar,no:(a,b)=>CARDS[a].no-CARDS[b].no,cost:(a,b)=>CARDS[a].c-CARDS[b].c||byRar(a,b),name:(a,b)=>CARDS[a].n.localeCompare(CARDS[b].n)};list.sort(SO[cf.sort]);
  CL={list,i:0};const g=$('#cgrid');g.innerHTML=list.length?'':'<p class="note">Aucune carte ici… pour l\'instant.</p>';collMore();
}
let CL={list:[],i:0},CLobs=null;
function slotHTML(id){const n=owned(id);if(n)return `<div class="slot" data-c="${id}">${cardHTML(id)}<span class="cnt">×${n}</span></div>`;
  const d=CARDS[id],r=RAR[d.r];return `<div class="slot miss" data-c="${id}"><div class="cghost" style="--rc:${r.c}"><b>${String(d.no).padStart(3,'0')}</b><span>${d.r==='P'?d.n:'???'}</span><i>${r.n}</i></div></div>`}
function collMore(){const g=$('#cgrid');if(!g||CL.i>=CL.list.length)return;
  const old=g.querySelector('.cmore');if(old)old.remove();
  const chunk=CL.list.slice(CL.i,CL.i+30);CL.i+=chunk.length;
  g.insertAdjacentHTML('beforeend',chunk.map(slotHTML).join(''));
  if(CL.i<CL.list.length){const m=document.createElement('button');m.className='cmore mbtn';m.textContent=`Afficher plus (${CL.list.length-CL.i} restantes)`;m.onclick=collMore;g.appendChild(m);
    if('IntersectionObserver' in window){CLobs&&CLobs.disconnect();CLobs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))setTimeout(collMore,30)},{rootMargin:'600px'});CLobs.observe(m)}}
}
$('#csearch').addEventListener('input',e=>{
  if(norm(e.target.value.trim())==='emmanuelle'){S.t+=100;save();e.target.value='';cf.q='';e.target.blur();renderColl();confetti&&confetti(60);
    modal(`<div class="mbox"><div style="font-size:52px">🎟</div><h3>Code secret !</h3><p>+100 tickets pour miser sur les combats de la MRC League. Tu en as maintenant ${S.t}.</p><div class="acts"><button class="btn pri" data-x>Merci Emmanuelle</button></div></div>`);return}
  if(norm(e.target.value.trim())==='olivier'){S.free++;save();e.target.value='';cf.q='';e.target.blur();renderColl();
    modal(`<div class="mbox"><div style="font-size:52px">🤫</div><h3>Code secret !</h3><p>+1 booster gratuit. Tu en as maintenant ${S.free}.</p><div class="acts"><button class="btn" data-x>Plus tard</button><button class="btn pri" id="cheatGo">Ouvrir</button></div></div>`);
    $('#cheatGo').onclick=()=>{closeModal();go('booster')};return}
  cf.q=e.target.value;renderColl()});
$('#cgrid').addEventListener('click',e=>{const s=e.target.closest('[data-c]');if(!s)return;const id=s.dataset.c;
  modal(owned(id)?cardHTML(id,'lg')+`<div class="stat-line">Possédée ×${owned(id)} · ${RAR[CARDS[id].r].n}</div><div class="acts"><button class="btn" data-x>Fermer</button></div>`:`<div class="mbox"><div style="font-size:46px">❔</div><h3>Pas encore trouvée</h3><p>${RAR[CARDS[id].r].n} · ${FAM[CARDS[id].f].n}. Ouvre des boosters pour la découvrir.</p><div class="acts"><button class="btn" data-x>OK</button></div></div>`)});

/* =========================================================
   DECK
   ========================================================= */
let df='all';
function autoDeck(){
  const copies=[];COLL.forEach(id=>{for(let i=0;i<Math.min(owned(id),maxCopies(id));i++)copies.push(id)});
  const score=id=>RORD.indexOf(CARDS[id].r)*2+Math.random()*3-Math.abs(CARDS[id].c-3.5)*.6;
  const units=copies.filter(id=>CARDS[id].t==='u').sort((a,b)=>score(b)-score(a));
  const spells=copies.filter(id=>CARDS[id].t!=='u').sort((a,b)=>score(b)-score(a));
  const out=[...units.slice(0,16),...spells.slice(0,9)];
  const rest=[...units.slice(16),...spells.slice(9)];
  while(out.length<DECK&&rest.length)out.push(rest.shift());
  return out;
}
function completeDeck(d){
  d=[...d];const cnt=id=>d.filter(x=>x===id).length;
  for(const id of shuffle(COLL.filter(id=>owned(id)))){while(d.length<DECK&&cnt(id)<Math.min(owned(id),maxCopies(id)))d.push(id);if(d.length>=DECK)break}
  while(d.length<DECK)d.push(rnd(COLL.filter(id=>CARDS[id].r==='C')));
  return d.slice(0,DECK);
}
function renderDeck(){
  const cnt=id=>S.deck.filter(x=>x===id).length;
  $('#dcount').textContent=S.deck.length+'/'+DECK;
  chipRow($('#dfam'),[['all','Toutes'],...Object.entries(FAM).map(([k,f])=>[k,f.n])],df,k=>{df=k;renderDeck()});
  const pool=COLL.filter(id=>owned(id)&&(df==='all'||CARDS[id].f===df)).sort((a,b)=>CARDS[a].c-CARDS[b].c||CARDS[a].n.localeCompare(CARDS[b].n));
  const row=(id,extra,dis)=>{const d=CARDS[id];return `<button class="row" style="--fc:${FAM[d.f].c};--rc:${RAR[d.r].c}" data-id="${id}" ${dis?'disabled':''}><span class="rc">${d.c}</span><span class="rn">${d.n}</span><span class="rg"></span><span class="rx">${extra}</span></button>`};
  $('#dpool').innerHTML=pool.map(id=>{const lim=Math.min(owned(id),maxCopies(id));return row(id,`${cnt(id)}/${lim}`,cnt(id)>=lim||S.deck.length>=DECK)}).join('');
  const uniq=[...new Set(S.deck)].sort((a,b)=>CARDS[a].c-CARDS[b].c||CARDS[a].n.localeCompare(CARDS[b].n));
  $('#dlist').innerHTML=uniq.map(id=>row(id,'×'+cnt(id))).join('')||'<p class="note">Deck vide. Ajoute des cartes ou utilise « Deck auto ».</p>';
  $('#dsize').textContent=`${S.deck.length}/${DECK} · ${S.deck.filter(id=>CARDS[id].t==='u').length} unités`;
  const cv=[0,0,0,0,0,0,0,0];S.deck.forEach(id=>cv[Math.min(7,CARDS[id].c)]++);const mx=Math.max(1,...cv);
  $('#dcurve').innerHTML=cv.map((v,i)=>`<div style="height:${v/mx*100}%"><span>${i===7?'7+':i}</span></div>`).join('');
}
$('#dpool').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b||b.disabled)return;S.deck.push(b.dataset.id);save();renderDeck()});
$('#dlist').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;const i=S.deck.indexOf(b.dataset.id);if(i>-1)S.deck.splice(i,1);save();renderDeck()});
$('#dAuto').onclick=()=>{S.deck=autoDeck();if(S.deck.length<DECK)S.deck=completeDeck(S.deck);save();renderDeck();toast('Deck généré')};
$('#dClear').onclick=()=>{S.deck=[];save();renderDeck()};

/* ========================================================= */
