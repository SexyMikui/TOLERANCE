/* =================== v63 : véhicules à l'échelle réelle + conduite, cheveux plus fins =================== */
/* voitures à l'échelle (≈ 3,7 m de long au lieu de 1,9 m) — enregistrées pour pouvoir être conduites */
{const _car=car;car=function(R,x,z,c,rot=0){const n0=R.children.length;const r=_car(R,x,z,c,rot);const g=r||R.children[R.children.length-1];if(g&&g.isGroup){g.scale.setScalar(2.4);(T3.cars63=T3.cars63||[]).push(g)}return g}}
{const _bus=bus;bus=function(R,x,z,rot){const n0=R.children.length;const r=_bus(R,x,z,rot);const g=r||R.children[R.children.length-1];if(g&&g.isGroup)g.scale.multiplyScalar(1.9);return g}}
{const _b=build3D;build3D=function(){if(T3){T3.cars63=[];if(ST&&ST.drive)drive63Exit(true)}return _b.apply(this,arguments)}}
/* --- conduite --- */
let DRV63=null;
function drive63UI(t){let el=document.getElementById('drive63');if(!el){el=document.createElement('div');el.id='drive63';el.style.cssText='position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:60;background:rgba(15,23,42,.82);color:#fff;font:600 13px/1.35 system-ui,sans-serif;padding:7px 14px;border-radius:10px;pointer-events:none;display:none;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.3)';document.body.appendChild(el)}
  if(t){el.innerHTML=t;el.style.display='block'}else el.style.display='none'}
function carBox63(g){const B=new THREE.Box3().setFromObject(g);return B}
function drive63Near(){if(!T3.cars63||!on3D())return null;const traf=new Set((T3.traffic||[]).map(t=>t.g));let best=null,bd=1e9;
  T3.cars63.forEach(g=>{if(traf.has(g)||!g.parent)return;const d=Math.hypot(g.position.x-ST.x,g.position.z-ST.y);if(d<bd){bd=d;best=g}});return bd<8.5?best:null}
function drive63Enter(g){const B=carBox63(g);const cx=(B.min.x+B.max.x)/2,cz=(B.min.z+B.max.z)/2;
  /* on retire la collision de la voiture qu'on conduit */
  const removed=[];T3.solids=T3.solids.filter(s=>{const sx=s[0]+s[2]/2,sz=s[1]+s[3]/2;const hit=Math.abs(sx-cx)<3&&Math.abs(sz-cz)<3&&s[2]<14&&s[3]<14;if(hit)removed.push(s);return !hit});
  g.children.forEach(c=>{if(c.position.y>=1.4){c.userData.hid63=c.visible;c.visible=false}});ST.drive={g,v:0,h:g.rotation.y,look:0};ST.tx=null;sfx&&sfx('click');toast&&toast('🚗 Tu prends le volant ! Flèches / ZQSD pour conduire, F pour descendre')}
function drive63Exit(silent){const D=ST.drive;if(!D)return;const g=D.g;ST.drive=null;drive63UI(null);if(g)g.children.forEach(c=>{if(c.userData.hid63!==undefined){c.visible=c.userData.hid63;delete c.userData.hid63}});
  if(g&&g.parent&&!silent){const B=carBox63(g);T3.solids.push([B.min.x+.6,B.min.z+.6,B.max.x-B.min.x-1.2,B.max.z-B.min.z-1.2]);
    /* le joueur descend côté conducteur, sinon de l'autre côté */
    const side=[[-Math.sin(D.h),-Math.cos(D.h)],[Math.sin(D.h),Math.cos(D.h)]];for(const [sx,sz] of side){const px=g.position.x+sx*4.6,pz=g.position.z+sz*4.6;if(!hit3(px,pz)){ST.x=px;ST.y=pz;break}}}
  if(!silent)toast&&toast('Tu descends de la voiture.')}
function drive63Tick(dt){if(!ST||!T3)return;const D=ST.drive;
  if(!D){const g=ST.dlg||ST.cine||ST.phone?null:drive63Near();DRV63=g;drive63UI(g?'🚗 <b>F</b> : prendre le volant':null);return}
  const g=D.g;if(!g||!g.parent){ST.drive=null;drive63UI(null);return}
  const k=ST.keys||{};const up=k.ArrowUp||k.z||k.w,dn=k.ArrowDown||k.s,lf=k.ArrowLeft||k.q||k.a,rt=k.ArrowRight||k.d;
  const MAX=46,REV=-14;if(up)D.v+=(D.v<0?40:24)*dt;else if(dn)D.v-=(D.v>0?44:16)*dt;else D.v*=Math.pow(.45,dt);if(k.Shift&&up)D.v+=10*dt;
  D.v=Math.max(REV,Math.min(MAX*(k.Shift?1.25:1),D.v));if(Math.abs(D.v)<.05&&!up&&!dn)D.v=0;
  const steer=(lf?1:0)-(rt?1:0);D.h+=steer*dt*Math.min(1.6,Math.abs(D.v)*.09)*Math.sign(D.v||1);
  const fx=Math.cos(D.h),fz=-Math.sin(D.h);const ox=g.position.x,oz=g.position.z;let nx=ox+fx*D.v*dt,nz=oz+fz*D.v*dt;
  const W=(MAP().W||100),H=(MAP().H||75);nx=Math.max(3,Math.min(W-3,nx));nz=Math.max(3,Math.min(H-3,nz));
  /* collision : avant/arrière et coins de la voiture */
  const L=4.6,Wd=2.1,sgn=D.v>=0?1:-1;const pts=[[L*sgn,0],[L*sgn,Wd],[L*sgn,-Wd],[0,Wd],[0,-Wd]].map(([a,b])=>[nx+fx*a+(-fz)*b,nz+fz*a+fx*b]);
  if(pts.some(([x,z])=>hit3(x,z))){D.v=-D.v*.25;nx=ox;nz=oz;if(Math.abs(D.v)>2&&sfx)sfx('hit')}
  g.position.x=nx;g.position.z=nz;g.rotation.y=D.h;
  /* roues qui tournent */
  g.children.forEach(c=>{if(c.geometry&&c.geometry.parameters&&c.geometry.parameters.radiusTop&&c.position.y<.5)c.rotation.y=(c.rotation.y||0)+D.v*dt*.8});
  /* le joueur est assis au volant : caméra à la place du conducteur */
  const seatB=-.4,seatS=1.1;ST.x=nx+fx*seatB+fz*seatS;ST.y=nz+fz*seatB-fx*seatS;ST.tx=null;
  D.look*=Math.pow(.1,dt);YAW=D.h-Math.PI/2+D.look;
  drive63UI(`🚗 ${Math.round(Math.abs(D.v)*.38*3.6)} km/h · <b>F</b> : descendre`)}
document.addEventListener('keydown',e=>{if(!ST||!on3D||!on3D())return;const key=e.key.length===1?e.key.toLowerCase():e.key;if(key!=='f'||ST.dlg||ST.phone)return;
  if(ST.drive){if(Math.abs(ST.drive.v)<6)drive63Exit();else toast&&toast('Ralentis d’abord pour descendre !');return}if(DRV63)drive63Enter(DRV63)});
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{drive63Tick(dt)}catch(e){console.warn(e)}}}
/* tactile : un bouton « Conduire » apparaît sur mobile */
{const b=document.createElement('button');b.id='drive63b';b.textContent='🚗';b.style.cssText='position:fixed;right:16px;bottom:150px;z-index:61;width:54px;height:54px;border-radius:50%;border:0;background:#f26b1d;color:#fff;font-size:24px;display:none;box-shadow:0 4px 12px rgba(0,0,0,.3)';
  b.onclick=()=>{if(ST&&ST.drive){if(Math.abs(ST.drive.v)<6)drive63Exit()}else if(DRV63)drive63Enter(DRV63)};document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(b));if(document.body)document.body.appendChild(b);
  setInterval(()=>{const show=('ontouchstart' in window)&&ST&&(ST.drive||DRV63)&&document.querySelector('#story.on');b.style.display=show?'block':'none'},400)}

/* =================== cheveux : texture plus fine (stries, racines, reflets, relief) =================== */
hairTex61=function(){if(HTX61)return[HTX61,HBM61];const S=512;
  const mk=bump=>{const cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');let sd=bump?77:55;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
    g.fillStyle=bump?'#7a7a7a':'#a6a6a6';g.fillRect(0,0,S,S);
    for(let i=0;i<5200;i++){const x=r()*S,w=.35+r()*1.1,v=bump?(r()<.5?40:215):(r()<.18?235:r()<.5?95:150+r()*70|0);const a=bump?.45:.28+r()*.35;g.strokeStyle=`rgba(${v},${v},${v},${a})`;g.lineWidth=w;g.beginPath();const sway=(r()-.5)*10;
      g.moveTo(x,-6);g.bezierCurveTo(x+sway,S*.3,x-sway,S*.65,x+sway*.6,S+6);g.stroke()}
    if(!bump){/* racines plus sombres en haut, pointes un peu plus claires, deux bandes de reflet */const G=g.createLinearGradient(0,0,0,S);G.addColorStop(0,'rgba(0,0,0,.38)');G.addColorStop(.22,'rgba(0,0,0,.08)');G.addColorStop(.42,'rgba(255,255,255,.14)');G.addColorStop(.5,'rgba(255,255,255,.02)');G.addColorStop(.7,'rgba(255,255,255,.1)');G.addColorStop(1,'rgba(255,255,255,.05)');g.fillStyle=G;g.fillRect(0,0,S,S)}
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(!bump&&THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
  HTX61=mk(false);HBM61=mk(true);return[HTX61,HBM61]};
hair61=function(c,cap){const k='h63'+c+(cap?'c':'');if(MT59[k])return MT59[k];const [t,b]=hairTex61();const tm=t.clone(),bm=b.clone();tm.needsUpdate=bm.needsUpdate=true;tm.repeat.set(cap?5:1,cap?1.2:1);bm.repeat.copy(tm.repeat);
  const C=new THREE.Color(c);const hsl={};C.getHSL(hsl);if(hsl.l<.12)C.setHSL(hsl.h,hsl.s,.12);
  return MT59[k]=new THREE.MeshStandardMaterial({color:C.multiplyScalar(1.25),map:tm,bumpMap:bm,bumpScale:.004,roughness:.56,metalness:.05,side:THREE.DoubleSide})};

/* =================== v64 : améliorations de l'audit =================== */
/* ---------- réglages : sensibilité souris, inversion, compteur FPS ---------- */
const OPT64=()=>{const s=stS();if(!s.opt64)s.opt64={sens:1,inv:0,fps:0};return s.opt64};
{const _ps=phoneSettings;phoneSettings=function(){const d=_ps();const x=document.createElement('div');x.className='ph-set';const draw=()=>{const o=OPT64();x.innerHTML=`
  <button data-o="sens">Sensibilité souris <span>${o.sens.toFixed(2).replace(/0$/,'')}×</span></button><button data-o="inv">Inverser la caméra <span>${o.inv?'Oui':'Non'}</span></button>
  <button data-o="fps">Compteur d’images/s <span>${o.fps?'Affiché':'Masqué'}</span></button><button data-o="keys">Clavier <span>ZQSD (Z/W avant)</span></button>`};draw();
  x.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const o=OPT64(),k=b.dataset.o;if(k==='sens'){const L=[.5,.75,1,1.5,2];o.sens=L[(L.indexOf(o.sens)+1)%L.length]}if(k==='inv')o.inv=o.inv?0:1;if(k==='fps')o.fps=o.fps?0:1;save();draw()});d.appendChild(x);return d}}
/* applique sensibilité et inversion aux deux façons de regarder (souris capturée et bord d'écran) */
document.addEventListener('mousemove',e=>{if(!T3||!ST||ST.dlg||ST.phone)return;const o=OPT64();if(o.sens===1&&!o.inv)return;const locked=typeof fpLocked==='function'&&fpLocked();const free=typeof MLK!=='undefined'&&MLK.in&&typeof camFree==='function'&&camFree();if(!locked&&!free)return;
  const mx=Math.max(-45,Math.min(45,e.movementX||0)),my=Math.max(-45,Math.min(45,e.movementY||0));const kx=locked?.0026:.0045,ky=locked?.0022:.0034;
  YAW-=mx*kx*(o.sens-1);T3.pitch=Math.max(-.7,Math.min(.55,(T3.pitch||0)-my*ky*(o.sens-1)+(o.inv?2*my*ky*o.sens:0)))},true);
/* QWERTY : la touche A sert aussi à aller à gauche */

/* compteur FPS */
let FPS64={t:0,n:0,v:0};function fps64(dt){const o=OPT64();let el=document.getElementById('fps64');if(!o.fps){if(el)el.style.display='none';return}if(!el){el=document.createElement('div');el.id='fps64';el.style.cssText='position:fixed;left:10px;bottom:10px;z-index:70;background:rgba(0,0,0,.6);color:#a3e635;font:600 12px monospace;padding:3px 7px;border-radius:6px;pointer-events:none';document.body.appendChild(el)}
  el.style.display='block';FPS64.t+=dt;FPS64.n++;if(FPS64.t>.5){FPS64.v=Math.round(FPS64.n/FPS64.t);FPS64.t=0;FPS64.n=0;el.textContent=FPS64.v+' img/s'}}
/* téléphones : graphismes rapides par défaut */


/* ---------- carte complète (touche M) ---------- */
function openMap64(){if(!T3||!ST||!on3D())return;const M=MAP(),W=M.W||100,H=M.H||75,OUTD=['campus','bourg','guinguette','bouffay','bkext'].includes(ST.map);const S0=Math.min(innerWidth*.86,980),sc=S0/W,CH=H*sc;
  modal(`<div class="mbox" style="max-width:${S0+40}px"><h3>🗺️ ${M.name||'Carte'}</h3><canvas id="map64" width="${Math.round(S0)}" height="${Math.round(CH)}" style="width:100%;border-radius:10px;background:#2a2c31"></canvas>
    <p class="dsmall">● orange : sorties · ● jaune : quêtes · ● blanc : personnes · ▲ toi${T3.cars63&&T3.cars63.length?' · ▬ bleu : voitures':''}</p><div class="acts"><button class="btn" data-x>Fermer (Tab)</button></div></div>`);
  const cv=$('#map64'),g=cv.getContext('2d');g.scale(sc,sc);const tex=T3.tex&&T3.tex['f:'+ST.map];if(tex&&tex.image&&OUTD){try{g.drawImage(tex.image,0,0,W,H)}catch(e){}}else{g.fillStyle='#d6cdbd';g.fillRect(0,0,W,H)}
  g.fillStyle=OUTD?'rgba(30,28,26,.62)':'#4a4540';(T3.solids||[]).forEach(s=>{if(s[2]*s[3]>(OUTD?2:.2))g.fillRect(s[0],s[1],s[2],s[3])});
  (T3.cars63||[]).forEach(c=>{if(!c.parent)return;g.save();g.translate(c.position.x,c.position.z);g.rotate(-c.rotation.y);g.fillStyle='#3b82f6';g.fillRect(-4.6,-2.1,9.2,4.2);g.restore()});
  g.font=`bold ${11/sc}px system-ui`;g.textAlign='center';(M.exits||[]).forEach(e=>{if(e.hidden)return;g.fillStyle='#f97316';g.beginPath();g.arc(e.x,e.y,5/sc*2,0,7);g.fill();if(e.label||e.to){g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=3/sc;const t=e.label||(MAPS[e.to]&&MAPS[e.to].name)||e.to;g.strokeText(t,e.x,e.y-8/sc);g.fillText(t,e.x,e.y-8/sc)}});
  try{M.npcs().forEach(n=>{if(!n||n.mach)return;const q=npcP(n);const qh=QS.some(x=>x.giver===n.id&&!qDone(x.id));g.fillStyle=qh?'#fbbf24':'rgba(255,255,255,.85)';g.beginPath();g.arc(q.x,q.y,(qh?6:3.5)/sc,0,7);g.fill();if(qh){g.fillStyle='#fde68a';g.fillText(n.n||'',q.x,q.y-9/sc)}})}catch(e){}
  g.save();g.translate(ST.x,ST.y);g.rotate(-YAW);g.fillStyle='#ef4444';g.strokeStyle='#fff';g.lineWidth=2/sc;g.beginPath();g.moveTo(0,-9/sc);g.lineTo(6/sc,7/sc);g.lineTo(-6/sc,7/sc);g.closePath();g.fill();g.stroke();g.restore()}
document.addEventListener('keydown',e=>{if(!ST||!document.querySelector('#story.on'))return;if(e.key!=='Tab'||ST.dlg||ST.phone)return;e.preventDefault();if(document.querySelector('#map64')){closeModal();return}if(document.querySelector('#modal.on'))return;openMap64()});

/* ---------- voitures plus réalistes : carrosserie arrondie, vitres, phares, rétroviseurs ---------- */
function carBodyG64(){return geo('carb64',()=>{const s=new THREE.Shape();s.moveTo(-1.95,.3);s.lineTo(-1.99,.62);s.quadraticCurveTo(-2,.86,-1.78,.95);s.lineTo(-1.15,1.02);s.lineTo(.92,1.02);s.quadraticCurveTo(1.5,.96,1.8,.86);s.quadraticCurveTo(2.0,.8,1.99,.55);s.lineTo(1.95,.3);
  [[1.25],[-1.25]].forEach(([x])=>{s.lineTo(x+.47,.3);s.absarc(x,.3,.47,0,Math.PI,false);s.lineTo(x-.47,.3)});s.lineTo(-1.95,.3);
  const G=new THREE.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:3,curveSegments:12});G.translate(0,0,-.85);G.computeVertexNormals();return G})}
function carRoof64(g,paint){const seg=(x1,y1,x2,y2,z)=>{const L=Math.hypot(x2-x1,y2-y1);const m=new THREE.Mesh(geo('cpl64'+L.toFixed(3),()=>new THREE.BoxGeometry(L,.07,.09)),paint);m.position.set((x1+x2)/2,(y1+y2)/2,z);m.rotation.z=Math.atan2(y2-y1,x2-x1);g.add(m)};
  const r=new THREE.Mesh(geo('roof64',()=>{const G=new THREE.BoxGeometry(1.2,.07,1.66);return G}),paint);r.position.set(-.21,1.47,0);g.add(r);
  [-.8,.8].forEach(z=>{seg(.94,1.0,.35,1.46,z);seg(-1.17,1.0,-.77,1.45,z);seg(-.2,1.02,-.2,1.46,z)})}
function carGlassG64(){return geo('carg64',()=>{const P=[[-1.16,1.0],[-.76,1.43],[.34,1.45],[.92,1.0]];const v=[],idx=[];const zs=[-.8,.8];
  /* côtés */zs.forEach(z=>{const b=v.length/3;P.forEach(([x,y])=>v.push(x,y,z));idx.push(b,b+1,b+2,b,b+2,b+3)});
  /* pare-brise, lunette arrière, toit vitré non */[[2,3],[0,1]].forEach(([a,c])=>{const b=v.length/3;[[P[a],-.8],[P[c],-.8],[P[c],.8],[P[a],.8]].forEach(([[x,y],z])=>v.push(x,y,z));idx.push(b,b+1,b+2,b,b+2,b+3)});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(v,3));G.setIndex(idx);G.computeVertexNormals();return G})}
function car64(R,x,z,c,rot=0){const g=new THREE.Group();const night=typeof todKey==='function'&&todKey()!=='day';
  const paint=new THREE.MeshStandardMaterial({color:c,roughness:.32,metalness:.35});const body=new THREE.Mesh(carBodyG64(),paint);g.add(body);carRoof64(g,paint);
  g.add(new THREE.Mesh(carGlassG64(),new THREE.MeshStandardMaterial({color:'#1b2635',roughness:.08,metalness:.5,transparent:true,opacity:.55,side:THREE.DoubleSide})));
  const blk=mat('#16181d',{roughness:.7});g.add(boxM(.08,.22,1.3,'#16181d',1.99,.62,0));g.add(boxM(.06,.16,.5,'#f4f4f0',2.0,.42,0));g.add(boxM(.06,.16,.5,'#f4f4f0',-2.0,.5,0));
  const HL=new THREE.MeshStandardMaterial({color:'#fffbe8',emissive:'#fff3c8',emissiveIntensity:night?1.4:.25}),TL=new THREE.MeshStandardMaterial({color:'#b91c1c',emissive:'#ef4444',emissiveIntensity:night?.9:.2});
  [-1,1].forEach(s=>{const h=new THREE.Mesh(geo('hl64',()=>new THREE.BoxGeometry(.08,.14,.36)),HL);h.position.set(1.97,.76,s*.6);g.add(h);const t=new THREE.Mesh(geo('tl64',()=>new THREE.BoxGeometry(.06,.14,.34)),TL);t.position.set(-2.0,.84,s*.62);g.add(t);
    const m=boxM(.16,.12,.22,c,.82,1.08,s*.98);g.add(m);g.add(boxM(.04,.1,.18,'#9ca3af',.89,1.08,s*1.0))});
  [-1,1].forEach(a=>[-1,1].forEach(b=>{const w=new THREE.Mesh(geo('tire64',()=>new THREE.CylinderGeometry(.4,.4,.3,22)),blk);w.rotation.x=Math.PI/2;w.position.set(a*1.25,.4,b*.8);g.add(w);
    const rim=new THREE.Mesh(geo('rim64',()=>new THREE.CylinderGeometry(.25,.25,.32,14)),mat('#cbd5e1',{metalness:.7,roughness:.3}));rim.rotation.x=Math.PI/2;rim.position.copy(w.position);g.add(rim)}));
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.position.set(x,0,z);g.rotation.y=rot;R.add(g);return g}
{const _w=car;/* le wrapper v63 appelle l'ancien car() : on remplace l'intérieur, en gardant l'échelle et l'enregistrement */car=function(R,x,z,c,rot=0){const g=car64(R,x,z,c,rot);g.scale.setScalar(2.4);(T3.cars63=T3.cars63||[]).push(g);return g}}

/* ---------- conduite : vue 3e personne (C), caméra à hauteur de conducteur, son du moteur, klaxon (H), piétons ---------- */
const AUD64={};function engine64(on,v){try{if(S&&S.mute)on=false;if(!on){if(AUD64.g){AUD64.g.gain.setTargetAtTime(0,AUD64.c.currentTime,.1)}return}
  if(!AUD64.c){const C=(typeof sfxCtx==='function'&&sfxCtx())||new (window.AudioContext||window.webkitAudioContext)();const o=C.createOscillator(),o2=C.createOscillator(),f=C.createBiquadFilter(),g=C.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=420;f.Q.value=.5;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect((window.AUDIO&&AUDIO.sfx)||C.destination);o.start();o2.start();Object.assign(AUD64,{c:C,o,o2,f,g})}
  const a=Math.abs(v);AUD64.o.frequency.setTargetAtTime(38+a*3.2,AUD64.c.currentTime,.08);AUD64.o2.frequency.setTargetAtTime(19+a*1.6,AUD64.c.currentTime,.08);AUD64.f.frequency.setTargetAtTime(300+a*18,AUD64.c.currentTime,.1);AUD64.g.gain.setTargetAtTime(.035+Math.min(.04,a*.001),AUD64.c.currentTime,.1)}catch(e){}}
function horn64(){try{if(S&&S.mute)return;const C=AUD64.c||(typeof sfxCtx==='function'&&sfxCtx())||new (window.AudioContext||window.webkitAudioContext)();AUD64.c=C;[392,494].forEach(fq=>{const o=C.createOscillator(),g=C.createGain();o.type='square';o.frequency.value=fq;g.gain.value=.05;o.connect(g);g.connect((window.AUDIO&&AUDIO.sfx)||C.destination);o.start();g.gain.setTargetAtTime(0,C.currentTime+.35,.05);o.stop(C.currentTime+.6)})}catch(e){}}
document.addEventListener('keydown',e=>{if(!ST||!ST.drive)return;const k=e.key.toLowerCase();if(k==='c'){ST.drive.chase=!ST.drive.chase;toast(ST.drive.chase?'Vue derrière la voiture':'Vue conducteur')}if(k==='h')horn64();if(k==='r'&&ST.map==='campus')race64Start()});
/* caméra : réglée juste avant l'image, après la caméra normale du jeu */
function camDrive64(){const D=ST&&ST.drive;if(!D||!T3||!T3.cam)return;const g=D.g;const fx=Math.cos(D.h),fz=-Math.sin(D.h);const cam=T3.cam;
  if(D.chase){const want=new THREE.Vector3(g.position.x-fx*20,8.5,g.position.z-fz*20);D.cp=D.cp?D.cp.lerp(want,.12):want.clone();cam.position.copy(D.cp);cam.lookAt(g.position.x+fx*6,2.6,g.position.z+fz*6)}
  else{cam.position.y-=1.0;const p=T3.pitch||0;cam.lookAt(cam.position.x-Math.sin(YAW)*10*Math.cos(p),cam.position.y+Math.sin(p)*10,cam.position.z-Math.cos(YAW)*10*Math.cos(p))}}
function hookRender64(){if(!T3||!T3.r||T3.r._w64)return;const r0=T3.r.render.bind(T3.r);T3.r.render=(sc,cam)=>{try{if(cam===T3.cam)camDrive64()}catch(e){}return r0(sc,cam)};T3.r._w64=1}
/* piétons : la voiture freine toute seule devant quelqu'un */
let PED64=0;function peds64(dt){const D=ST.drive;if(!D||Math.abs(D.v)<1)return;const g=D.g,fx=Math.cos(D.h),fz=-Math.sin(D.h),sg=Math.sign(D.v);PED64-=dt;
  const near=p=>{const dx=p.x-g.position.x,dz=p.z-g.position.z;const fwd=(dx*fx+dz*fz)*sg,lat=Math.abs(-dx*fz+dz*fx);return fwd>2&&fwd<9+Math.abs(D.v)*.25&&lat<3.2};
  let hit=false;Object.values(T3.chars||{}).forEach(c=>{if(c&&c.g&&c.legs&&c.g.parent&&near(c.g.position))hit=true});(T3.nwalk||[]).forEach(w=>{const p=w.g?w.g.position:w.c&&w.c.g?w.c.g.position:null;if(p&&near(p))hit=true});
  if(hit){D.v*=Math.pow(.02,dt);if(PED64<=0){PED64=3;toast('🚸 Attention, piéton ! Freinage automatique');horn64()}}}
/* course chronométrée sur les routes du campus (touche R au volant) */
let RACE64=null;function race64Start(){if(!T3.traffic||!T3.traffic.length){toast('Pas de circuit ici');return}if(RACE64)race64Clear();const pts=[];T3.traffic.slice(0,2).forEach(t=>{for(let i=0;i<4;i++)pts.push(bez(.12+i*.25,t.pts))});
  RACE64={i:0,t:0,cp:pts.map(([x,z])=>{const r=new THREE.Mesh(geo('ring64',()=>new THREE.TorusGeometry(5,.35,8,28)),new THREE.MeshBasicMaterial({color:'#f97316'}));r.position.set(x,5.5,z);T3.root.add(r);return r})};RACE64.cp.forEach((r,i)=>r.visible=i===0);toast('🏁 Course lancée ! Passe dans les 8 anneaux orange le plus vite possible')}
function race64Clear(){if(!RACE64)return;RACE64.cp.forEach(r=>r.parent&&r.parent.remove(r));RACE64=null}
function race64Tick(dt){if(!RACE64)return;if(!ST.drive||ST.map!=='campus'){race64Clear();return}RACE64.t+=dt;const r=RACE64.cp[RACE64.i];r.rotation.y+=dt*1.5;const g=ST.drive.g;
  if(Math.hypot(r.position.x-g.position.x,r.position.z-g.position.z)<8){r.visible=false;sfx&&sfx('coin');RACE64.i++;if(RACE64.i>=RACE64.cp.length){const t=RACE64.t;const b=stS().race64;const rec=!b||t<b;if(rec){stS().race64=t;save()}toast(`🏁 Arrivée en ${t.toFixed(1)} s${rec?' — nouveau record !':` (record : ${b.toFixed(1)} s)`}`,4200);race64Clear();return}RACE64.cp[RACE64.i].visible=true}
  drive63UI(`🏁 ${RACE64.t.toFixed(1)} s · anneau ${RACE64.i+1}/${RACE64.cp.length} · ${Math.round(Math.abs(ST.drive.v)*.38*3.6)} km/h`)}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{if(!FPS64.mob){FPS64.mob=1;try{if(matchMedia('(pointer:coarse)').matches&&stS().gfx===undefined){stS().gfx='lo';save();if(typeof cycleGfx==='function'){}}}catch(e){}}hookRender64();fps64(dt);if(ST&&ST.drive){peds64(dt);engine64(true,ST.drive.v);race64Tick(dt)}else engine64(false,0);
  if(ST&&ST.drive&&!RACE64&&ST.map==='campus'){const el=document.getElementById('drive63');if(el&&el.innerHTML.indexOf('R :')<0)el.innerHTML+=' · <b>R</b> : course chrono · <b>C</b> : vue · <b>H</b> : klaxon';}
  else if(ST&&ST.drive&&!RACE64){const el=document.getElementById('drive63');if(el&&el.innerHTML.indexOf('C :')<0)el.innerHTML+=' · <b>C</b> : vue · <b>H</b> : klaxon'}}catch(e){}}}

