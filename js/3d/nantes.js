/* ===================================================================
   v55 : Nantes reconstruite, tram L1, table des copains, promenades,
         Burger King (extérieur + étage), portes, caméra à la souris
   =================================================================== */
const FINE_PTR=typeof matchMedia==='function'&&matchMedia('(pointer:fine)').matches;
function stuBy(nom,pre){return STUDENTS.find(c=>c.stu&&c.stu.nom===nom&&c.stu.pre===pre)}
const ILI=()=>stuBy('CHLIH','Iliasse');
function charWP(c){if(!c||!c.g)return null;if(c.g.parent&&T3&&c.g.parent!==T3.root){const v=c.g.getWorldPosition(new THREE.Vector3());return{x:v.x,z:v.z,y:v.y}}return{x:c.g.position.x,z:c.g.position.z,y:c.g.position.y}}
['wattman','megane','bkdrive'].forEach(i=>NOWANDER.add(i));

/* ---------- assis à une table ---------- */
function beerMesh(){const g=new THREE.Group();const gl=new THREE.Mesh(geo('pintG',()=>new THREE.CylinderGeometry(.15,.115,.48,14)),new THREE.MeshPhysicalMaterial({color:'#e3a53a',roughness:.12,transparent:true,opacity:.86,emissive:'#5a3500',emissiveIntensity:.22}));g.add(gl);
  const f=new THREE.Mesh(geo('pintF',()=>new THREE.CylinderGeometry(.155,.15,.09,14)),mat('#fffaf0',{roughness:.9}));f.position.y=.27;g.add(f);return g}
function chair(R,x,z,ry,c='#1f2937'){const g=new THREE.Group();g.add(boxM(1.15,.14,1.1,c,0,1.18,0));g.add(boxM(1.15,1.35,.12,c,0,1.92,-.5));[[-.48,-.45],[.48,-.45],[-.48,.45],[.48,.45]].forEach(([a,b])=>g.add(boxM(.09,1.15,.09,'#3f3f46',a,.58,b)));g.position.set(x,heightAt(x,z),z);g.rotation.y=ry;R.add(g);return g}
function seatsAt(t){const out=[];for(let i=0;i<t.n;i++){const a=(t.a0||0)+i/t.n*Math.PI*2,sx=t.x+Math.sin(a)*2.35,sz=t.z+Math.cos(a)*2.35;out.push({x:sx,z:sz,ry:Math.atan2(t.x-sx,t.z-sz),tx:t.x,tz:t.z})}return out}
function barTable(R,t,col){const x=t.x,z=t.z,y0=heightAt(x,z);const top=new THREE.Mesh(geo('btop',()=>new THREE.CylinderGeometry(1.45,1.45,.12,24)),mat('#6b4a2b',{roughness:.55}));top.position.set(x,y0+2.05,z);top.castShadow=true;R.add(top);
  R.add(boxM(.16,2,.16,'#27272a',x,y0+1,z));const base=new THREE.Mesh(geo('bbase',()=>new THREE.CylinderGeometry(.7,.8,.1,14)),mat('#27272a'));base.position.set(x,y0+.05,z);R.add(base);T3.solids.push([x-1.1,z-1.1,2.2,2.2]);
  seatsAt(t).forEach(s=>chair(R,s.x,s.z,s.ry,col));for(let i=0;i<2;i++){const b=beerMesh();b.position.set(x+Math.sin(i*2.6+.4)*.6,y0+2.36,z+Math.cos(i*2.6+.4)*.6);R.add(b)}
  if(t.para){const p=new THREE.Mesh(geo('para',()=>new THREE.ConeGeometry(3.2,1.2,10,1,true)),new THREE.MeshStandardMaterial({color:t.para,side:THREE.DoubleSide,roughness:.8}));p.position.set(x,y0+7.2,z);p.castShadow=true;R.add(p);R.add(boxM(.1,5,.1,'#e5e7eb',x,y0+4.6,z))}}
let _hv=null;
function sitChar(c,s){if(!c||!c.legs)return;c.seated=s;if(s.local){c.g.position.set(s.x,0,s.z)}else c.g.position.set(s.x,0,s.z);c.g.rotation.y=s.ry||0;
  c.body.position.y=0;c.body.rotation.set(.05,0,0);c.g.updateMatrixWorld(true);_hv=_hv||new THREE.Vector3();_hv.set(0,2.3,0).applyMatrix4(c.body.matrixWorld);const hip=_hv.y-c.g.getWorldPosition(new THREE.Vector3()).y;
  c.g.position.y=(s.local?(s.floor||0):heightAt(s.x,s.z))+(s.h||1.28)-hip+.08;
  c.legs.forEach((l,i)=>l.rotation.set(-1.5,0,(i?1:-1)*.07));c.knees.forEach(k=>k.rotation.x=1.5);
  c.arms.forEach((a,i)=>a.rotation.set(s.drive?-1.05:-.6,0,(i?-1:1)*.14));(c.elbows||[]).forEach(e=>e.rotation.x=s.drive?-.7:-1.1);
  if(s.beer&&c.hands&&!c._beer){const b=beerMesh();b.position.set(0,-.2,.05);c.hands[0].add(b);c._beer=b}
  c.sd={t:2+Math.random()*9,dr:0,talk:Math.random()*6}}
let _q1=null;
function seatTick(c,dt,px,pz){const s=c.sd||(c.sd={t:4,dr:0,talk:0});const S0=c.seated;s.t-=dt;
  if(S0.drive){c.arms.forEach((a,i)=>{a.rotation.x=-1.05+Math.sin(T3.t*.9+i)*.03});charLife(c,dt,null);return}
  if(s.dr>0){s.dr-=dt;const k=Math.sin(Math.min(1,(2.4-s.dr)/2.4)*Math.PI);c.arms[0].rotation.x=-.6-k*.8;c.elbows[0].rotation.x=-1.1-k*1.25;if(c.head)c.head.rotation.x=-k*.2}
  else if(s.t<=0&&c._beer){s.dr=2.4;s.t=7+Math.random()*12}
  s.talk-=dt;if(s.talk<0){s.talk=4+Math.random()*7;s.gest=1.6}if(s.gest>0){s.gest-=dt;c.arms[1].rotation.x=-.6-Math.abs(Math.sin(T3.t*5))*.45;c.elbows[1].rotation.x=-1.1-Math.sin(T3.t*4)*.3}else c.arms[1].rotation.x=-.6;
  if(c._beer){_q1=_q1||new THREE.Quaternion();c.hands[0].updateWorldMatrix(true,false);c.hands[0].getWorldQuaternion(_q1).invert();c._beer.quaternion.copy(_q1)}
  const w=charWP(c);const d=Math.hypot(px-w.x,pz-w.z);charLife(c,dt,d<7?{x:px,z:pz}:{x:S0.tx??w.x,z:S0.tz??w.z})}

/* ---------- promenades humaines ---------- */
function inMapXY(x,z){const M=MAP();return x>2.5&&z>3.5&&x<(M.W||100)-2.5&&z<(M.H||75)-2.5}
function pickWalk(c,W,stu,OUTD){const p=c.g.position;
  for(let k=0;k<16;k++){let tx,tz;const r=Math.random();
    if(!stu||r<.24){const a=Math.random()*6.283,d=.8+Math.random()*(stu?7:W.R);tx=W.hx+Math.cos(a)*d;tz=W.hz+Math.sin(a)*d}
    else if(r<.52){const os=Object.values(T3.chars).filter(o=>o!==c&&o.n&&!o.mach&&o.g.parent===T3.root);const o=os[Math.random()*os.length|0];if(!o)continue;const a=Math.random()*6.283;tx=o.g.position.x+Math.cos(a)*3.4;tz=o.g.position.z+Math.sin(a)*3.4}
    else{const a=Math.random()*6.283,d=(OUTD?9:4)+Math.random()*(OUTD?38:12);tx=p.x+Math.cos(a)*d;tz=p.z+Math.sin(a)*d}
    if(Math.hypot(tx-W.hx,tz-W.hz)>W.R||!inMapXY(tx,tz)||hit3(tx,tz))continue;
    let ok=true;const L=Math.hypot(tx-p.x,tz-p.z),n=Math.ceil(L/2.5);for(let i=1;i<n;i++){const u=i/n;if(hit3(p.x+(tx-p.x)*u,p.z+(tz-p.z)*u)){ok=false;break}}if(!ok&&k<12)continue;
    W.tx=tx;W.tz=tz;W.idle=null;if(c.arms){c.arms[1].rotation.set(0,0,0);if(c.elbows)c.elbows[1].rotation.x=0}return true}return false}
function npcWalk(c,dt,px,pz){const n=c.n;if(!n||!c.legs||c.fighter||c.walk||c.path||n.car||n.board||NOWANDER.has(n.id)||T3.fight||c.mach||c.g.parent!==T3.root)return false;
  if(ST.dlg&&ST.dlg.n&&ST.dlg.n.id===n.id){if(c.wa){c.wa=0;swing(c,0,0)}return false}
  const p=c.g.position,stu=!!(CARDS[n.id]&&CARDS[n.id].stu),OUTD=['campus','bourg','guinguette','bouffay','bkext'].includes(ST.map);
  const W=c.wd||(c.wd={hx:p.x,hz:p.z,st:'idle',t:.4+Math.random()*5,h:c.g.rotation.y,v:0,sp:(stu?2.6:2.1)+Math.random()*.9,R:stu?(OUTD?60:18):3.4,k:Math.random()*9,stuck:0,av:0});
  const pd=Math.hypot(px-p.x,pz-p.z);
  if(W.st==='idle'){W.t-=dt;W.v=0;if(c.wa>.01){c.wa=Math.max(0,c.wa-dt*3);swing(c,c.wp||0,c.wa)}
    if(pd<4.5)return false;
    if(W.t<=0){if(pickWalk(c,W,stu,OUTD))W.st='walk';else W.t=1+Math.random()*2}
    if(W.idle==='phone'){c.arms[1].rotation.set(-1.2,0,-.3);if(c.elbows)c.elbows[1].rotation.x=-1.75;if(c.head)c.head.rotation.x=.38;c.g.rotation.y=lerpAng(c.g.rotation.y,W.h,Math.min(1,dt*3));return true}
    if(W.idle==='look'){c.g.rotation.y=lerpAng(c.g.rotation.y,W.h+Math.sin(T3.t*.55+W.k)*.95,Math.min(1,dt*2));return true}
    return false}
  if(pd<3.2){W.st='idle';W.t=1.5+Math.random()*2.5;W.idle=null;return false}
  const dx=W.tx-p.x,dz=W.tz-p.z,L=Math.hypot(dx,dz);
  if(L<1.1){W.st='idle';W.t=(stu?2.5:4)+Math.random()*(stu?8:10);W.h=c.g.rotation.y;const r=Math.random();W.idle=r<.22?'phone':r<.6?'look':null;return true}
  let want=Math.atan2(dx,dz)+Math.sin(T3.t*.75+W.k)*.11;if(W.av>0){W.av-=dt;want=W.avH}
  const ps=1.8,fx=p.x+Math.sin(W.h)*ps,fz=p.z+Math.cos(W.h)*ps;
  if(W.av<=0&&(hit3(fx,fz)||npcBlockX(fx,fz,c))){let f=null;for(const o of [.55,-.55,1.05,-1.05,1.6,-1.6,2.3,-2.3]){const h2=want+o,qx=p.x+Math.sin(h2)*ps,qz=p.z+Math.cos(h2)*ps;if(!hit3(qx,qz)&&!npcBlockX(qx,qz,c)){f=h2;break}}if(f!==null){W.avH=f;W.av=.75;want=f}else W.stuck+=dt}
  W.h=lerpAng(W.h,want,Math.min(1,dt*2.7));const tsp=(L<2.6?W.sp*.55:W.sp)*(W.av>0?.75:1);W.v+=(tsp-W.v)*Math.min(1,dt*2.3);
  const nx=p.x+Math.sin(W.h)*W.v*dt,nz=p.z+Math.cos(W.h)*W.v*dt;
  if(!hit3(nx,nz)&&!npcBlockX(nx,nz,c)&&inMapXY(nx,nz)){p.x=nx;p.z=nz;p.y=heightAt(nx,nz);W.stuck=Math.max(0,W.stuck-dt*.5)}else{W.stuck+=dt;W.v*=.5}
  if(W.stuck>1.5){W.st='idle';W.t=.5+Math.random()*1.2;W.stuck=0}
  c.g.rotation.y=W.h;const amp=Math.min(.6,.16+W.v*.15);c.wa=(c.wa||0)+(amp-(c.wa||0))*Math.min(1,dt*5);c.wp=(c.wp||0)+dt*W.v*2.55;swing(c,c.wp,c.wa);if(c.head)c.head.rotation.x*=.9;return true}

/* ---------- portes de changement de zone ---------- */
function exitDoor(R,e,id,OUT,W,H){let px=e.x,pz=e.y,nx=0,nz=1,kind='door';let z=e.zone;if(z&&id==='campus')z=z.map(v=>v*CS);
  if(z){const c=[[Math.abs(e.y-z[1]),0],[Math.abs(e.y-(z[1]+z[3])),1],[Math.abs(e.x-z[0]),2],[Math.abs(e.x-(z[0]+z[2])),3]].sort((a,b)=>a[0]-b[0])[0][1];const cx=v=>Math.max(z[0]+4,Math.min(z[0]+z[2]-4,v)),cz=v=>Math.max(z[1]+4,Math.min(z[1]+z[3]-4,v));
    if(c===0){pz=z[1];px=cx(e.x);nz=-1}else if(c===1){pz=z[1]+z[3];px=cx(e.x);nz=1}else if(c===2){px=z[0];pz=cz(e.y);nx=-1;nz=0}else{px=z[0]+z[2];pz=cz(e.y);nx=1;nz=0}kind='glass'}
  else{const c=[[e.y,0],[H-e.y,1],[e.x,2],[W-e.x,3]].sort((a,b)=>a[0]-b[0])[0];
    if(c[0]<(OUT?10:16)){if(c[1]===0){if(!OUT)pz=0;nz=1}else if(c[1]===1){if(!OUT)pz=H;nz=-1}else if(c[1]===2){if(!OUT)px=0;nx=1;nz=0}else{if(!OUT)px=W;nx=-1;nz=0}if(OUT)kind='gate'}
    else{const dx=W/2-e.x,dz=H/2-e.y,L=Math.hypot(dx,dz)||1;nx=dx/L;nz=dz/L;if(OUT)kind='glass'}}
  if(e.door)kind=e.door;if(kind==='none'){const g=new THREE.Group();g.position.set(e.x,heightAt(e.x,e.y),e.y);g.rotation.y=Math.atan2(nx,nz);g.userData.noSolid=1;R.add(g);const lab=(e.label||'Sortie');const sg=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(9,2.4+lab.length*.42),1.05),new THREE.MeshBasicMaterial({map:signTex(lab,'#16181d','#fde68a'),side:THREE.DoubleSide}));sg.position.set(0,8.5,0);g.add(sg);return{g,x:e.x,z:e.y,open:0,lv:[]}}
  const g=new THREE.Group();g.userData.noSolid=1;g.position.set(px,heightAt(px,pz),pz);g.rotation.y=Math.atan2(nx,nz);R.add(g);const fr=OUT?'#3f3f46':'#e7e2d8',DW=6.2,DH=8.4;
  const o={g,x:px,z:pz,open:0,lv:[]};
  if(kind==='stairs'){for(let i=0;i<8;i++)g.add(boxM(DW,.5,1.1,'#9ca3af',0,.25+i*.5,-.6-i*1.1));[-1,1].forEach(s=>g.add(boxM(.12,1.2,9,'#64748b',s*DW/2,4.6,-4.6)));}
  else if(kind==='gate'){[-1,1].forEach(s=>{g.add(boxM(1.2,9,1.2,'#a8a29e',s*(DW/2+1),4.5,0));g.add(boxM(1.6,.6,1.6,'#78716c',s*(DW/2+1),9.2,0))});g.add(boxM(DW+3.4,1.2,.5,'#1f2937',0,10.2,0))}
  else{[-1,1].forEach(s=>g.add(boxM(.45,DH+.4,.6,fr,s*(DW/2+.22),(DH+.4)/2,.1)));g.add(boxM(DW+.9,.5,.6,fr,0,DH+.45,.1));
    const rec=new THREE.Mesh(new THREE.PlaneGeometry(DW,DH),new THREE.MeshBasicMaterial({color:kind==='glass'?'#ffe2b0':OUT?'#2a2d33':'#f1ede4'}));rec.position.set(0,DH/2,-.5);g.add(rec);
    const lm=kind==='glass'?new THREE.MeshPhysicalMaterial({color:'#bcd7e6',roughness:.05,metalness:.1,transparent:true,opacity:.45}):mat(OUT?'#5b3a24':'#8a6a4a',{roughness:.6});
    [-1,1].forEach(s=>{const pv=new THREE.Group();pv.position.set(s*DW/2,0,0);const lf=new THREE.Mesh(new THREE.BoxGeometry(DW/2-.08,DH-.1,.14),lm);lf.position.set(-s*(DW/4),DH/2,0);pv.add(lf);
      const fr2=boxM(DW/2-.08,.25,.18,'#4b5563',-s*(DW/4),.15,0);pv.add(fr2);const hd=boxM(.12,1.1,.22,'#d6d3d1',-s*(DW/2-.45),DH*.48,.12);pv.add(hd);if(kind!=='glass'){const win=new THREE.Mesh(new THREE.PlaneGeometry(1.3,2),new THREE.MeshPhysicalMaterial({color:'#cfe3ef',roughness:.05,transparent:true,opacity:.5}));win.position.set(-s*(DW/4),DH*.68,.08);pv.add(win)}
      g.add(pv);o.lv.push([pv,s])})}
  const lab=(e.label||'Sortie').replace(/ ▸$/,'');const sg=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(9,2.4+lab.length*.42),1.05),new THREE.MeshBasicMaterial({map:signTex(lab,'#16181d','#fde68a')}));sg.position.set(0,kind==='gate'?10.2:DH+1.35,.45);g.add(sg);
  if(kind==='door'||kind==='glass'){const lt=new THREE.Mesh(geo('dlamp',()=>new THREE.BoxGeometry(1.4,.18,.4)),new THREE.MeshStandardMaterial({color:'#fff7e0',emissive:'#ffd58a',emissiveIntensity:1}));lt.position.set(0,DH+.8,.45);g.add(lt)}
  return o}
function doorsTick(dt){(T3.exits||[]).forEach(o=>{if(!o||!o.lv)return;const d=Math.hypot(ST.x-o.x,ST.y-o.z);const tg=d<9?1:0;o.open+=(tg-o.open)*Math.min(1,dt*5);o.lv.forEach(([pv,s])=>pv.rotation.y=s*o.open*1.35)})}

/* ---------- caméra à la souris ---------- */
const MLK={x:.5,y:.5,in:false};
function camFree(){return FINE_PTR&&T3&&on3D()&&fpMode()&&!fpLocked()&&ST&&!ST.dlg&&!ST.phone&&document.querySelector('#story.on')&&!document.querySelector('#modal.on')&&!document.querySelector('#cine.on')&&!document.querySelector('.phone.on')}
document.addEventListener('mousemove',e=>{if(!FINE_PTR||!T3)return;const sm=$('#smap');if(!sm)return;const r=sm.getBoundingClientRect();MLK.in=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;MLK.x=(e.clientX-r.left)/r.width;MLK.y=(e.clientY-r.top)/r.height;
  if(!MLK.in||!camFree())return;if(e.target&&e.target.closest&&e.target.closest('button,#dlg,.topbar,#objTrack,.toast,.lab3 i'))return;
  const mx=Math.max(-45,Math.min(45,e.movementX||0)),my=Math.max(-45,Math.min(45,e.movementY||0));YAW-=mx*.0045;T3.pitch=Math.max(-.7,Math.min(.55,(T3.pitch||0)-my*.0034))});
document.addEventListener('mouseleave',()=>{MLK.in=false});
function camEdgeTick(dt){if(!MLK.in||!camFree())return;if(MLK.x<.035)YAW+=dt*1.9;else if(MLK.x>.965)YAW-=dt*1.9}
function fpFineClick(e){const p=pick3D(e);if(p&&p.npc){clickNpc3(p.npc);return}if(ST.near){const n=findNpc(ST.near);if(n){talk(n.id);return}}const c=$('#smap canvas');if(c&&c.requestPointerLock){try{const r=c.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(_){}}}
document.addEventListener('pointerlockerror',()=>{if(!stS().plkWarn){stS().plkWarn=1;toast('Bouge simplement la souris pour tourner la caméra (bords de l’écran = rotation continue).',4200)}});

/* =================== NANTES =================== */
const NT={W:560,H:420};
const NT_BARS=[
 {k:'prohib',id:'bar4',n:'Le Prohibition',x:152,z:94,w:24,ry:0,c:'#7f1d1d',addr:'rue de la Bâclerie'},
 {k:'callaway',id:'bar3',n:'Le Callaway',x:249,z:60,w:26,ry:0,c:'#1e3a8a',addr:'rue de l’Emery'},
 {k:'tiki',id:'bar2',n:'Le Tiki Bar',x:225,z:244,w:22,ry:0,c:'#ca8a04',addr:'rue Kervégan'},
 {k:'cote',id:'bar1',n:'Côté Plage',x:163,z:292,w:26,ry:0,c:'#0ea5e9',addr:'quai Turenne'},
 {k:'koloc',n:'Les Koloc’s',x:26,z:296,w:22,ry:0,c:'#db2777',addr:'quai de la Fosse'},
 {k:'zygo',n:'Zygobar',x:392,z:258,w:20,ry:-Math.PI/2,c:'#6d28d9',addr:'rue des Olivettes'},
 {k:'ferr',n:'Le Ferrailleur',x:45,z:382,w:24,ry:Math.PI,c:'#9a3412',addr:'Hangar à Bananes'},
 {k:'alter',n:'L’Altercafé',x:95,z:382,w:24,ry:Math.PI,c:'#16a34a',addr:'Hangar à Bananes'},
 {k:'austr',n:'Australian Café',x:145,z:382,w:24,ry:Math.PI,c:'#a16207',addr:'Hangar à Bananes'},
 {k:'ware',n:'Warehouse',x:198,z:382,w:26,ry:Math.PI,c:'#111827',addr:'Hangar à Bananes'}];
const NT_TABLES={callaway:{x:258,z:68,n:5,a0:.35,para:'#1e3a8a'},prohib:{x:166,z:100,n:3,a0:1.57},tiki:{x:236,z:250,n:4,a0:.2,para:'#ca8a04'},cote:{x:174,z:297,n:4,a0:0,para:'#0ea5e9'},koloc:{x:38,z:302,n:4,a0:.3,para:'#db2777'},
 zygo:{x:386,z:264,n:4,a0:.8},ferr:{x:54,z:377,n:4,a0:0,para:'#9a3412'},alter:{x:104,z:377,n:4,a0:.4,para:'#16a34a'},austr:{x:154,z:377,n:4,a0:.2,para:'#a16207'},maison:{x:528,z:67,n:4,a0:.3,para:'#065f46'}};
const TRAM={len:46,zE:172,zW:180,st:[{n:'Commerce',x:80},{n:'Bouffay',x:236},{n:'Duchesse Anne – Château',x:420}]};
const NT_BLK=[[4,4,56,52,38,'#e9dcc4'],[66,4,54,52,40,'#dfcdb0'],[126,4,58,52,36,'#efe4d2'],[126,60,58,34,34,'#e6d6bd'],[126,106,58,54,32,'#d8c4a6'],[4,62,22,98,34,'#e9dcc4'],
 [200,4,80,56,38,'#ece3d0'],[286,4,68,56,36,'#e9dcc4'],[200,80,100,26,34,'#dfcdb0'],[306,80,48,80,36,'#e6d6bd'],[486,74,70,82,30,'#d8cbb5'],
 [4,204,44,92,36,'#e9dcc4'],[54,204,50,92,34,'#dfcdb0'],[110,204,90,40,36,'#efe4d2'],[206,204,94,40,38,'#e6d6bd'],[110,256,90,36,34,'#d8c4a6'],[206,256,94,36,34,'#e9dcc4'],
 [310,204,70,116,32,'#ece3d0'],[392,204,78,116,30,'#dfcdb0']];
function trioIds(){return [['GERVAIS','Eliot'],['MARTINEAU','Alexis'],['CHARRIER','Valentin'],['LE HUNSEC','Antoine'],['BOURSIER','Jules']].map(([a,b])=>{const c=stuBy(a,b);return c&&c.id}).filter(Boolean)}
function trioNPCs(){if(!ST)return[];if(ST.trioR==null)ST.trioR=hsh('trio'+Math.floor(Date.now()/(20*60000)))%10;const r=ST.trioR;
  const who=[['GERVAIS','Eliot'],['MARTINEAU','Alexis'],['CHARRIER','Valentin']];if((r>=4&&r<=6)||r===9)who.push(['LE HUNSEC','Antoine']);if(r>=7)who.push(['BOURSIER','Jules']);
  const seats=seatsAt(NT_TABLES.callaway);return who.map(([a,b],i)=>{const c=stuBy(a,b);if(!c)return null;const s=seats[i];return{id:c.id,n:SN(c)+' 🍺',x:s.x,y:s.z,coat:GRP_COL[c.stu.g],seed:c.n,sit:{...s,beer:1},trio:1}}).filter(Boolean)}
function lazyStuds(key,pts,excl=[]){if(!ST)return[];if(ST.studs[key])return ST.studs[key];const used=new Set(Object.values(ST.studs).flat().map(s=>s.id).concat(excl));const pool=shuffle(STUDENT_IDS.filter(id=>CARDS[id]&&CARDS[id].stu&&!used.has(id)));
  ST.studs[key]=pts.map(([x,y],i)=>{const id=pool[i];const c=CARDS[id];return c?{id,n:SN(c),x,y,coat:GRP_COL[c.stu.g],seed:c.n}:null}).filter(Boolean);return ST.studs[key]}
function eveNPCs(){if(!ST)return[];if(ST.eve&&ST.eveMap===ST.map)return ST.eve;const tk=todKey();const key=tk+Math.floor(Date.now()/(30*60000));const nG=tk==='day'?1:tk==='dusk'?3:5;
  const ex=new Set([...trioIds(),...(ST.studs.bouffay||[]).map(s=>s.id),ILI()&&ILI().id].filter(Boolean));const pool=STUDENT_IDS.filter(id=>CARDS[id]&&CARDS[id].stu&&!ex.has(id));
  let k=hsh('eve'+key);const rn=()=>(k=(Math.imul(k,1103515245)+12345)>>>0);const sp=Object.keys(NT_TABLES).filter(s=>s!=='callaway').sort((a,b)=>hsh(a+key)-hsh(b+key)).slice(0,nG);const used=new Set();const out=[];
  sp.forEach(nm=>{const t=NT_TABLES[nm],seats=seatsAt(t),m=2+rn()%(Math.min(t.n,4)-1);for(let i=0;i<m;i++){let id,g=0;do{id=pool[rn()%pool.length]}while(used.has(id)&&g++<30);used.add(id);const c=CARDS[id];const s=seats[i];out.push({id,n:SN(c)+(tk==='day'?' ☕':' 🍻'),x:s.x,y:s.z,coat:GRP_COL[c.stu.g],seed:c.n,sit:{...s,beer:1},eve:nm})}});
  ST.eve=out;ST.eveMap=ST.map;return out}
{const _sw=switchMap;switchMap=function(){if(ST){ST.trioR=null;ST.eve=null}return _sw.apply(this,arguments)}}

function svgNantes(){const{W,H}=NT;let s=`<defs><pattern id="cob" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><rect width="2.4" height="2.4" fill="#bfb19a"/><path d="M2.4 0H0V2.4" fill="none" stroke="#a3947c" stroke-width=".2"/></pattern><pattern id="pav" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#b3ada3"/><path d="M5 0H0V5" fill="none" stroke="#9d978d" stroke-width=".18"/></pattern></defs>`;
  s+=`<rect width="${W}" height="${H}" fill="url(#pav)"/>`;
  [[184,0,16,106],[126,94,58,12],[200,60,158,20],[200,106,106,54],[30,98,96,62],[110,244,190,12],[380,200,12,130],[200,204,6,88]].forEach(([x,y,w,h])=>s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cob)"/>`);
  s+=`<rect x="0" y="166" width="${W}" height="20" fill="#5a5d63"/><rect x="0" y="192" width="${W}" height="12" fill="#4b4e54"/><rect x="0" y="300" width="108" height="30" fill="#4b4e54"/><rect x="104" y="292" width="206" height="10" fill="#55585e"/><rect x="306" y="320" width="${W-306}" height="10" fill="#4b4e54"/>`;
  [172,180].forEach(z=>s+=`<path d="M0 ${z-.7}H${W}M0 ${z+.7}H${W}" stroke="#9aa1a8" stroke-width=".35"/>`);s+=`<path d="M0 198H${W}" stroke="#f8fafc" stroke-width=".4" stroke-dasharray="4 3"/>`;
  s+=`<rect x="104" y="302" width="202" height="26" fill="#7fa25c"/><rect x="354" y="4" width="132" height="156" fill="#86a868"/><rect x="372" y="22" width="98" height="118" fill="#d9cfbd"/>`;
  s+=`<rect x="0" y="330" width="${W}" height="42" fill="#3f7391"/><rect x="360" y="10" width="122" height="12" fill="#3f7391"/><rect x="360" y="140" width="122" height="12" fill="#3f7391"/><rect x="360" y="22" width="12" height="118" fill="#3f7391"/><rect x="470" y="22" width="12" height="118" fill="#3f7391"/>`;
  s+=`<rect x="360" y="76" width="12" height="12" fill="#8b6a4a"/><rect x="64" y="328" width="20" height="46" fill="#a8a29e"/><rect x="300" y="328" width="20" height="46" fill="#a8a29e"/><rect x="0" y="372" width="${W}" height="48" fill="#bdb6aa"/><rect x="0" y="372" width="${W}" height="10" fill="#cfc8bd"/>`;
  return s}
MAPS.bouffay.name='Nantes · centre-ville';MAPS.bouffay.W=NT.W;MAPS.bouffay.H=NT.H;MAPS.bouffay.svg=svgNantes;MAPS.bouffay.start={x:92,y:197};MAPS.bouffay.exits=[];
MAPS.bouffay.labels=()=>NT_BARS.map(b=>SAT(b.x-4,b.ry===-Math.PI/2?b.z:b.z+(b.ry?-8:-12),b.n,NT.W,NT.H,b.c)).join('')+SAT(186,24,'Rue de la Juiverie',NT.W,NT.H)+SAT(130,98,'Rue de la Bâclerie',NT.W,NT.H)+SAT(214,66,'Rue de l’Emery',NT.W,NT.H)
  +SAT(230,124,'Place du Bouffay',NT.W,NT.H)+SAT(46,120,'Place du Commerce',NT.W,NT.H)+SAT(400,4,'Château des ducs de Bretagne',NT.W,NT.H)+SAT(120,248,'Rue Kervégan · île Feydeau',NT.W,NT.H)+SAT(10,176,'Cours des 50-Otages · tram L1',NT.W,NT.H)
  +SAT(150,310,'Les « plages » vertes',NT.W,NT.H)+SAT(6,312,'Quai de la Fosse',NT.W,NT.H)+SAT(200,348,'La Loire',NT.W,NT.H)+SAT(20,410,'Île de Nantes · Hangar à Bananes',NT.W,NT.H)+SAT(492,216,'Le Lieu Unique',NT.W,NT.H)+SAT(494,14,'La Maison Café',NT.W,NT.H)+SAT(330,404,'Les Machines de l’Île',NT.W,NT.H);
MAPS.bouffay.npcs=()=>{const I=ILI();return[megNPC('bouffay'),
  {id:'bar4',n:'Barman du Prohibition',x:146,y:97,coat:'#16181d',seed:'barman prohibition',hs:6,tie:true,topT:'chemise'},
  {id:'bar2',n:'Barmaid du Tiki Bar',x:220,y:247,coat:'#ca8a04',seed:'barmaid tiki',hs:7,topT:'tshirt'},
  {id:'bar3',n:'Barman du Callaway',x:242,y:63,coat:'#1e3a8a',seed:'barman callaway',hs:10,topT:'polo'},
  {id:'bar1',n:'Barman du Côté Plage',x:156,y:295,coat:'#0ea5e9',seed:'barman cote plage',hs:1,topT:'tshirt'},
  {id:'guide',n:'Guide du château',x:356,y:92,coat:'#1e3a8a',seed:'guide chateau ducs',topT:'veste',fem:true,hs:12},
  {id:'crepier',n:'Crêpier',x:296,y:146,coat:'#7c2d12',seed:'crepier nantes',topT:'tshirt',hs:4},
  {id:'luguide',n:'Médiatrice du Lieu Unique',x:475,y:236,coat:'#334155',seed:'mediatrice lieu unique',topT:'chemise',fem:true,hs:7},
  {id:'erasmus',n:'Étudiant Erasmus perdu',x:232,y:150,coat:'#0f766e',seed:'erasmus student',topT:'hoodie',hs:3},
  {id:'rue',n:'Musicien de rue',x:192,y:44,coat:'#3f3f46',seed:'musicien de rue nantes',topT:'veste',hs:9},
  ...(I?[{id:'wattman',n:SN(I)+' 🚋',x:236,y:170,coat:'#16a34a',seed:I.n,sid:I.id,topT:'polo'}]:[]),
  ...trioNPCs(),...eveNPCs(),...lazyStuds('bouffay',[[192,30],[140,100],[250,132],[90,130],[60,196],[250,250],[150,250],[386,226],[140,312],[60,314],[440,196]],[...trioIds(),I&&I.id].filter(Boolean)),...giftNPC('bouffay')]};
DEST.bouffay=['Nantes (Bouffay, château, Hangar à Bananes)',{x:92,y:197}];MEG_POS.bouffay={x:84,y:198};
QS.forEach(q=>(q.steps||[]).forEach(st=>{if(st.t)st.t=st.t.replace('Callaway, dans la rue de la Juiverie','Callaway, rue de l’Emery').replace('Callaway, rue de la Juiverie','Callaway, rue de l’Emery')}));

function mansard(R,x,z,w,d,h){const m=new THREE.Mesh(geo(`mans${w}_${d}`,()=>{const g=new THREE.CylinderGeometry(.72,1,1,4,1);g.rotateY(Math.PI/4);return g}),mat('#4a515c',{roughness:.55}));m.scale.set(w*.7071,6,d*.7071);m.position.set(x+w/2,h+3,z+d/2);m.castShadow=true;R.add(m);occ(m)}
function shopFront(R,b){const g=new THREE.Group();g.position.set(b.x,0,b.z);g.rotation.y=b.ry;R.add(g);const w=b.w;
  const sf=new THREE.Mesh(new THREE.PlaneGeometry(w-2,5.4),new THREE.MeshStandardMaterial({color:'#221c18',emissive:'#ffb347',emissiveIntensity:.09,roughness:.12,metalness:.3}));sf.position.set(0,2.9,.08);g.add(sf);const nm=Math.max(3,Math.round((w-2)/3.2));for(let i=0;i<=nm;i++)g.add(boxM(.22,5.6,.25,'#2b2b2b',-(w-2)/2+i*(w-2)/nm,2.9,.14));g.add(boxM(w-1.6,.3,.3,'#2b2b2b',0,5.7,.14));g.add(boxM(w-1.6,.5,.4,b.c,0,.25,.2));{const dr=new THREE.Mesh(new THREE.PlaneGeometry(2.6,4.6),new THREE.MeshStandardMaterial({color:'#ffe2b0',emissive:'#ffcf7a',emissiveIntensity:.35}));dr.position.set((w-2)/2-2.4,2.4,.1);g.add(dr)}
  const aw=new THREE.Mesh(new THREE.BoxGeometry(w-1,.25,3.4),mat(b.c,{roughness:.6}));aw.position.set(0,6.4,1.6);aw.rotation.x=.28;aw.castShadow=true;g.add(aw);
  const sn=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w-3,16),2.4),new THREE.MeshStandardMaterial({map:signTex(b.n,b.c),emissive:'#ffffff',emissiveMap:signTex(b.n,b.c),emissiveIntensity:.45}));sn.position.set(0,8.6,.1);g.add(sn);
  [-1,1].forEach(s=>{const l=new THREE.Mesh(geo('wlamp',()=>new THREE.SphereGeometry(.28,8,6)),new THREE.MeshStandardMaterial({color:'#fff3c4',emissive:'#ffcf7a',emissiveIntensity:1.2}));l.position.set(s*(w/2-1.2),7.2,.5);g.add(l);T3.lampHeads.push(l)})}
function tramModel(){const g=new THREE.Group(),L=TRAM.len,W1=4.2,P={roughness:.32,metalness:.12};
  g.add(boxM(W1,4,L-10,'#f3f5f7',0,3.4,0,P));g.add(boxM(W1+.05,1.8,L-10.4,'#16202b',0,3.95,0,{roughness:.08,metalness:.55}));g.add(boxM(W1+.08,.42,L,'#7ac143',0,1.72,0,P));g.add(boxM(W1-.5,.55,L-6,'#d6dbe0',0,5.65,0,P));
  [1,-1].forEach(s=>{const zc=s*(L/2-2.5);g.add(boxM(W1,1.6,5,'#f3f5f7',0,2.2,zc,P));g.add(boxM(W1,2.4,5,'#a9cddd',0,4.2,zc,{transparent:true,opacity:.24,roughness:.05}));g.add(boxM(W1,.45,5,'#f3f5f7',0,5.62,zc,P));
    [-1,1].forEach(q=>{const hl=new THREE.Mesh(geo('thl',()=>new THREE.SphereGeometry(.22,8,6)),new THREE.MeshStandardMaterial({color:'#fffbe6',emissive:'#fff3c4',emissiveIntensity:1.3}));hl.position.set(q*1.45,2.1,s*(L/2+.02));g.add(hl)});
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.6),new THREE.MeshBasicMaterial({map:signTex(s>0?'1 · Ranzay':'1 · F. Mitterrand','#111827','#fbbf24')}));sg.position.set(0,5.15,s*(L/2+.03));if(s<0)sg.rotation.y=Math.PI;g.add(sg)});
  [-L/6,L/6].forEach(z=>g.add(boxM(W1+.12,3.6,.6,'#2b2f36',0,3.1,z)));for(const z of [-L/3,0,L/3])[-1,1].forEach(q=>g.add(boxM(.06,3,2.3,'#9aa3ad',q*(W1/2+.03),2.95,z,{roughness:.2,metalness:.6})));
  for(const z of [-L/2+4,-L/6,L/6,L/2-4])g.add(boxM(3.2,1,3,'#1f2328',0,.8,z));const pg=new THREE.Group();pg.add(boxM(.12,2.6,.12,'#3f3f46',0,1.3,0));pg.add(boxM(2.2,.1,.1,'#3f3f46',0,2.6,0));pg.position.set(0,5.9,4);pg.rotation.x=.45;g.add(pg);
  g.add(boxM(1.2,.22,1.1,'#1f2937',0,2.05,L/2-3.7));g.add(boxM(1.2,1.4,.18,'#1f2937',0,2.8,L/2-4.3));g.add(boxM(2.8,1,.7,'#334155',0,2.75,L/2-1.6));
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.noOcc=1}});return g}
function tramTick(dt){const T=T3.tram;if(!T||ST.map!=='bouffay')return;const W=NT.W;
  if(T.st==='stop'){T.t-=dt;if(T.t<=0){T.st='run'}}
  else{const ns=TRAM.st.filter(s=>(s.x-T.x)*T.dir>.2).sort((a,b)=>(a.x-b.x)*T.dir)[0];const tgt=ns?ns.x:(T.dir>0?W+40:-40),dist=Math.abs(tgt-T.x);
    T.v=Math.min(15,T.v+4*dt,ns?Math.sqrt(2*3.4*dist)+.4:15);const step=Math.min(dist,T.v*dt);T.x+=T.dir*step;
    if(ns&&dist-step<.3){T.x=ns.x;T.v=0;T.st='stop';T.t=7;T.at=ns}
    if(!ns&&(T.x>W+30||T.x<-30)){T.dir*=-1;T.x=T.dir>0?-26:W+26;T.v=9}}
  const zT=T.dir>0?TRAM.zE:TRAM.zW;T.g.position.set(T.x,0,zT);T.g.rotation.y=T.dir>0?Math.PI/2:-Math.PI/2;
  const s=T.solid;s[0]=T.x-TRAM.len/2;s[1]=zT-2.3;s[2]=TRAM.len;s[3]=4.6;
  if(ST.x>s[0]-.9&&ST.x<s[0]+s[2]+.9&&ST.y>s[1]-.9&&ST.y<s[1]+s[3]+.9){ST.y=ST.y<zT?s[1]-1.3:s[1]+s[3]+1.3;ST.tx=null}
  Object.values(T3.chars).forEach(c=>{if(!c.g||c.g.parent!==T3.root||c.seated)return;const p=c.g.position;if(p.x>s[0]-.9&&p.x<s[0]+s[2]+.9&&p.z>s[1]-.9&&p.z<s[1]+s[3]+.9)p.z=p.z<zT?s[1]-1.4:s[1]+s[3]+1.4});
  T.bell=(T.bell||0)-dt;if(T.st==='run'&&T.v>2&&T.bell<=0&&Math.abs(ST.y-zT)<9&&Math.abs(ST.x-T.x)<40){T.bell=6;try{sfx('ding',.5)}catch(e){}}}
function tramRide(st){const ov=document.createElement('div');ov.className='drive';ov.innerHTML=`<div class="road"></div><p>🚋 Ligne 1 · prochain arrêt : ${st.n}…</p>`;document.body.appendChild(ov);
  setTimeout(()=>{const T=T3&&T3.tram;if(T){T.x=st.x;T.v=0;T.st='stop';T.t=9;T.at=st}const zT=T?(T.dir>0?TRAM.zE:TRAM.zW):TRAM.zE;ST.x=st.x+(T&&T.dir>0?-6:6);ST.y=zT<176?165.5:188.5;ST.tx=null;if(T3)T3.snap=true;renderStory()},700);setTimeout(()=>ov.classList.add('out'),1400);setTimeout(()=>ov.remove(),1900)}
BUILD3D.bouffay=function(R){const{W,H}=NT;
  NT_BLK.forEach(([x,z,w,d,h,c],i)=>{bldg(R,x,z,w,d,h,c,'#56708a',['#57534e','#44403c','#6b5b4a'][i%3],{noHvac:true,st:'stone'});mansard(R,x,z,w,d,h)});
  bldg(R,30,62,90,36,30,'#efe8da','#56708a','#57534e',{noHvac:true,st:'stone'});for(let i=0;i<10;i++){const c=new THREE.Mesh(geo('col',()=>new THREE.CylinderGeometry(.9,1,22,14)),mat('#f2ecdf',{roughness:.8}));c.position.set(38+i*8.4,11,99);c.castShadow=true;R.add(c)}
  R.add(boxM(90,2.4,3,'#efe8da',75,23,99.2));const fn=new THREE.Mesh(new THREE.PlaneGeometry(30,3),new THREE.MeshStandardMaterial({map:signTex('LA BOURSE · FNAC','#1f2937'),emissive:'#fff',emissiveMap:signTex('LA BOURSE · FNAC','#1f2937'),emissiveIntensity:.35}));fn.position.set(75,26,98.1);R.add(fn);
  NT_BARS.forEach(b=>shopFront(R,b));Object.values(NT_TABLES).forEach(t=>barTable(R,t));
  /* maison café : une vraie maison */
  {const hx=496,hz=20,hw=44,hd=40;bldg(R,hx,hz,hw,hd,16,'#f3e6cf','#6b8aa6','#065f46',{noHvac:true,st:'housing'});const rf=new THREE.Mesh(geo('hroof2',()=>{const g=new THREE.CylinderGeometry(1,1,1,3,1);g.rotateZ(Math.PI/2);g.rotateX(-Math.PI/2);return g}),mat('#7c2d12',{roughness:.7}));rf.scale.set(hw+1,9,(hd/2+1)/.866);rf.position.set(hx+hw/2,16+4.5,hz+hd/2);rf.castShadow=true;R.add(rf);occ(rf);
    shopFront(R,{x:518,z:60,w:26,ry:0,c:'#065f46',n:'La Maison Café'})}
  /* tram : rails, caténaire, stations, rame */
  const rail=mat('#9ca3af',{metalness:.85,roughness:.3});[TRAM.zE,TRAM.zW].forEach(z=>[-.7,.7].forEach(o=>{const r=boxM(W+80,.12,.22,'#9ca3af',W/2,.07,z+o);r.material=rail;R.add(r)}));
  for(let x=10;x<W;x+=30){[166,186].forEach(z=>{R.add(boxM(.3,11,.3,'#475569',x,5.5,z))});R.add(boxM(.15,.15,20,'#475569',x,10.8,176))}[TRAM.zE,TRAM.zW].forEach(z=>R.add(boxM(W+80,.05,.05,'#1f2937',W/2,10.4,z)));
  TRAM.st.forEach(st=>[[165,0],[187,Math.PI]].forEach(([z,ry])=>{const g=new THREE.Group();g.add(boxM(12,.25,3.2,'#334155',0,4.6,0));g.add(boxM(12,3.8,.15,'#bfe3f5',0,2.3,-1.5,GLASS));[-5.8,5.8].forEach(x=>g.add(boxM(.2,4.6,.2,'#334155',x,2.3,-1.5)));
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(9,1.2),new THREE.MeshStandardMaterial({map:signTex(st.n+' · L1','#16a34a'),emissive:'#fff',emissiveMap:signTex(st.n+' · L1','#16a34a'),emissiveIntensity:.45}));sg.position.set(0,5.4,0);g.add(sg);bench(g,0,-.6);g.position.set(st.x,0,z);g.rotation.y=ry;R.add(g);
    R.add(boxM(30,.3,4,'#a8a29e',st.x,.15,z<176?166.5:185.5))}));
  {const g=tramModel();R.add(g);T3.tram={g,x:150,dir:1,v:0,st:'run',t:0,solid:[0,0,1,1]};T3.solids.push(T3.tram.solid)}
  /* château des ducs : douves en eau, cour pavée, remparts */
  const wM=new THREE.MeshStandardMaterial({color:'#3d6f8a',roughness:.06,metalness:.35});const water=(x,z,w,d)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),wM);m.rotation.x=-Math.PI/2;m.position.set(x+w/2,.08,z+d/2);m.userData.noSolid=1;R.add(m)};
  water(360,10,122,12);water(360,140,122,12);water(360,22,12,118);water(470,22,12,118);[[360,10,122,12],[360,140,122,12],[360,22,12,54],[360,88,12,52],[470,22,12,118]].forEach(s=>T3.solids.push(s));
  [[358,8,126,1.6],[358,152,126,1.6],[358,8,1.6,146],[482.4,8,1.6,146]].forEach(([x,z,w,d])=>R.add(boxM(w,1,d,'#b8ad97',x+w/2,.5,z+d/2)));
  const cour=new THREE.Mesh(new THREE.PlaneGeometry(98,118),new THREE.MeshStandardMaterial({color:'#d8ceba',roughness:.95,map:plasterTex()}));cour.rotation.x=-Math.PI/2;cour.position.set(421,.06,81);R.add(cour);
  const br=boxM(12,.6,12,'#6b4f36',366,.3,82,{roughness:.85});br.userData.noSolid=1;R.add(br);T3.plats.push([360,76,12,12,.6]);[-1,1].forEach(s=>R.add(boxM(12,1.2,.3,'#4a3626',366,1.2,82+s*5.8)));
  const stM=new THREE.MeshStandardMaterial({color:'#e8e0cf',roughness:.9,map:plasterTex()}),sl=new THREE.MeshStandardMaterial({color:'#3f4650',roughness:.6});
  const wall=(x,z,w,d,h)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),stM);b.position.set(x+w/2,h/2,z+d/2);b.castShadow=b.receiveShadow=true;R.add(b);T3.solids.push([x,z,w,d]);occ(b);
    const n=Math.floor(Math.max(w,d)/2.4);for(let i=0;i<n;i++){const c=new THREE.Mesh(geo('crn',()=>new THREE.BoxGeometry(1.2,1.1,1.2)),stM);if(w>d)c.position.set(x+1.2+i*2.4,h+.55,z+d/2);else c.position.set(x+w/2,h+.55,z+1.2+i*2.4);R.add(c)}};
  wall(372,22,98,3,17);wall(372,137,98,3,17);wall(372,22,3,54,17);wall(372,88,3,52,17);wall(467,22,3,118,17);
  [[374,24,6,20],[468,24,6,20],[374,138,6,20],[468,138,6,20],[373,72,4.5,22],[373,92,4.5,22],[421,23,5,19],[421,139,5,19]].forEach(([x,z,r,h])=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.08,h,24),stM);t.position.set(x,h/2,z);t.castShadow=true;R.add(t);T3.solids.push([x-r,z-r,2*r,2*r]);occ(t);
    const ro=new THREE.Mesh(new THREE.ConeGeometry(r*1.12,r*1.5,24),sl);ro.position.set(x,h+r*.75,z);ro.castShadow=true;R.add(ro)});
  bldg(R,400,34,56,22,28,'#ece3d0','#56708a','#57534e',{noHvac:true,st:'stone'});mansard(R,400,34,56,22,28);
  for(let x=356;x<486;x+=13){tree(R,x,4,.75)}
  /* Lieu Unique + tour LU */
  bldg(R,480,204,76,96,22,'#b5623f','#56708a','#7c2d12',{noHvac:true,st:'brick'});
  {const lu=new THREE.Group();const lb=new THREE.Mesh(new THREE.CylinderGeometry(4,4.4,58,8),new THREE.MeshStandardMaterial({color:'#d8cdb8',roughness:.8,map:plasterTex()}));lb.position.y=29;lu.add(lb);
    const cu=new THREE.Mesh(new THREE.SphereGeometry(4.3,16,10,0,6.283,0,1.6),new THREE.MeshStandardMaterial({color:'#7a8a6a',metalness:.5,roughness:.4}));cu.position.y=58;lu.add(cu);
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,2),new THREE.MeshStandardMaterial({map:signTex('LU','#1e3a8a'),emissive:'#fff',emissiveMap:signTex('LU','#1e3a8a'),emissiveIntensity:.5}));sg.position.set(0,46,4.6);lu.add(sg);lu.position.set(490,0,212);lu.traverse(q=>{if(q.isMesh)q.castShadow=true});R.add(lu)}
  /* la Loire, quais et ponts */
  const lo=new THREE.Mesh(new THREE.PlaneGeometry(W+200,42),wM);lo.rotation.x=-Math.PI/2;lo.position.set(W/2,.05,351);lo.userData.noSolid=1;R.add(lo);
  [[-100,330,164,42],[84,330,216,42],[320,330,W+100-320,42]].forEach(s=>T3.solids.push(s));
  [328.6,371.4].forEach(z=>R.add(boxM(W+200,1.2,1.2,'#a39b8b',W/2,.6,z)));
  [[64,20],[300,20]].forEach(([x,w])=>{const d=boxM(w,.8,46,'#a8a29e',x+w/2,.4,351);d.userData.noSolid=1;R.add(d);T3.plats.push([x,328,w,46,.8]);[-1,1].forEach(s=>R.add(boxM(.4,1.3,46,'#57534e',x+w/2+s*(w/2-.2),1.45,351)));
    for(let k=0;k<3;k++)R.add(boxM(w,1.4,1.6,'#8b8478',x+w/2,-.5,334+k*14))});
  /* plages vertes, arbres, lampadaires */
  for(let x=110;x<306;x+=14){tree(R,x,306+(x%3)*6,.9);if(x%28===12)bench(R,x+5,318)}
  for(let x=8;x<W;x+=24){lamp(R,x,163);lamp(R,x+12,189)}for(let x=6;x<104;x+=20)lamp(R,x,326);for(let x=110;x<306;x+=20)lamp(R,x,300);
  [[60,130],[100,140],[42,150],[220,150],[280,118],[460,190]].forEach(([x,z])=>tree(R,x,z,.85));
  ['#f8fafc','#1d4ed8','#dc2626','#16181d','#94a3b8','#facc15','#16a34a'].forEach((c,i)=>car(R,22+i*76,199.5,c,0));
  /* kiosque à crêpes (place du Bouffay) */
  {const k=new THREE.Group();k.add(boxM(6,3,4,'#7c2d12',0,1.5,0));k.add(boxM(7,.3,5,'#fef3c7',0,3.2,0));const ks=new THREE.Mesh(new THREE.PlaneGeometry(5,1),new THREE.MeshStandardMaterial({map:signTex('CRÊPES · GALETTES','#7c2d12'),emissive:'#fff',emissiveMap:signTex('CRÊPES · GALETTES','#7c2d12'),emissiveIntensity:.4}));ks.position.set(0,2.4,2.02);k.add(ks);k.position.set(296,0,140);R.add(k);T3.solids.push([293,138,6,4])}
  /* île de Nantes : Hangar à Bananes, anneaux de Buren, grue Titan, Nefs */
  bldg(R,20,382,212,24,14,'#c9c2b6','#56708a','#9a3412',{noHvac:true,st:'cladding'});
  for(let x=24;x<230;x+=19){const r=new THREE.Mesh(geo('buren',()=>new THREE.TorusGeometry(3.2,.3,10,36)),new THREE.MeshStandardMaterial({color:'#e5e7eb',emissive:['#ef4444','#22c55e','#3b82f6'][Math.round(x/19)%3],emissiveIntensity:.8,roughness:.4}));r.position.set(x,3.6,374.5);r.castShadow=true;R.add(r);T3.lampHeads.push(r)}
  {const cr=new THREE.Group();for(let k=0;k<14;k++)cr.add(boxM(2.2,3,2.2,'#facc15',0,1.5+k*3,0));cr.add(boxM(44,1.6,1.6,'#facc15',10,43,0));cr.add(boxM(6,3,3,'#475569',-10,41,0));cr.add(boxM(.12,16,.12,'#1f2937',28,34,0));cr.position.set(268,0,396);cr.rotation.y=-.35;cr.traverse(o=>{if(o.isMesh)o.castShadow=true});R.add(cr);T3.solids.push([266,394,4,4])}
  bldg(R,320,384,110,32,26,'#9aa3ad','#56708a','#475569',{noHvac:true,st:'metal'});
};
{const _ns55=npcScript;const TRIO_L={GERVAIS:["Eh ! Viens, assieds-toi, on t’a gardé une chaise. La tournée suivante est pour Valentin… il ne le sait pas encore.","Ici c’est notre QG. Même table, mêmes bières, même débat sur qui a le meilleur deck."],
   MARTINEAU:["Santé ! Tu tombes bien, on refaisait le classement de la MRC League.","Franchement t’as bien progressé aux cartes. On en parle à chaque fois qu’on est ici."],
   CHARRIER:["Ah, te voilà ! Prends une chaise, la terrasse du Callaway c’est la meilleure de Nantes.","Moi ? Payer la tournée ? Qui a dit ça ? … Bon, d’accord, une petite."],
   'LE HUNSEC':["Je passais par là et ils m’ont pas laissé repartir. Comme d’hab.","Une partie de cartes sur la table ? Je suis chaud."],BOURSIER:["J’avais dit « juste un verre »… ça fait une heure.","Toujours un plaisir de te croiser ! Tu restes un peu ?"]};
  const FR={bar1:["Salut l’ami ! Une Cotep’ bien fraîche sur la terrasse, ça te dit ? Ici, on est tous des plagistes.","Les étudiants de l’IUT sont toujours les bienvenus au Côté Plage !"],bar2:["Aloha ! Bienvenue au Tiki Bar. Rhum, ananas et bonne humeur, c’est la maison qui régale… enfin presque.","Installe-toi, il y a de la place en terrasse rue Kervégan."],
   bar3:["Bonsoir et bienvenue au Callaway ! Tes potes sont déjà en terrasse, comme toujours.","Si tu cherches la bande de l’IUT : table du fond, en terrasse."],bar4:["Psst… mot de passe ? Je rigole, entre ! Bienvenue au Prohibition.","Ambiance années folles ce soir. Tu vas adorer."],
   bkhost:["Bienvenue à l’étage ! L’espace jeux est juste là, et les meilleures places sont près des baies vitrées.","Installe-toi où tu veux, je passe débarrasser dans un instant. Bon appétit !"],
   bkdrive:["Bonjour ! Le drive est à droite, mais pour toi c’est par la porte, c’est plus convivial."]};
  npcScript=function(id){
    if(id==='wattman'&&ST&&ST.map==='bouffay'){const q=questHook(id);const rideC={t:'🚋 Monter dans le tram',go:()=>({lines:['Où est-ce qu’on va ?'],choices:TRAM.st.map(s=>({t:'🚋 '+s.n,go:()=>({lines:[`Direction ${s.n} ! Tiens-toi bien à la barre.`],end:()=>tramRide(s)})}))})};if(q){return q.choices?{...q,choices:[...q.choices,rideC]}:q}const I=ILI();const nm=I?I.stu.pre:'Iliasse';
      return{lines:[`Hé ! C’est ${nm}, aux commandes de la ligne 1 aujourd’hui 🚋 Petit job à côté des cours, et franchement j’adore.`,'Tu montes ? Je t’emmène où tu veux sur la ligne, c’est cadeau pour les GMP.'],
        choices:[...TRAM.st.map(s=>({t:'🚋 '+s.n,go:()=>({lines:[`Direction ${s.n} ! Tiens-toi bien à la barre, je freine en douceur… normalement.`],end:()=>tramRide(s)})})),{t:'Juste dire bonjour',go:()=>({lines:['Toujours un plaisir ! Fais attention en traversant les rails, hein.']})}]}}
    const c=CARDS[id];if(c&&c.stu&&ST&&ST.map==='bouffay'){const T=TRIO_L[c.stu.nom];if(T&&trioIds().includes(id)){const n=(S.talk&&S.talk[id])||0;S.talk=S.talk||{};S.talk[id]=n+1;return{lines:[T[n%T.length],'*trinque avec toi* Santé ! 🍻']}}
      const e=(ST.eve||[]).find(x=>x.id===id);if(e){return{lines:[pickL(['Oh, salut ! On s’est posés ici pour la soirée, tu te joins à nous ?','Hey ! On fête la fin des partiels… enfin, d’une partie des partiels.','Viens, on refait le monde et la promo GMP autour d’un verre !'],id),`Il fait bon à ${NT_BARS.find(b=>b.k===e.eve)?NT_BARS.find(b=>b.k===e.eve).n:'cette terrasse'}, non ?`]}}}
    const r=_ns55(id);if(r&&r.lines&&r.lines.length===1&&r.lines[0]==='…'&&FR[id])return{lines:FR[id]};
    if(r&&FR[id]&&!r.choices&&!r.duel&&!r.end&&Math.random()<.5)return{...r,lines:[...r.lines,FR[id][hsh(id+Date.now())%FR[id].length]]};return r}}
function pickL(a,k){return a[hsh(k+'|'+Math.floor(Date.now()/600000))%a.length]}
/* ---------- dialogues plus chaleureux ---------- */
{const _sl=studentLines;studentLines=function(c){const L=_sl(c);const n=(S.talk&&S.talk[c.id])||1,h=hsh(c.id+'|f|'+n),tk=todKey();
  const nice=[`Content·e de te croiser, ça fait plaisir !`,`Si t’as besoin d’un coup de main en CAO, demande-moi, je t’explique volontiers.`,`On parle de tes duels dans toute la promo, bravo !`,`Tu veux une chips ? J’en ai acheté beaucoup trop au Super U.`,`Allez, courage pour la suite, on est tous ensemble dans cette aventure !`,
    `Si tu passes à Nantes ce soir, viens nous voir en terrasse, on te garde une place.`,`Merci encore pour l’autre jour en TP, tu m’as sauvé·e.`,`On se fait une pause café tout à l’heure ? C’est moi qui offre.`,`Ton deck a l’air solide, tu me montres tes cartes un de ces jours ?`,`T’es toujours de bonne humeur, ça fait du bien à tout le monde.`,`Si tu veux réviser à plusieurs, on se retrouve à la médiathèque, il y a de la place.`];
  const bye=['Allez, à plus ! 👋','Bonne journée à toi !','Prends soin de toi, à tout à l’heure !','À la prochaine, champion·ne !','Bon courage, on se voit en cours !'];
  if(h%3!==0)L.splice(1,0,nice[(h>>>3)%nice.length]);if(tk!=='day'&&h%2)L[0]=(tk==='night'?'Bonsoir ! ':'Re ! ')+L[0];L.push(tk==='night'?['Bonne soirée !','Rentre bien !'][h%2]:bye[(h>>>7)%bye.length]);return L}}

/* =================== BURGER KING : extérieur, rez-de-chaussée, étage =================== */
function svgBKext(){const W=160,H=112;let s=`<rect width="${W}" height="${H}" fill="#8fae6e"/><rect x="0" y="92" width="${W}" height="20" fill="#4b4e54"/><path d="M0 102H${W}" stroke="#f8fafc" stroke-width=".4" stroke-dasharray="4 3"/>`;
  s+=`<rect x="6" y="60" width="148" height="32" fill="#55585e"/>`;for(let x=10;x<150;x+=8)s+=`<path d="M${x} 62V72M${x} 80V90" stroke="#e5e7eb" stroke-width=".3"/>`;
  s+=`<rect x="20" y="58" width="12" height="34" fill="#55585e"/><rect x="108" y="8" width="16" height="54" fill="#55585e"/><path d="M116 12V58" stroke="#facc15" stroke-width=".4" stroke-dasharray="3 3"/><rect x="26" y="20" width="22" height="38" fill="#a3765a"/><rect x="48" y="56" width="60" height="4" fill="#cfc8bd"/>`;
  s+=`<circle cx="146" cy="100" r="12" fill="#4b4e54"/><circle cx="146" cy="100" r="6" fill="#7fa25c"/>`;return s}
MAPS.bkext={name:'Burger King · Carquefou (la Belle Étoile)',W:160,H:112,svg:svgBKext,labels:()=>SAT(60,14,'Burger King',160,112,'#c2410c')+SAT(110,6,'Drive',160,112)+SAT(26,18,'Terrasse',160,112)+SAT(60,64,'Parking',160,112)+SAT(110,96,'Rond-point de la Belle Étoile',160,112),
  npcs:()=>[megNPC('bkext'),...lazyStuds('bkext',[[40,74],[98,76],[36,46]]),...giftNPC('bkext')],decor:[],exits:[{x:78,y:58,r:3,to:'bk',spawn:{x:50,y:66},label:'Burger King',zone:[50,18,56,38]}],start:{x:78,y:66}};
DEST.bkext=['le Burger King de Carquefou',{x:30,y:78}];MEG_POS.bkext={x:24,y:74};delete DEST.bk;
BUILD3D.bkext=function(R){const W=160;
  bldg(R,50,18,56,38,21,'#3a3d42','#3d5a73','#d9480f',{noHvac:true,st:'curtain'});
  {const sl=new THREE.MeshStandardMaterial({color:'#9a6b45',roughness:.7});for(let x=51;x<106;x+=1.1){const b=new THREE.Mesh(geo('slat',()=>new THREE.BoxGeometry(.5,6,.4)),sl);b.position.set(x,17,56.3);R.add(b)}}
  R.add(boxM(56.6,1.4,.5,'#d9480f',78,10.6,56.4));R.add(boxM(56.6,.6,.5,'#f59e0b',78,9.6,56.4));
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(26,3.4),new THREE.MeshStandardMaterial({map:signTex('BURGER KING','#d9480f','#fff7ed'),emissive:'#fff',emissiveMap:signTex('BURGER KING','#d9480f','#fff7ed'),emissiveIntensity:.55}));sg.position.set(70,17.2,56.6);R.add(sg);
  for(let i=0;i<5;i++)R.add(boxM(8,7,.2,'#9fc3d6',58+i*10.5,4.2,56.25,{transparent:true,opacity:.55,roughness:.05}));
  const sg2=sg.clone();sg2.position.set(106.6,17.2,30);sg2.rotation.y=Math.PI/2;R.add(sg2);
  /* drive */
  R.add(boxM(.4,3,4,'#16181d',106.3,4,36));const win=new THREE.Mesh(new THREE.PlaneGeometry(3,2.4),new THREE.MeshStandardMaterial({color:'#ffe2b0',emissive:'#ffcf7a',emissiveIntensity:.5}));win.position.set(106.5,4,36);win.rotation.y=Math.PI/2;R.add(win);
  {const b=new THREE.Group();b.add(boxM(.6,4,.6,'#27272a',0,2,0));const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,4.6),new THREE.MeshStandardMaterial({map:signTex('COMMANDEZ ICI','#1f2937','#fde68a'),emissive:'#fff',emissiveMap:signTex('COMMANDEZ ICI','#1f2937','#fde68a'),emissiveIntensity:.5}));p.position.set(-.35,5.2,0);p.rotation.y=-Math.PI/2;b.add(p);b.position.set(121,0,24);R.add(b);T3.solids.push([120.4,23.4,1.2,1.2])}
  [[108,8,.5,54],[124,8,.5,54]].forEach(([x,z,w,d])=>R.add(boxM(w,.4,d,'#d1d5db',x,.2,z+d/2)));
  car(R,116,46,'#dc2626',Math.PI);
  /* terrasse */
  plat(R,26,20,22,36,.5,'#a3765a');[[0,20],[0,56],[26,20]].forEach(()=>{});[[26,20,22,.3],[26,55.7,22,.3],[26,20,.3,36]].forEach(([x,z,w,d])=>R.add(boxM(w,1.1,d,'#3f3f46',x+w/2,1.05,z+d/2)));
  [[33,28],[42,28],[33,40],[42,40],[37,50]].forEach(([x,z],i)=>{rbox(R,x-1,z-1,2,2,1.2,'#1f2937',.5);[-1.6,1.6].forEach(o=>rbox(R,x+o-.4,z-.4,.8,.8,.7,'#d9480f',.5));const p=new THREE.Mesh(geo('para',()=>new THREE.ConeGeometry(3.2,1.2,10,1,true)),new THREE.MeshStandardMaterial({color:i%2?'#d9480f':'#f59e0b',side:THREE.DoubleSide}));p.position.set(x,7,z);R.add(p);R.add(boxM(.1,5,.1,'#e5e7eb',x,4.4,z))});
  /* totem */
  {const t=new THREE.Group();t.add(boxM(1.2,26,1.2,'#27272a',0,13,0));const pn=new THREE.Mesh(new THREE.BoxGeometry(7,7,.8),new THREE.MeshStandardMaterial({color:'#d9480f',emissive:'#7c2d12',emissiveIntensity:.3}));pn.position.y=27;t.add(pn);[1,-1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(6.4,2.2),new THREE.MeshStandardMaterial({map:signTex('BURGER KING','#d9480f','#fff7ed'),emissive:'#fff',emissiveMap:signTex('BURGER KING','#d9480f','#fff7ed'),emissiveIntensity:.6}));p.position.set(0,27,s*.42);if(s<0)p.rotation.y=Math.PI;t.add(p)});t.position.set(40,0,95);R.add(t);T3.solids.push([39.4,94.4,1.2,1.2])}
  /* parking, voitures, rond-point, haies */
  ['#f8fafc','#16181d','#2563eb','#9ca3af','#dc2626','#16a34a','#f59e0b','#64748b'].forEach((c,i)=>{if(i!==2)car(R,40+i*13,67,c,Math.PI/2)});['#94a3b8','#f8fafc','#7c3aed'].forEach((c,i)=>car(R,60+i*26,86,c,-Math.PI/2));
  const rp=new THREE.Mesh(new THREE.CylinderGeometry(6,6,.6,28),mat('#6b8f4e'));rp.position.set(146,.3,100);R.add(rp);T3.solids.push([141,95,10,10]);
  for(let x=6;x<W;x+=14)if(x<20||x>34)R.add(boxM(9,1.6,1.8,'#3f6b35',x+4.5,.8,57.5));[[10,30],[14,48],[134,30],[146,52],[150,14],[8,10]].forEach(([x,z])=>tree(R,x,z,1));for(let x=12;x<W;x+=28)lamp(R,x,90);
};
MAPS.bk.npcs=()=>[{id:'bkcrew',n:'Équipier du comptoir',x:40,y:17,coat:'#dc2626',seed:'equipier bk',hs:1,extra:PCAP.replace(/#1e3a8a/g,'#dc2626').replace(/#facc15/g,'#f59e0b')},{id:'bkcrew2',n:'Équipière en cuisine',x:62,y:17,coat:'#dc2626',seed:'equipiere bk',hs:5},...(ST?ST.studs.bk:[])];
MAPS.bk.exits=[{x:50,y:72,r:3.2,to:'bkext',spawn:{x:78,y:63},label:'Sortie · parking'},{x:91,y:31,r:2.6,to:'bk2',spawn:{x:16,y:12},label:'Étage ↑',door:'none'}];
MAPS.bk.labels=()=>SAT(30,1.2,'Comptoir')+SAT(4,22,'Bornes')+SAT(60,24,'Salle')+SAT(84,36,'Escalier → étage');
BUILD3D.bk=function(R){
  solid(R,10,4,70,10,1.6,'#7c2d12');rbox(R,10,4,70,.6,.4,'#dc2626',1.6);for(let i=0;i<4;i++)rbox(R,14+i*17,0,14,.4,2.4,'#16181d',2.6);for(let i=0;i<4;i++)rbox(R,15+i*17,.45,12,.1,1.6,'#facc15',3);
  [[4,26],[4,32],[4,38]].forEach(([x,z])=>{rbox(R,x,z,5,1,3.2,'#16181d');rbox(R,x+.6,z+1,3.8,.1,2.2,'#ef4444',.8)});
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=26+c*16,z=28+r*13;rbox(R,x,z,9,5,1.1,'#dc2626');rbox(R,x,z-2.4,9,1.6,.8,'#f59e0b');rbox(R,x,z+5.8,9,1.6,.8,'#f59e0b')}
  for(let i=0;i<5;i++)R.add(boxM(14,6,.2,'#bfe3f5',8+i*16+7,4.5,74.8,{transparent:true,opacity:.5}));
  for(let i=0;i<9;i++){plat(R,84,40-i*1.3,14,1.3,.5+i*.62,'#9ca3af')}rbox(R,83.6,26,.3,15,6,'#64748b',0);
};
MAPS.bk2={name:'Burger King · étage',W:100,H:60,svg:()=>{let s='<rect width="100" height="60" fill="url(#tiles2)"/>';s+='<rect x="58" y="4" width="38" height="24" fill="#fde68a"/>';return s},
  labels:()=>SAT(60,4,'Espace jeux',100,60)+SAT(30,30,'Salle de l’étage',100,60)+SAT(4,4,'Escalier ↓',100,60),
  npcs:()=>{const L=[{id:'bkhost',n:'Hôtesse de salle',x:44,y:18,coat:'#dc2626',seed:'hotesse bk etage',hs:7,fem:true,topT:'polo'}];const st=lazyStuds('bk2',[[0,0],[0,0],[0,0]]);const seats=seatsAt({x:30,z:42,n:4,a0:.4});st.forEach((s,i)=>L.push({...s,x:seats[i].x,y:seats[i].z,sit:{...seats[i]}}));return L},
  decor:[],exits:[{x:10,y:8,r:2.8,to:'bk',spawn:{x:86,y:46},label:'Escalier ↓ rez-de-chaussée',door:'none'}],start:{x:16,y:14}};
BUILD3D.bk2=function(R){barTable(R,{x:30,z:42,n:4,a0:.4},'#d9480f');[[54,42],[78,46],[30,22]].forEach(([x,z])=>barTable(R,{x,z,n:4,a0:0},'#f59e0b'));
  for(let i=0;i<6;i++)R.add(boxM(13,6.4,.2,'#bfe3f5',8+i*15+6.5,5,59.8,{transparent:true,opacity:.5}));
  [[58,4,38,.4],[58,27.6,38,.4],[58,4,.4,24]].forEach(([x,z,w,d])=>solid(R,x,z,w,d,2,'#2563eb',{transparent:true,opacity:.7}));
  const bc=['#ef4444','#facc15','#22c55e','#3b82f6','#f97316'];const im=new THREE.InstancedMesh(geo('ball',()=>new THREE.SphereGeometry(.35,8,6)),new THREE.MeshStandardMaterial({roughness:.4}),160);const d=new THREE.Object3D();for(let i=0;i<160;i++){d.position.set(62+Math.random()*14,.35+Math.random()*.6,8+Math.random()*16);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,new THREE.Color(bc[i%5]))}R.add(im);
  rbox(R,80,8,12,10,6,'#a855f7',0);const sl=boxM(4,.4,14,'#facc15',86,3,23);sl.rotation.x=.42;R.add(sl);rbox(R,84,6,.4,.4,9,'#ef4444');T3.solids.push([80,8,12,10]);
  rbox(R,2,2,14,12,.3,'#9ca3af',0);for(let i=0;i<6;i++)rbox(R,4+i*1.6,3,1.4,10,.3,'#6b7280',-.2-i*.1);
};
/* =================== échelle des bâtiments hors IUT =================== */
Object.entries({'Théâtre de la Fleuriaye':30,'Frac des Pays de la Loire':26,'École de musique':22,'Château des Renaudières':26,'Manoir des Renaudières':20,'Médiathèque':18,'Pôle d’entreprises':38,'Bureaux Fleuriaye':36,'Super U':18,'CarqueFood · halle à manger':15,'Pharmacie de la Fleuriaye':13,'Résidence étudiante':44,'Résidence Altaïr':46,'Résidence Aldebaran':50}).forEach(([k,h])=>{if(BSTYLE[k])BSTYLE[k][4]=h});
BUILD3D.bourg=function(R){
  bldg(R,0,0,30,12,30,'#e1d5bf','#5f7f99','#1e3a8a',{noHvac:true,st:'stone'});mansard(R,0,0,30,12,30);bldg(R,36,0,22,12,26,'#f1e4c8','#56708a','#dc2626',{noHvac:true,st:'housing'});mansard(R,36,0,22,12,26);
  bldg(R,64,0,20,12,26,'#d9cfbf','#56708a','#2563eb',{noHvac:true,st:'housing'});mansard(R,64,0,20,12,26);bldg(R,88,30,12,16,18,'#dfe6d9','#56708a','#16a34a',{noHvac:true,st:'shop'});
  bldg(R,88,0,12,22,28,'#e9e1d2','#56708a','#57534e',{noHvac:true,st:'housing'});mansard(R,88,0,12,22,28);
  [[{x:15,z:12,w:24,ry:0,c:'#1e3a8a',n:'MAIRIE'}],[{x:47,z:12,w:20,ry:0,c:'#dc2626',n:'Boulangerie'}],[{x:74,z:12,w:18,ry:0,c:'#2563eb',n:'Maison de la Presse'}],[{x:88,z:38,w:14,ry:-Math.PI/2,c:'#16a34a',n:'Pharmacie'}]].forEach(([b])=>shopFront(R,b));
  {const ch=new THREE.Group();ch.add(boxM(10,30,10,'#d8cfbf',0,15,0));const sp=new THREE.Mesh(new THREE.ConeGeometry(6.4,22,4),mat('#4a515c'));sp.rotation.y=Math.PI/4;sp.position.y=41;ch.add(sp);ch.add(boxM(16,20,30,'#d8cfbf',0,10,-20));ch.position.set(50,0,-18);R.add(ch)}
  const f=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.8,32),mat('#a8a29e'));f.position.set(50,.4,38);f.receiveShadow=true;R.add(f);T3.plats.push([42,30,16,16,.8]);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(8,8,.2,32),mat('#38bdf8',{transparent:true,opacity:.85}));w.position.set(50,.85,38);R.add(w);R.add(boxM(1.2,3,1.2,'#e2e8f0',50,2,38));
  [[20,26],[80,24],[20,56],[84,56]].forEach(([x,z])=>tree(R,x,z,1));rbox(R,24,46,8,2,.9,'#78350f');car(R,40,68,'#ef4444',0);car(R,70,69,'#f8fafc',Math.PI)};
{const g0=BUILD3D.guinguette;BUILD3D.guinguette=function(R,W,H){g0(R,W,H);bldg(R,39.7,7.7,26.6,14.6,11,'#c08457','#6b8aa6','#7c2d12',{noHvac:true,st:'wood'});}}

function v55Tick(dt){doorsTick(dt);tramTick(dt);camEdgeTick(dt);
  if(!T3._seatDone){T3._seatDone=1;Object.values(T3.chars).forEach(c=>{if(c.n&&c.n.sit)sitChar(c,c.n.sit)});
    const w=T3.chars.wattman;if(w&&T3.tram&&w.legs&&w.g.parent===T3.root){T3.root.remove(w.g);T3.tram.g.add(w.g);sitChar(w,{x:0,z:TRAM.len/2-3.7,ry:0,h:2.2,local:1,floor:0,drive:1})}}}
{const _b3=build3D;build3D=function(){if(T3){T3.tram=null}const r=_b3.apply(this,arguments);if(T3)T3._seatDone=0;return r}}

{const q=QS.find(x=>x.id==='freinage');if(q){q.intro=["Toi aussi tu fais de la méca ! À la Semitan, le nouveau stagiaire ne comprend rien au freinage du tram. Tu m’aides à lui expliquer ?"];q.where='Nantes · tram ligne 1';(q.steps||[]).forEach(s=>{if(s.t)s.t=s.t.replace('Réponds à la conductrice','Réponds à Iliasse, le conducteur du tram')})}}

