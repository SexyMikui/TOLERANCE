/* ---------- mini-jeux d'usinage ---------- */
let MG=null;
const GAME_INFO={
 needle:['Passes de tournage',"Arrête l'aiguille dans la zone de tolérance verte. 3 passes : ébauche, demi-finition, finition."],
 profile:['Suivi de trajectoire',"Maintiens appuyé (clic, doigt ou espace) pour faire monter la fraise, relâche pour descendre. Suis le profil de la pièce !"],
 cote:['Mise à la cote aux manivelles',"Enlève de la matière jusqu'à la cote demandée. Chaque tour de manivelle a un petit jeu : mesure, puis approche doucement. Trop enlevé = rebut !"],
 stack:['Dépôt des couches',"Clique (ou espace) pour déposer chaque couche bien alignée sur la précédente. Ce qui dépasse est perdu."],
 gamme:["Gamme d'usinage","Clique les opérations dans le bon ordre, le plus vite possible. Chaque erreur coûte des points."],
};
function openMachining(mc){
  const cid=COLL.find(i=>CARDS[i].n===mc.n);const gi=GAME_INFO[mc.game];
  if(MG&&MG.stop)MG.stop();
  MG={mc,done:false,stop:null,act:null};
  modal(`<div class="mbox mach"><h3>${mc.n}</h3><p class="mpart">${gi[0]} · pièce : <b>${mc.part}</b> · coef. ${String(mc.mult).replace('.',',')} ⚙️</p>
   <div class="mhead"><div class="machart" style="--fc:${FAM.PRO.c}">${cid?artSVG(cid):''}</div><p class="mrule">${gi[1]}</p></div>
   <div id="mgame"></div><p id="mres" class="mres"></p>
   <div class="acts"><button class="btn" data-x id="mclose">Fermer</button><button class="btn pri" id="mcut">Lancer !</button></div></div>`);
  $('#mcut').onclick=()=>{$('#mcut').style.display='none';GAMES[mc.game](mc)};
}
const mgAlive=me=>MG===me&&!me.done&&!!document.querySelector('#modal.on .mach');
/* 1. aiguille */
function gNeedle(mc){const me=MG;
  const PN=['Ébauche','Demi-finition','Finition'];let pass=0,sc=[],lock=false,t0=performance.now(),pos=.5;
  $('#mgame').innerHTML=`<p id="mstep" class="mstep"></p><div class="gauge"><div class="tolz" id="tolz"></div><div class="mid0"></div><div class="needle" id="needle"></div></div><div class="passes" id="mpass"></div><div class="acts"><button class="btn pri big" id="gbtn">Usiner !</button></div>`;
  const step=()=>{const tw=mc.tol[pass];$('#tolz').style.left=((.5-tw/2)*100)+'%';$('#tolz').style.width=(tw*100)+'%';$('#mstep').innerHTML=`Passe ${pass+1}/3 : <b>${PN[pass]}</b>`;$('#mpass').innerHTML=[0,1,2].map(i=>`<i class="${i<pass?(sc[i].ok?'ok':'ko'):i===pass?'cur':''}"></i>`).join('')};
  step();
  const tick=t=>{if(!mgAlive(me))return;requestAnimationFrame(tick);pos=.5+.47*Math.sin((t-t0)/1000*mc.speed*(1+pass*.4)*Math.PI);$('#needle').style.left=(pos*100)+'%'};requestAnimationFrame(tick);
  MG.act=()=>{if(lock)return;const d=Math.abs(pos-.5),ok=d<=mc.tol[pass]/2;sc.push({v:Math.max(0,1-d/.5)*(ok?1:.6),ok});burstAt($('#needle'),ok?PCOL.green:PCOL.red,12,50,6);
    $('#mres').innerHTML=ok?'<span class="g">Dans la tolérance ✓</span>':'<span class="r">Hors tolérance ✗</span>';lock=true;pass++;
    setTimeout(()=>{lock=false;$('#mres').innerHTML='';if(pass<3)step();else{let g=(sc[0].v*.25+sc[1].v*.35+sc[2].v*.4)*20;if(sc.every(x=>x.ok))g+=1.5;machFinish(g,sc.filter(x=>x.ok).length+'/3 passes conformes')}},600)};
  $('#gbtn').onclick=()=>MG.act();
}
/* 2. suivi de profil */
function gProfile(){const me=MG;
  const Wd=300,Hd=120,f=x=>62-32*Math.exp(-(((x-150)/28)**2))+11*Math.sin(x/34)+(x>230?(x-230)*.25:0);
  let d='M0 '+f(0);for(let x=3;x<=Wd;x+=3)d+=` L${x} ${f(x).toFixed(1)}`;
  $('#mgame').innerHTML=`<p class="mstep" id="mstep">Prêt ? La fraise démarre…</p><svg id="psvg" class="psvg" viewBox="0 0 ${Wd} ${Hd}"><rect width="${Wd}" height="${Hd}" fill="#f1f5f9"/>
   <path d="${d} L${Wd} ${Hd} L0 ${Hd}Z" fill="#cbd5e1"/><path d="${d}" fill="none" stroke="#16a34a" stroke-width="10" stroke-opacity=".25" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/>
   <path id="ptrail" fill="none" stroke="#f26b1d" stroke-width="2.2" stroke-linejoin="round"/><g id="ptool"><rect x="-4" y="-34" width="8" height="30" fill="#94a3b8" stroke="#1f2430"/><rect x="-5" y="-6" width="10" height="7" rx="1" fill="#475569"/><path d="M-5 0 L0 5 L5 0Z" fill="#facc15"/></g></svg>
   <div class="acts"><button class="btn pri big" id="gbtn">Maintenir pour monter ⬆</button></div>`;
  let hold=false,x=0,y=f(0),err=0,n=0,tr=`M0 ${y}`,last=null,start=performance.now()+900;
  const b=$('#gbtn'),sv=$('#psvg');const on=e=>{e.preventDefault();hold=true},off=()=>hold=false;
  [b,sv].forEach(el=>{el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointerleave',off)});
  MG.hold=v=>hold=v;
  const tick=t=>{if(!mgAlive(me))return;requestAnimationFrame(tick);if(t<start){$('#ptool').setAttribute('transform',`translate(0 ${y})`);return}
    if(last==null)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;$('#mstep').innerHTML='Suis la ligne verte !';
    x+=44*dt;y+=(hold?-72:72)*dt;y=Math.max(4,Math.min(Hd-2,y));const e=Math.abs(y-f(x));err+=e;n++;tr+=` L${x.toFixed(1)} ${y.toFixed(1)}`;
    $('#ptrail').setAttribute('d',tr);$('#ptool').setAttribute('transform',`translate(${x} ${y})`);$('#ptrail').setAttribute('stroke',e<6?'#f26b1d':'#dc2626');
    if(x>=Wd){MG.done=true;const me=err/n;const g=20*(1-(me-2)/13);machFinish(g,`écart moyen : ${(me/10).toFixed(2).replace('.',',')} mm`)}};
  requestAnimationFrame(tick);
}
/* 3. mise à la cote */
function gCote(){const me=MG;
  const target=+(38+Math.random()*8).toFixed(2);let cur=50,t0=performance.now(),clicks=0;
  const STEPS=[[1,.08],[.1,.012],[.01,0]];
  $('#mgame').innerHTML=`<p class="mstep">Cote demandée : <b>${target.toFixed(2).replace('.',',')} mm</b> <small>(tolérance ±0,02)</small></p>
   <div class="cote"><svg viewBox="0 0 200 60"><rect x="10" y="30" width="180" height="22" fill="#94a3b8"/><rect id="cbar" x="10" y="10" width="180" height="20" fill="#cbd5e1" stroke="#475569"/><path id="cline" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="3 2"/></svg>
   <div class="cread"><span>Mesure au pied à coulisse</span><b id="cval">50,00</b><small id="ctime">0,0 s</small></div></div>
   <div class="acts wrap">${STEPS.map(([v],i)=>`<button class="btn" data-cs="${i}">−${String(v).replace('.',',')} mm</button>`).join('')}<button class="btn pri" id="cok">Valider la cote ✓</button></div>`;
  const draw=()=>{const k=v=>10+(v-30)/20*180;$('#cbar').setAttribute('width',Math.max(0,k(cur)-10));$('#cline').setAttribute('d',`M${k(target)} 4 V34`);$('#cval').textContent=cur.toFixed(2).replace('.',',')};draw();
  document.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{if(MG.done)return;const [v,j]=STEPS[+b.dataset.cs];cur=+(cur-v+(Math.random()*2-1)*j).toFixed(2);clicks++;draw();$('.cread').classList.remove('pop');void $('.cread').offsetWidth;$('.cread').classList.add('pop');if(cur<target-.2)finish()});
  const tick=()=>{if(!mgAlive(me))return;requestAnimationFrame(tick);$('#ctime').textContent=((performance.now()-t0)/1000).toFixed(1).replace('.',',')+' s'};tick();
  const finish=()=>{if(MG.done)return;MG.done=true;const dt=(performance.now()-t0)/1000,e=cur-target;let g,info;
    if(e<-.02){g=Math.max(0,6+e*10);info=`cote trop petite (${cur.toFixed(2).replace('.',',')} mm)`}
    else{g=20-Math.max(0,Math.abs(e)-.02)*60-Math.max(0,dt-20)*.25;info=`cote obtenue ${cur.toFixed(2).replace('.',',')} mm en ${dt.toFixed(0)} s`}
    machFinish(g,info)};
  $('#cok').onclick=finish;
}
/* 4. empilement des couches */
function gStack(){const me=MG;
  const Wd=200,LH=12,N=8;let w=90,prevX=55,lay=0,dir=1,x=0,sp=70,last=null,placed=[];
  $('#mgame').innerHTML=`<p class="mstep" id="mstep">Couche 1/${N}</p><svg id="ssvg" class="psvg" viewBox="0 0 ${Wd} ${LH*(N+1)+6}"><rect width="${Wd}" height="${LH*(N+1)+6}" fill="#0f172a"/><rect x="0" y="${LH*N+2}" width="${Wd}" height="${LH+4}" fill="#475569"/><rect x="55" y="${LH*N+2}" width="90" height="4" fill="#f26b1d" opacity=".6"/><g id="slay"></g><rect id="smov" height="${LH-1}" rx="1.5" fill="#f26b1d"/></svg><div class="acts"><button class="btn pri big" id="gbtn">Déposer la couche</button></div>`;
  const yOf=i=>LH*(N-1-i)+2;
  MG.act=()=>{if(MG.done)return;const l=Math.max(x,prevX),r=Math.min(x+w,prevX+w);const nw=r-l;
    if(nw<=1){MG.done=true;return machFinish(lay*1.2,'impression ratée : couche décalée')}
    placed.push(`<rect x="${l}" y="${yOf(lay)}" width="${nw}" height="${LH-1}" rx="1.5" fill="hsl(${20+lay*22} 85% 55%)"/>`);
    if(nw<w-.5)placed.push(`<rect x="${x<prevX?x:r}" y="${yOf(lay)}" width="${w-nw}" height="${LH-1}" fill="#dc2626" opacity=".55"><animate attributeName="y" to="${LH*N+20}" dur=".6s" fill="freeze"/><animate attributeName="opacity" to="0" dur=".6s" fill="freeze"/></rect>`);
    $('#slay').innerHTML=placed.join('');w=nw;prevX=l;lay++;sp+=12;x=dir>0?0:Wd-w;
    if(lay>=N){MG.done=true;machFinish(w/90*20+(w>88?1:0),`largeur finale : ${(w/90*100).toFixed(0)} %`)}else $('#mstep').textContent=`Couche ${lay+1}/${N}`};
  $('#gbtn').onclick=()=>MG.act();$('#ssvg').onpointerdown=()=>MG.act();
  const tick=t=>{if(!mgAlive(me))return;requestAnimationFrame(tick);if(last==null)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;x+=dir*sp*dt;if(x+w>Wd){x=Wd-w;dir=-1}if(x<0){x=0;dir=1}
    const r=$('#smov');r.setAttribute('x',x);r.setAttribute('y',yOf(lay));r.setAttribute('width',w)};requestAnimationFrame(tick);
}
/* 5. gamme d'usinage */
const GAMMES=[
 ['Roue de turbine',['Bridage de la pièce','Prise d\'origine pièce','Ébauche 3 axes','Reprise d\'ébauche','Finition 5 axes des aubes','Ébavurage','Contrôle sur MMT']],
 ['Carter de réducteur',['Bridage de la pièce','Prise d\'origine pièce','Surfaçage','Contournage ébauche','Perçage','Taraudage','Contournage finition']],
 ['Pièce de puzzle',['Simulation NCSimul','Bridage de la pièce','Prise d\'origine pièce','Surfaçage','Contournage ébauche','Contournage finition','Ébavurage']],
];
function gGamme(mc){const me=MG;
  const [pn,ops]=GAMMES[Math.floor(Math.random()*GAMMES.length)];mc.part=pn;$('.mpart b').textContent=pn;
  let k=0,errs=0,t0=performance.now();
  $('#mgame').innerHTML=`<p class="mstep" id="mstep">Étape 1/${ops.length}</p><ol class="gdone" id="gdone"></ol><div class="gops" id="gops">${shuffle(ops.map((o,i)=>[o,i])).map(([o,i])=>`<button class="btn" data-op="${i}">${o}</button>`).join('')}</div><p class="mstep"><small id="gtime"></small></p>`;
  const tick=()=>{if(!mgAlive(me))return;requestAnimationFrame(tick);$('#gtime').textContent=`⏱ ${((performance.now()-t0)/1000).toFixed(1).replace('.',',')} s · erreurs : ${errs}`};tick();
  document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{if(MG.done)return;
    if(+b.dataset.op===k){b.disabled=true;b.classList.add('okop');$('#gdone').insertAdjacentHTML('beforeend',`<li>${ops[k]}</li>`);k++;
      if(k===ops.length){MG.done=true;const dt=(performance.now()-t0)/1000;machFinish(20-errs*3-Math.max(0,dt-12)*.4,`${errs} erreur${errs>1?'s':''} · ${dt.toFixed(1).replace('.',',')} s`)}else $('#mstep').textContent=`Étape ${k+1}/${ops.length}`}
    else{errs++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
}
const GAMES={needle:gNeedle,profile:gProfile,cote:gCote,stack:gStack,gamme:gGamme};
function machFinish(g,info){qProg('mach');
  MG.done=true;g=Math.max(0,Math.min(20,Math.round(g*2)/2));{const st=stS();st.ev=st.ev||{};const kk='mach:'+MG.mc.game;st.ev[kk]=Math.max(st.ev[kk]||0,g);if(st.qs&&st.qs.novapiece&&!st.qs.novapiece.done&&g>=14)st.qs.novapiece.ok=1}
  const mc=MG.mc,conf=g>=10,pts=conf?Math.round(g*mc.mult):Math.round(g*.3);
  S.pts=(S.pts||0)+pts;const st=stS();st.best=st.best||{};const prev=st.best[mc.id]||0;if(g>prev)st.best[mc.id]=g;
  let bonus='';
  if(g>=16&&!(st.mcard||{})[mc.id]){st.mcard=st.mcard||{};st.mcard[mc.id]=1;const cid=COLL.find(i=>CARDS[i].n===mc.n);if(cid){S.col[cid]=(S.col[cid]||0)+1;bonus=`<br>Excellente note : tu gagnes la carte <b>${mc.n}</b> !`}}
  if(g>=18)confetti(g===20?90:40);save();
  const lvl=g>=18?'Excellent':g>=14?'Très bien':g>=10?'Conforme':'Rebut';const fx=v=>String(v).replace('.',',');
  $('#mres').innerHTML=`<span class="note ${conf?'g':'r'}">${fx(g)}/20</span><br>${lvl} · ${info}<br><b>+${pts} ⚙️ points d'atelier</b>${prev?` · record : ${fx(Math.max(prev,g))}`:''}${bonus}`;
  const b=$('#mcut');b.style.display='';b.textContent='Recommencer';b.onclick=()=>{closeModal();setTimeout(()=>openMachining(mc),60)};
  if($('#spts'))$('#spts').textContent='⚙️ '+S.pts;
}
document.addEventListener('keydown',e=>{if(e.key!==' '||!document.querySelector('#modal.on .mach'))return;e.preventDefault();
  if(!MG||MG.done){const b=$('#mcut');if(b&&b.style.display!=='none')b.click();return}
  if(MG.hold){MG.hold(true);return}if(MG.act)MG.act()},true);
document.addEventListener('keyup',e=>{if(e.key===' '&&MG&&MG.hold)MG.hold(false)},true);

/* ---------- personnalisation du personnage ---------- */
const COLS=['#f26b1d','#dc2626','#db2777','#7c3aed','#2563eb','#0ea5e9','#0d9488','#059669','#65a30d','#facc15','#a16207','#78716c','#16181d','#334155','#f8fafc','#8a2035'];
const LOOK_TABS=[
 ['Corps',{skin:{t:'Teint',v:[6,0,5,1,2,7,3,8,4,9],sw:v=>SKINS[v]},height:{t:'Taille',v:[0,1,2],lab:['Petit·e','Moyen·ne','Grand·e']},build:{t:'Carrure',v:[0,1,2],lab:['Mince','Normale','Costaud']}}],
 ['Visage',{eye:{t:'Yeux',v:['#4b3621','#6b4423','#a16207','#3b5f8a','#2563eb','#2f6b3a','#5b6470','#16181d']},brows:{t:'Sourcils',v:[0,1,2],lab:['Fins','Normaux','Épais']},
   beard:{t:'Pilosité',v:[0,1,2,3,4],lab:['Aucune','Barbe de 3 jours','Moustache','Bouc','Barbe']},eyewear:{t:'Lunettes',v:['none','round','square','goggles','sun'],lab:['Aucune','Rondes','Carrées','De protection','De soleil']}}],
 ['Cheveux',{hs:{t:'Coupe',v:[12,6,10,0,1,2,11,3,7,5,9,4,8],lab:['Mi-longs ébouriffés','Rasé','Dégradé','Courte','En pics','Mèche','Carré','Longue','Queue de cheval','Chignon','Tresses','Bouclée','Afro']},
   hc:{t:'Couleur',v:['#141414','#2a1c13','#4b2e1a','#7a4a26','#b5772e','#d8b25a','#f1e3b1','#8e3b1f','#9ca3af','#f8fafc','#2563eb','#db2777','#7c3aed','#059669'],pick:1}}],
 ['Haut',{topT:{t:'Type',v:['teddy','doudoune','tshirt','polo','chemise','pull','hoodie','veste','blouse'],lab:['Veste teddy','Doudoune','T-shirt','Polo','Chemise','Pull','Sweat à capuche','Veste ouverte','Blouse d’atelier']},
   top:{t:'Couleur principale',v:COLS,pick:1},top2:{t:'Couleur secondaire (manches teddy / dessous veste)',v:COLS,pick:1},under:{t:'Sous-couche (sweat sous la teddy/doudoune)',v:COLS,pick:1},print:{t:'Motif',v:['none','gmp','iut','stripe','num','mrc'],lab:['Uni','GMP','IUT Fleuriaye','Rayures','44','MRC']}}],
 ['Bas',{pantsT:{t:'Type',v:['jean','jogging','cargo','short','jupe'],lab:['Jean','Jogging','Cargo','Short','Jupe']},pants:{t:'Couleur',v:['#1e3a8a','#3b5f8a','#334155','#16181d','#78716c','#c8b58a','#14532d','#7c2d12','#e5e7eb','#8a2035'],pick:1},
   shoesT:{t:'Chaussures',v:['baskets','montantes','boots','securite'],lab:['Baskets','Montantes','Boots','De sécurité']},shoes:{t:'Couleur chaussures',v:['#f8fafc','#111827','#dc2626','#2563eb','#facc15','#7c2d12','#059669','#db2777'],pick:1},shoes2:{t:'Couleur détails chaussures',v:COLS,pick:1}}],
 ['Accessoires',{hat:{t:'Sur la tête',v:['none','cap','capr','beanie','bob','helmet','phones','fanchon','headtube'],lab:['Rien','Casquette','Casquette à l’envers','Bonnet','Bob','Casque de chantier','Casque audio','Fanchon (foulard noué)','Headtube']},hatc:{t:'Couleur couvre-chef',v:COLS,pick:1},
   bag:{t:'Sac',v:['none','backpack','sacoche'],lab:['Aucun','Sac à dos','Sacoche']},bagc:{t:'Couleur du sac',v:COLS,pick:1},extra:{t:'Détail',v:['none','watch','chain','badge'],lab:['Aucun','Montre','Chaîne','Badge IUT']}}],
];
const LOOK_OPTS=Object.assign({},...LOOK_TABS.map(t=>t[1]));
let LOOKTAB=0,LP=null;
function lookPreview(){const box=$('#lp3');if(!box)return;
  if(typeof THREE==='undefined'){box.innerHTML=`<svg viewBox="-24 -18 48 74">${playerAvatar(lookNow())}</svg>`;return}
  if(!LP||!LP.r.domElement.isConnected){
    const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.outputEncoding=THREE.sRGBEncoding;
    const sc=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,1,.1,50);
    sc.add(new THREE.HemisphereLight(0xffffff,0x8d7f6c,.42));const d=new THREE.DirectionalLight(0xffffff,.62);d.position.set(3,6,5);sc.add(d);const d2=new THREE.DirectionalLight(0xffd7b5,.35);d2.position.set(-4,3,-3);sc.add(d2);
    const fl=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),new THREE.MeshStandardMaterial({color:'#fde7d6',roughness:1}));fl.rotation.x=-Math.PI/2;sc.add(fl);
    LP={r,sc,cam,rot:.5,ch:null,drag:null,zoom:0};box.innerHTML='';box.appendChild(r.domElement);
    const el=r.domElement;el.style.touchAction='none';
    el.onpointerdown=e=>{LP.drag=e.clientX;el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(LP.drag!=null){LP.rot+=(e.clientX-LP.drag)*.012;LP.drag=e.clientX}};el.onpointerup=()=>LP.drag=null;
    el.ondblclick=()=>LP.zoom=LP.zoom?0:1;
    const loop=()=>{if(!LP||!LP.r.domElement.isConnected||!$('#modal').classList.contains('on')){if(LP){LP.r.dispose();LP.r.domElement.remove();LP=null}return}requestAnimationFrame(loop);
      const w=box.clientWidth,hh=box.clientHeight;if(LP.w!==w||LP.h!==hh){LP.w=w;LP.h=hh;r.setSize(w,hh,false);cam.aspect=w/hh;cam.updateProjectionMatrix()}
      if(LP.drag==null)LP.rot+=.004;if(LP.ch){LP.ch.g.rotation.y=LP.rot;LP.ch.arms[0].rotation.x=Math.sin(performance.now()/900)*.05}
      const z=LP.zoom?[0,4.1,2.8,4.05]:[0,2.5,10.4,2.25];cam.position.set(0,z[1],z[2]);cam.lookAt(0,z[3],0);r.render(sc,cam)};loop()}
  if(LP.ch)LP.sc.remove(LP.ch.g);const o=playerOpts();o.noBlob=true;LP.ch=makeChar(o);LP.sc.add(LP.ch.g)}
function lookSet(k,v){S.look={...lookNow(),_v2:1,[k]:v};delete S.look.acc;save();renderLookRows();lookPreview();if(ST&&document.querySelector('#story.on'))renderStory()}
function renderLookRows(){const L=lookNow();const [_,opts]=LOOK_TABS[LOOKTAB];
  $('#ltabs').innerHTML=LOOK_TABS.map((t,i)=>`<button class="lchip ${i===LOOKTAB?'on':''}" data-lt="${i}">${t[0]}</button>`).join('');
  $('#lrowsI').innerHTML=Object.entries(opts).map(([k,o])=>`<div class="lrow"><b>${o.t}</b><div class="lopts">${o.v.map((v,i)=>o.lab?`<button class="lchip ${L[k]===v?'on':''}" data-lk="${k}" data-lv="${i}">${o.lab[i]}</button>`:`<button class="lsw ${L[k]===v?'on':''}" data-lk="${k}" data-lv="${i}" style="background:${o.sw?o.sw(v):v}"></button>`).join('')}${o.pick?`<label class="lpick" title="Couleur libre"><input type="color" data-lp="${k}" value="${/^#[0-9a-f]{6}$/i.test(L[k])?L[k]:'#888888'}">🎨</label>`:''}</div></div>`).join('');
  document.querySelectorAll('[data-lt]').forEach(b=>b.onclick=()=>{LOOKTAB=+b.dataset.lt;renderLookRows()});
  document.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const k=b.dataset.lk;lookSet(k,LOOK_OPTS[k].v[+b.dataset.lv])});
  document.querySelectorAll('[data-lp]').forEach(i=>i.oninput=()=>lookSet(i.dataset.lp,i.value))}
function openLook(){
  modal(`<div class="mbox look"><h3>👕 Mon personnage</h3><div class="lwrap"><div class="lprev" id="lp3"></div>
   <div class="lrows"><div class="ltabs" id="ltabs"></div><div id="lrowsI"></div></div></div>
   <p class="note" style="margin:6px 0 0">Fais glisser l’aperçu pour le tourner, double-clic pour zoomer sur le visage.</p>
   <div class="acts"><button class="btn" id="lrand">🎲 Aléatoire</button><button class="btn" id="lreset">↺ Par défaut</button><button class="btn pri" data-x>Terminé</button></div></div>`);
  renderLookRows();lookPreview();
  $('#lrand').onclick=()=>{const r={_v2:1};Object.entries(LOOK_OPTS).forEach(([k,o])=>r[k]=o.v[Math.floor(Math.random()*o.v.length)]);if(Math.random()<.5)r.beard=0;if(Math.random()<.6)r.hat='none';S.look=r;save();renderLookRows();lookPreview();if(ST&&document.querySelector('#story.on'))renderStory()};
  $('#lreset').onclick=()=>{S.look={...LOOK_DEF,_v2:1};save();renderLookRows();lookPreview();if(ST&&document.querySelector('#story.on'))renderStory()};
}

/* ---------- boutique du supermarché ---------- */
const SHOP=[
 {id:'crepe',n:'Crêpes Whaou !',p:25,d:'Ton prochain duel : tu commences avec 35 ECTS.'},
 {id:'redbull',n:'Canette de Red Bull',p:35,d:'Ton prochain duel : +1 heure au premier tour et 1 carte de plus.'},
 {id:'caresse',n:'Caresse Antillaise',p:50,d:'Ton prochain duel gagné rapporte +50 % de tickets.'},
 {id:'booster',n:'Booster GMP',p:60,d:'Un booster de 5 cartes, ajouté à tes boosters gratuits.'},
];
function openShop(){
  const b=S.buffs||{};
  modal(`<div class="mbox shop"><h3>🛒 Supermarché</h3><p>Tu as <b>⚙️ ${S.pts||0} points d'atelier</b> et 🎟 ${S.t}. Gagne des points en usinant des pièces à la halle techno.</p>
   <div class="slist">${SHOP.map(it=>{const cid=COLL.find(i=>CARDS[i].n===it.n);return `<div class="sitem">${cid?`<div class="sart" style="--fc:${FAM.CAMP.c}">${artSVG(cid)}</div>`:'<div class="sart big">🎴</div>'}
     <div class="sinfo"><b>${it.n}</b><small>${it.d}${b[it.id]?' <em>(déjà actif)</em>':''}</small></div>
     <button class="btn pri" data-buy="${it.id}" ${(S.pts||0)>=it.p&&!b[it.id]?'':'disabled'}>${it.p} ⚙️</button></div>`}).join('')}</div>
   <div class="acts"><button class="btn" data-x>Fermer</button><button class="btn" id="tbuy" ${S.t>=80?'':'disabled'}>Booster · 80 🎟</button></div></div>`);
  document.querySelectorAll('[data-buy]').forEach(bt=>bt.onclick=()=>{
    const it=SHOP.find(x=>x.id===bt.dataset.buy);if((S.pts||0)<it.p)return;S.pts-=it.p;
    if(it.id==='booster'){S.free++;toast('+1 booster')}else{S.buffs=S.buffs||{};S.buffs[it.id]=1;const cid=COLL.find(i=>CARDS[i].n===it.n);if(cid)S.col[cid]=(S.col[cid]||0)+1;toast(`${it.n} : actif pour ton prochain duel (+ la carte)`)}
    save();openShop();if($('#spts'))$('#spts').textContent='⚙️ '+S.pts});
  $('#tbuy').onclick=()=>{if(S.t<80)return;S.t-=80;S.free++;save();toast('+1 booster');openShop()};
}

$('#sBack').onclick=()=>{if(ST){stS().posm[ST.map]={x:ST.x,y:ST.y};save()}go('menu')};

$('#actBtn').onclick=doAct;
$('#sLook').onclick=openLook;
$('#s3d').onclick=toggle3D;
$('#sTod').onclick=cycleTOD;$('#sWx').onclick=cycleWx;$('#sQuest').onclick=()=>openQuestLog();$('#sGfx').onclick=cycleGfx;
$('#camL').onclick=()=>{YAW+=Math.PI/4};$('#camR').onclick=()=>{YAW-=Math.PI/4};
$('#smap').addEventListener('wheel',e=>{if(!on3D())return;e.preventDefault();Z3=Math.max(.45,Math.min(2.6,Z3*(e.deltaY>0?.9:1.1)))},{passive:false});
document.addEventListener('keydown',e=>{if(!document.querySelector('#story.on')||!on3D()||(ST&&ST.dlg))return;if(e.key==='a'||e.key==='A'){if(!e.repeat)YAW+=Math.PI/4}else if(e.key==='r'||e.key==='R'){if(!e.repeat)YAW-=Math.PI/4}});
$('#zin').onclick=()=>{if(on3D()){Z3=Math.min(2.4,Z3*1.2);return}ZOOM=Math.min(3.5,(ZOOM||1.5)*1.25);sizeMap()};
$('#zout').onclick=()=>{if(on3D()){Z3=Math.max(.5,Z3/1.2);return}ZOOM=Math.max(1,(ZOOM||1.5)/1.25);sizeMap()};



/* ---------- transfert de sauvegarde entre appareils ---------- */
const b64u=bytes=>{let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64u=str=>{str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const s=atob(str);return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function packSave(){const raw=new TextEncoder().encode(JSON.stringify(S));
  if(typeof CompressionStream!=='undefined'){try{const buf=await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer();return 'TOL1-'+b64u(new Uint8Array(buf))}catch(e){}}
  return 'TOL0-'+b64u(raw)}
async function unpackSave(code){code=code.trim().replace(/\s+/g,'');const [tag,body]=[code.slice(0,5),code.slice(5)];let bytes=unb64u(body);
  if(tag==='TOL1-'){bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}
  else if(tag!=='TOL0-')throw new Error('code');
  const o=JSON.parse(new TextDecoder().decode(bytes));if(!o||!o.col)throw new Error('code');return o}
function svSummary(o){const st=o.story||{};const ch=(typeof chapters==='function'&&o===S)?'':'';return `${Object.keys(o.col||{}).length} cartes · 🎟 ${o.t||0} · ${o.w||0} V – ${o.l||0} D · ${Object.keys(st.won||{}).length} profs battus`}
function svApply(o,label){S=o;Object.keys(S.col||(S.col={})).forEach(id=>{if(!CARDS[id])delete S.col[id]});S.deck=(S.deck||[]).filter(id=>CARDS[id]);S.v3=1;save();closeModal();if(typeof closePhone==='function')try{closePhone()}catch(e){}go('menu');renderMenu();toast(`Sauvegarde chargée (${label}) : ${Object.keys(S.col).length} cartes`)}
async function svCheck(code){const o=await unpackSave(code);if(!o||typeof o!=='object'||!o.col)throw 0;return o}
let _svDl;function svDownloads(){if(_svDl!==undefined)return Promise.resolve(_svDl);if(!(window.claude&&typeof window.claude.use==='function'))return Promise.resolve(_svDl=null);return Promise.race([window.claude.use('downloads').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),4000))]).then(x=>(_svDl=x||null))}
function svSlots(){let a=[];try{a=JSON.parse(localStorage.getItem(KEY+'_slots')||'[]')}catch(e){}while(a.length<3)a.push(null);return a.slice(0,3)}
async function openSaveBox(){
  svDownloads();const code=await packSave();const d=new Date();const stamp=d.toLocaleDateString('fr-FR')+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  const slots=svSlots();
  modal(`<div class="mbox savebox sv2"><div class="sv-hd"><div><small>TOLÉRANCE · SAUVEGARDE</small><h3>Ma progression</h3></div><p class="sv-stat">${svSummary(S)}</p></div>
   <div class="sv-grid">
    <section class="sv-card"><h4><span>1</span> Exporter vers un autre PC</h4><p>Télécharge ton fichier de sauvegarde (clé USB, mail, Drive…) ou copie le code.</p>
     <div class="acts"><button class="btn pri" id="svFile">⬇ Télécharger le fichier</button><button class="btn" id="svCopy">📋 Copier le code</button></div>
     <textarea id="svOut" readonly rows="2">${code}</textarea></section>
    <section class="sv-card"><h4><span>2</span> Importer sur ce PC</h4><p>Choisis le fichier <b>tolerance-sauvegarde….json</b> ou colle le code reçu.</p>
     <div class="acts"><label class="btn pri sv-fl">📂 Ouvrir un fichier<input type="file" id="svPick" accept=".json,.tol,.txt" hidden></label></div>
     <textarea id="svIn" rows="2" placeholder="…ou colle ici un code TOL1-…"></textarea><div class="acts"><button class="btn dark" id="svLoad">Vérifier le code</button></div>
     <p class="sv-msg" id="svMsg"></p></section>
    <section class="sv-card sv-slots"><h4><span>3</span> Emplacements sur ce PC</h4><p>Garde jusqu’à 3 points de sauvegarde ici, pour revenir en arrière.</p>
     ${slots.map((s,i)=>`<div class="sv-slot"><b>Emplacement ${i+1}</b><em>${s?s.d+' · '+s.sum:'vide'}</em><button class="btn" data-svs="${i}">Écraser</button>${s?`<button class="btn dark" data-svl="${i}">Charger</button>`:''}</div>`).join('')}</section>
   </div>
   <div class="acts"><button class="btn" data-x>Fermer</button></div></div>`);
  const msg=t=>{$('#svMsg').innerHTML=t};
  const offer=(o,label)=>{msg(`Sauvegarde valide : <b>${svSummary(o)}</b>.<br>Elle remplacera la progression actuelle. <button class="btn pri" id="svOk">Confirmer le chargement</button>`);$('#svOk').onclick=()=>svApply(o,label)};
  $('#svOut').onclick=e=>e.target.select();
  $('#svFile').onclick=async()=>{const txt=JSON.stringify({game:'TOLERANCE',v:1,date:d.toISOString(),code});const fn='tolerance-sauvegarde-'+d.toISOString().slice(0,10)+'.json';const bt=$('#svFile');
    const dl=await svDownloads();if(dl){try{const r=await dl.save({filename:fn,data:txt});bt.textContent=r&&r.status==='delivered'?'✅ Fichier envoyé':'✅ Fichier enregistré'}catch(e){const c=e&&e.code;msg(c==='declined'?'Téléchargement annulé.':c==='rate_limited'?'Une fenêtre de téléchargement est déjà ouverte, réessaie dans un instant.':c==='host_unavailable'?'Cette appli ne peut pas enregistrer de fichier : ouvre le jeu dans un navigateur, ou utilise « Copier le code ».':'Téléchargement impossible ici : utilise « Copier le code ».')}return}
    const blob=new Blob([txt],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);bt.textContent='✅ Fichier téléchargé'};
  $('#svCopy').onclick=async()=>{const t=$('#svOut');try{await navigator.clipboard.writeText(t.value);$('#svCopy').textContent='✅ Code copié'}catch(e){t.focus();t.select();try{document.execCommand('copy');$('#svCopy').textContent='✅ Code copié'}catch(e2){msg('Copie automatique impossible : sélectionne le texte et copie-le à la main.')}}};
  $('#svPick').onchange=async e=>{const f=e.target.files[0];if(!f)return;let txt=await f.text();try{const j=JSON.parse(txt);if(j&&j.code)txt=j.code}catch(_){}
    try{offer(await svCheck(txt),'fichier')}catch(err){msg('Ce fichier n’est pas une sauvegarde TOLÉRANCE valide.')}};
  $('#svLoad').onclick=async()=>{const v=$('#svIn').value;if(!v.trim()){msg('Colle d’abord un code.');return}try{offer(await svCheck(v),'code')}catch(e){msg('Ce code n’est pas valide. Vérifie qu’il est complet (il commence par TOL1- ou TOL0-).')}};
  document.querySelectorAll('[data-svs]').forEach(b=>b.onclick=()=>{const a=svSlots();a[+b.dataset.svs]={d:stamp,sum:svSummary(S),code};try{localStorage.setItem(KEY+'_slots',JSON.stringify(a))}catch(e){toast('Espace de stockage plein');return}closeModal();openSaveBox();toast('Progression enregistrée dans l’emplacement '+(+b.dataset.svs+1))});
  document.querySelectorAll('[data-svl]').forEach(b=>b.onclick=async()=>{const s=svSlots()[+b.dataset.svl];try{offer(await svCheck(s.code),'emplacement '+(+b.dataset.svl+1));$('#svMsg').scrollIntoView({block:'nearest'})}catch(e){msg('Emplacement illisible.')}});
}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tid]');if(t)modal(cardHTML(t.dataset.tid,'lg')+`<div class="acts"><button class="btn" data-x>Fermer</button></div>`)});
$('#goSave').onclick=openSaveBox;$('#cSave').onclick=openSaveBox;$('#mSave').onclick=openSaveBox;
$('#mPlay').onclick=()=>{const mn=$('#menu');mn.classList.add('leaving');sfx('card');setTimeout(()=>{mn.classList.remove('leaving');go('story')},380)};
/* ---------- défis du jour, série de connexion, règle du jour ---------- */
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const QPOOL=[
 {k:'win',n:2,t:'Gagne 2 duels',r:60},{k:'win',n:4,t:'Gagne 4 duels',r:120},{k:'play',n:15,t:'Joue 15 cartes',r:50},
 {k:'play_f:PRO',n:6,t:'Joue 6 cartes Productique',r:50},{k:'play_f:CON',n:6,t:'Joue 6 cartes Conception',r:50},{k:'play_f:LEAN',n:5,t:'Joue 5 cartes Lean & Orga',r:50},
 {k:'play_f:SCI',n:5,t:'Joue 5 cartes Sciences',r:50},{k:'play_f:CAMP',n:6,t:'Joue 6 cartes Campus',r:50},{k:'stu',n:4,t:'Joue 4 élèves de la promo',r:60},
 {k:'terr',n:2,t:'Pose 2 terrains',r:60},{k:'kill',n:8,t:'Détruis 8 unités ennemies',r:70},{k:'pack',n:2,t:'Ouvre 2 boosters',r:40},
 {k:'bet',n:1,t:'Parie sur un combat de la MRC League',r:40},{k:'betwin',n:1,t:'Gagne un pari à la MRC League',r:80},{k:'mach',n:2,t:'Usine 2 pièces à l’atelier',r:60},
 {k:'talk',n:5,t:'Discute avec 5 personnes en exploration',r:40},{k:'gift',n:1,t:'Ramasse un colis surprise en exploration',r:50},{k:'story',n:1,t:'Gagne un duel en exploration',r:70}];
function qState(){const d=dayKey();let q=S.q;
  if(!q||q.day!==d){const prev=q&&q.day;const y=new Date();y.setDate(y.getDate()-1);const streak=q&&prev===dayKey(y)?(q.streak||0)+1:1;
    const h=hsh(d+'quests');const pool=[...QPOOL];const list=[];for(let i=0;i<3;i++){const j=(h>>>(i*7))%pool.length;const it=pool.splice(j,1)[0];list.push({...it,p:0,done:0,cl:0})}
    q=S.q={day:d,list,streak,bonus:0,login:0};save()}
  return q}
function qProg(k,n=1){if(!S)return;const q=qState();let ch=false;q.list.forEach(it=>{if(it.k===k&&!it.done){it.p=Math.min(it.n,it.p+n);ch=true;if(it.p>=it.n){it.done=1;toast(`✅ Défi réussi : ${it.t} — récupère ta récompense dans « Défis du jour »`)}}});if(ch){save();qBadge()}}
function qBadge(){const b=$('#qBadge');if(!b||!S)return;const q=qState();const n=q.list.filter(x=>x.done&&!x.cl).length+(q.login?0:1);b.textContent=n||'';b.style.display=n?'':'none'}
function openQuests(){const q=qState();const R=ruleToday();
  const loginR=Math.min(7,q.streak)*15+(q.streak%7===0?100:0);
  modal(`<div class="mbox quests"><h3>📅 Défis du jour</h3>
   <div class="qstreak"><b>🔥 Série : ${q.streak} jour${q.streak>1?'s':''}</b><span>Reviens chaque jour : la récompense de connexion augmente jusqu’à 7 jours (bonus au 7ᵉ).</span>
   <button class="btn ${q.login?'':'pri'}" id="qLogin" ${q.login?'disabled':''}>${q.login?'Récupéré ✓':`Récompense de connexion · +${loginR} 🎟`}</button></div>
   ${q.list.map((it,i)=>`<div class="qrow ${it.done?'ok':''}"><div><b>${it.t}</b><div class="qbar"><i style="width:${it.p/it.n*100}%"></i></div><small>${it.p}/${it.n}</small></div><button class="btn ${it.done&&!it.cl?'pri':''}" data-qc="${i}" ${it.done&&!it.cl?'':'disabled'}>${it.cl?'✓':`+${it.r} 🎟`}</button></div>`).join('')}
   <div class="qrow bonus ${q.list.every(x=>x.cl)?'ok':''}"><div><b>Bonus : termine les 3 défis</b><small>1 booster gratuit</small></div><button class="btn ${q.list.every(x=>x.cl)&&!q.bonus?'pri':''}" id="qBonus" ${q.list.every(x=>x.cl)&&!q.bonus?'':'disabled'}>${q.bonus?'✓':'🎁'}</button></div>
   <div class="qrule"><b>📜 Règle du jour en duel : ${R.n}</b><span>${R.d}</span></div>
   <p class="note">Nouveaux défis à minuit.</p><div class="acts"><button class="btn" data-x>Fermer</button></div></div>`);
  $('#qLogin').onclick=()=>{if(q.login)return;q.login=1;S.t+=loginR;save();tixAll();toast(`+${loginR} 🎟`);openQuests();qBadge()};
  document.querySelectorAll('[data-qc]').forEach(b=>b.onclick=()=>{const it=q.list[+b.dataset.qc];if(!it.done||it.cl)return;it.cl=1;S.t+=it.r;save();tixAll();confetti(40);openQuests();qBadge()});
  $('#qBonus').onclick=()=>{if(q.bonus||!q.list.every(x=>x.cl))return;q.bonus=1;S.free++;save();confetti(90);toast('+1 booster gratuit');openQuests();qBadge()};
}
const RULES=[
 {n:'Journée portes ouvertes',d:'Les deux joueurs commencent avec 1 heure de plus.',mana:1},
 {n:'Semaine de partiels',d:'Les unités Sciences gagnent +1/+1.',m:{f:'SCI'},a:1,h:1},
 {n:'Atelier en surchauffe',d:'Les unités Productique gagnent +1/+0.',m:{f:'PRO'},a:1,h:0},
 {n:'Revue de conception',d:'Les unités Conception gagnent +0/+2.',m:{f:'CON'},a:0,h:2},
 {n:'Chantier Lean',d:'Les unités Lean & Orga gagnent +1/+1.',m:{f:'LEAN'},a:1,h:1},
 {n:'Fête de la promo',d:'Les élèves de la promo gagnent +1/+1.',m:{stu:1},a:1,h:1},
 {n:'Grève des bus',d:'Tout le monde arrive en retard : les unités avec Rapide perdent 1 ATQ… mais gagnent +2 PV.',m:{kw:'rapide'},a:-1,h:2},
 {n:'Distribution de crêpes',d:'Les deux joueurs piochent 1 carte de plus au départ.',draw:1},
 {n:'Inspection sécurité',d:'Les unités avec Garde gagnent +0/+2.',m:{kw:'garde'},a:0,h:2},
 {n:'Soirée du BDE (lendemain difficile)',d:'Les héros commencent avec 25 ECTS.',hp:25},
 {n:'Journée sportive',d:'Les unités Campus gagnent +1/+1.',m:{f:'CAMP'},a:1,h:1},
 {n:'Jour normal',d:'Aucune règle spéciale. Profites-en.'}];
function ruleToday(){return RULES[hsh(dayKey()+'rule')%RULES.length]}
function ruleApply(un){const R=G&&G.rule;if(!R||!R.m||un.rb)return;const d=CARDS[un.id];if(!d)return;const T={m:R.m};if(!terrMatch(T,un))return;un.rb=1;un.atk=Math.max(0,un.atk+(R.a||0));un.hp+=R.h||0;un.max+=R.h||0}
/* ---------- colis surprise en exploration ---------- */
const GIFTS=[{t:'Un colis de brut d’usinage tombé du camion',r:{pts:15}},{t:'Une carte Izly oubliée (rendue à l’accueil… presque)',r:{t:40}},{t:'Un booster qui traînait sur une table',r:{free:1}},{t:'Un sachet de crêpes Whaou',r:{buff:'crepe'}},{t:'Une Red Bull encore fraîche',r:{buff:'redbull'}},{t:'Des tickets RU',r:{t:25}}];
function giftSpawn(){if(!ST||!S)return;const s=stS();const now=Date.now();if(ST.gift&&now<ST.gift.exp)return;if(s.giftNext&&now<s.giftNext)return;
  const M=MAPS[ST.map];if(!M||['mrc','cachee'].includes(ST.map))return;const W=M.W||100,H=M.H||75;
  for(let k=0;k<40;k++){const x=6+Math.random()*(W-12),y=8+Math.random()*(H-16);if(typeof T3!=='undefined'&&T3&&T3.active&&hit3(x,y))continue;if(Math.hypot(x-ST.x,y-ST.y)<10)continue;
    ST.gift={map:ST.map,x,y,exp:now+150000,g:GIFTS[(Math.random()*GIFTS.length)|0]};s.giftNext=now+120000+Math.random()*120000;save();toast('🎁 Un colis surprise est apparu près de toi !');if(T3&&T3.active&&T3.map===ST.map&&T3.root&&typeof gift3D==='function'){try{const c=gift3D();c.g.position.set(x,heightAt(x,y),y);const n=giftNPC(ST.map)[0];c.g.userData.npc='gift';c.n=n;T3.root.add(c.g);T3.chars.gift=c;labels3D()}catch(e){T3.force=true}}else if(T3)T3.force=true;renderStory();return}}
function giftNPC(key){return ST&&ST.gift&&ST.gift.map===key&&Date.now()<ST.gift.exp?[{id:'gift',n:'Colis surprise',x:ST.gift.x,y:ST.gift.y,gift:1,seed:'gift'}]:[]}
function takeGift(){const G0=ST.gift;if(!G0)return;ST.gift=null;const r=G0.g.r;const out=[];
  if(r.t){S.t+=r.t;out.push(`+${r.t} 🎟`)}if(r.pts){S.pts=(S.pts||0)+r.pts;out.push(`+${r.pts} ⚙️`)}if(r.free){S.free+=r.free;out.push('+1 booster')}if(r.buff){S.buffs=S.buffs||{};S.buffs[r.buff]=1;out.push('bonus pour ton prochain duel')}
  save();qProg('gift');confetti(50);ST.dlg={n:{n:'Colis surprise',seed:'gift',gift:1},sc:{lines:[`🎁 ${G0.g.t} !`,`Tu gagnes : ${out.join(', ')}.`]},i:0};showDlg();if(T3&&T3.chars&&T3.chars.gift){T3.root.remove(T3.chars.gift.g);delete T3.chars.gift;try{labels3D()}catch(e){}}else T3&&(T3.force=true);renderStory()}
Object.keys(MAPS).forEach(k=>{const f=MAPS[k].npcs;MAPS[k].npcs=()=>[...f(),...giftNPC(k)]});
const GIFTSVG=`<g><rect x="-9" y="-2" width="18" height="16" rx="2" fill="#f26b1d" stroke="#1f2430" stroke-width="1.4"/><rect x="-10.5" y="-6" width="21" height="5" rx="1.5" fill="#fb923c" stroke="#1f2430" stroke-width="1.4"/><rect x="-1.6" y="-6" width="3.2" height="20" fill="#facc15"/><path d="M0 -6 C-6 -14 -10 -6 0 -6 C10 -6 6 -14 0 -6Z" fill="#facc15" stroke="#1f2430" stroke-width="1.2"/></g>`;
function gift3D(){const g=new THREE.Group(),body=new THREE.Group();g.add(body);const bx=new THREE.Mesh(new THREE.BoxGeometry(2,1.7,2),mat('#f26b1d',{roughness:.4}));bx.position.y=1.4;bx.castShadow=true;body.add(bx);
  body.add(boxM(2.2,.5,2.2,'#fb923c',0,2.4,0));body.add(boxM(.35,2.3,2.25,'#facc15',0,1.5,0));body.add(boxM(2.25,2.3,.35,'#facc15',0,1.5,0));
  const glow=new THREE.PointLight(0xffb347,1.4,10,2);glow.position.y=2.5;body.add(glow);const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,32),new THREE.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:.7,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.07;g.add(ring);
  return{g,body,legs:null,mach:1,gift:1,k:0}}
/* ---------- météo : pluie ---------- */
function rainNow(){const s=stS();if(s.wx)return s.wx==='rain';const d=new Date();return hsh(dayKey(d)+'h'+Math.floor(d.getHours()/3)+'wx')%4===0}
function rain3D(on,W,H){if(T3.rain){T3.root.remove(T3.rain);T3.rain=null}if(!on)return;const N=innerWidth<700?900:2200;const pos=new Float32Array(N*6);
  for(let i=0;i<N;i++){const x=Math.random()*90-45,y=Math.random()*45,z=Math.random()*90-45;pos.set([x,y,z,x+.15,y-1.6,z],i*6)}
  const geo2=new THREE.BufferGeometry();geo2.setAttribute('position',new THREE.BufferAttribute(pos,3));const ln=new THREE.LineSegments(geo2,new THREE.LineBasicMaterial({color:0xaec6dc,transparent:true,opacity:.55}));ln.frustumCulled=false;T3.root.add(ln);T3.rain=ln}
function rainTick(dt,px,pz){const r=T3.rain;if(!r)return;r.position.set(px,0,pz);const a=r.geometry.attributes.position.array;for(let i=0;i<a.length;i+=6){a[i+1]-=dt*38;a[i+4]-=dt*38;if(a[i+4]<0){const y=40+Math.random()*8;a[i+1]=y;a[i+4]=y-1.6}}r.geometry.attributes.position.needsUpdate=true}
function cycleWx(){const s=stS();const o=[undefined,'rain','clear'];s.wx=o[(o.indexOf(s.wx)+1)%3];save();toast(s.wx==='rain'?'Météo : pluie':s.wx==='clear'?'Météo : beau temps':'Météo : automatique');T3&&(T3.force=true);renderStory()}
/* ---------- boosters : le compteur avance même hors de la page ---------- */
function catchUp(){if(!S)return;const before=S.free;tickFree();const got=S.free-before;if(got>0)toast(`🎁 +${got} booster${got>1?'s':''} gratuit${got>1?'s':''} pendant ton absence`);document.querySelectorAll('[data-timer]').forEach(e=>e.textContent=S.free>=FREE_CAP?'réserve pleine':freeLeft());qBadge()}
['visibilitychange','focus','pageshow'].forEach(ev=>(ev==='visibilitychange'?document:window).addEventListener(ev,()=>{if(document.visibilityState!=='hidden')catchUp()}));
setInterval(()=>{if(document.querySelector('#story.on')&&ST)giftSpawn()},15000);

