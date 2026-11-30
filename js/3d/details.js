/* ===================================================================
   v56 : noms des PNJ, murs intérieurs refaits, vraies salles GMP,
         couleurs moins blanches, cartes centrées dans le téléphone
   =================================================================== */
/* ---------- noms donnés par le joueur ---------- */
const RENAME={deleg:'Eliott Bureau',tech:'Grégoire Beau',cafet:'Dame du Crous',crous1:'Dame du Crous',crous2:'Dame du Crous',crous3:'Dame du Crous',stag:'Stagiaire Crous',
  novatics:'Charius Malline',book:'Marceau',refmrc:'Jacky Fouchix',suaps:'Tanguy',bkcrew:'Alternant BK',bkcrew2:'Alternant BK',bkhost:'Alternant BK',papi:'Papi Amau'};
Object.values(MAPS).forEach(M=>{if(typeof M.npcs!=='function')return;const f=M.npcs;M.npcs=()=>f().map(n=>n&&RENAME[n.id]&&!n._rn?Object.assign(n,{n:RENAME[n.id],_rn:1}):n)});
{const _ns56=npcScript;npcScript=function(id){const r=_ns56(id);if(!r||!r.lines||r.choices||r.duel||r.end)return r;
  const k=(S.talk&&S.talk['x'+id])||0;const add=(L)=>{S.talk=S.talk||{};S.talk['x'+id]=k+1;return{...r,lines:[...r.lines,L[k%L.length]]}};
  if(id==='deleg'&&stS().intro&&k%2===0)return add(['Au fait, je suis en 3e année. Et oui, je suis en coloc avec Amaury Cantayre… celui de la Mégane. Ça explique beaucoup de choses.','Si t’as une question sur la promo, je suis là. C’est un peu mon job de délégué, et franchement j’aime bien.']);
  if(id==='tech'&&k%2===0)return add(['Tu as vu le vilebrequin de Timothée Poncel ? Usiné au centième près. Je l’ai gardé sur l’établi, il est trop beau pour partir à la ferraille.','Le vilebrequin de Timothée ? On en parle encore à l’atelier. Les manetons sont nickel, il a bien bossé.']);
  return r}}

/* ---------- cartes centrées dans le téléphone ---------- */
{const st=document.createElement('style');st.textContent=`.ph-appbody .flip{max-width:none!important;font-size:min(13.5px,calc((100vh - 330px)/22.5))!important;margin:0 auto}
.ph-appbody .stage{min-height:calc(min(13.5px,calc((100vh - 330px)/22.5))*22.5)!important;width:100%;display:grid;place-items:center;overflow:visible}
.ph-appbody .stage::before{width:min(90%,340px);height:min(90%,340px)}.ph-appbody .flip .inner{margin:0 auto}
.ph-appbody .bst{align-items:center!important;text-align:center}
.ph-appbody .mgrid{justify-content:center;margin:0 auto}`;document.head.appendChild(st)}

/* ---------- murs intérieurs : enduit, soubassement, cimaise, plinthe ---------- */
const WALL_C='#c9b99c',WAINS_C='#9c8b70',RAIL_C='#ece5d8',PLINTH_C='#4e4338';
function wallMat(col){const k='wm'+col;if(MATX[k])return MATX[k];return MATX[k]=new THREE.MeshStandardMaterial({color:col,roughness:.92,map:plasterTex()})}
function ceilTex(){return texOf('ceil56',()=>{const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.fillStyle='#e3ded4';g.fillRect(0,0,S,S);let sd=3;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let k=0;k<2600;k++){g.fillStyle=`rgba(80,70,60,${.05+r()*.07})`;g.fillRect(r()*S,r()*S,1.4,1.4)}g.fillStyle='#b9b2a6';for(let i=0;i<=2;i++){g.fillRect(i*128-2,0,4,S);g.fillRect(0,i*128-2,S,4)}return c})}
raiseWalls=function(R,c0){const CH=T3.CH||14;const raised=[];
  for(let i=c0;i<R.children.length;i++){const o=R.children[i];if(!o.isMesh||!o.userData.rb||!o.geometry.parameters)continue;const P=o.geometry.parameters,h=P.height*o.scale.y,[w,d]=o.userData.rb;
    if(Math.min(w,d)<=1.25&&Math.max(w,d)>=3.5&&h>=1.2&&h<=5&&o.position.y-h/2<.35){o.scale.y=CH/P.height;o.position.y=CH/2;o.castShadow=false;raised.push(o)}}
  const acc=new Map();const n0=R.children.length;
  for(let i=c0;i<n0;i++){const o=R.children[i];if(!o.isMesh||!o.userData.rb||raised.includes(o)||!o.geometry.parameters)continue;const h=o.geometry.parameters.height*o.scale.y;if(h>.5||o.position.y<1)continue;const[w,d]=o.userData.rb;
    const m=raised.find(q=>Math.abs(q.position.x-o.position.x)<.03&&Math.abs(q.position.z-o.position.z)<.03&&Math.abs(q.userData.rb[0]-w)<.03&&Math.abs(q.userData.rb[1]-d)<.03);if(m){acc.set(m,'#'+o.material.color.getHexString());o.visible=false}}
  raised.forEach(o=>{const[w,d]=o.userData.rb;const x=o.position.x,z=o.position.z,along=w>=d,L=along?w:d,T=along?d:w;o.material=wallMat(WALL_C);o.receiveShadow=true;
    const bx=(len,hh,th,col,y)=>{const m=boxM(along?len:th,hh,along?th:len,col,x,y,z,{roughness:.8});m.userData.deco=1;m.castShadow=false;R.add(m);return m};
    const a=acc.get(o);const wc=a?'#'+new THREE.Color(a).lerp(new THREE.Color('#857866'),.5).getHexString():WAINS_C;
    bx(L+.02,.45,T+.12,PLINTH_C,.225);bx(L+.01,3.2,T+.06,wc,1.6);bx(L+.03,.18,T+.16,RAIL_C,3.28)})};
fpRoom=function(R,W,H,bg,id){const CH=id==='tournoi'||id==='theatre'||id==='mrc'||id==='hall'||id==='atelier'?16:10.5;T3.CH=CH;const dark=id==='mrc'||id==='cachee'||id==='theatre';
  const wall=dark?new THREE.MeshStandardMaterial({color:tint(bg,.12),roughness:.92,map:plasterTex()}):wallMat(new THREE.Color(WALL_C).lerp(new THREE.Color(bg),.08).getStyle());
  const base=new THREE.MeshStandardMaterial({color:dark?'#0b0b10':PLINTH_C,roughness:.8});const wn=new THREE.MeshStandardMaterial({color:dark?'#16141c':new THREE.Color(WAINS_C).lerp(new THREE.Color(bg),.18),roughness:.85});const rl=new THREE.MeshStandardMaterial({color:dark?'#24202c':RAIL_C,roughness:.7});
  [[W/2,-1.2,W+2.4,.4],[W/2,H+1.2,W+2.4,.4],[-1.2,H/2,.4,H+2.4],[W+1.2,H/2,.4,H+2.4]].forEach(([x,z,w,d])=>{const mw=new THREE.Mesh(new THREE.BoxGeometry(w,CH,d),wall);mw.position.set(x,CH/2,z);mw.receiveShadow=true;R.add(mw);
    const sk=new THREE.Mesh(new THREE.BoxGeometry(w+.02,.5,d+.12),base);sk.position.set(x,.25,z);R.add(sk);
    if(!dark){const wa=new THREE.Mesh(new THREE.BoxGeometry(w+.01,3.2,d+.06),wn);wa.position.set(x,1.6,z);R.add(wa);const ra=new THREE.Mesh(new THREE.BoxGeometry(w+.03,.18,d+.16),rl);ra.position.set(x,3.28,z);R.add(ra)}});
  const cm=dark?new THREE.MeshStandardMaterial({color:'#111018',roughness:1,side:THREE.DoubleSide}):(()=>{const t=ceilTex().clone();t.needsUpdate=true;t.repeat.set((W+3)/5,(H+3)/5);return new THREE.MeshStandardMaterial({map:t,roughness:1,side:THREE.DoubleSide})})();
  const c=new THREE.Mesh(new THREE.PlaneGeometry(W+3,H+3),cm);c.rotation.x=Math.PI/2;c.position.set(W/2,CH,H/2);R.add(c);
  const pm=new THREE.MeshBasicMaterial({color:dark?'#7c3aed':'#fffbeb'});const pg=new THREE.BoxGeometry(4.6,.1,1.2);const nx=Math.max(1,Math.round(W/16)),nz=Math.max(1,Math.round(H/14));
  const inst=new THREE.InstancedMesh(pg,pm,nx*nz);const o=new THREE.Object3D();let k=0;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){o.position.set((i+.5)*W/nx,CH-.07,(j+.5)*H/nz);o.updateMatrix();inst.setMatrixAt(k++,o.matrix)}R.add(inst);
  if(!dark){const h=new THREE.PointLight(0xfff1dc,.35,Math.max(W,H)*1.2);h.position.set(W/2,CH-1,H/2);R.add(h)}};

/* ---------- département GMP : les vraies salles ---------- */
Object.entries({cao:'Salle CAO · FAO',dir:'Direction · secrétariat',lean:'Salle de métrologie',amphi:'Amphi C',atelier:'Atelier de fabrication',hall:'Hall du département GMP',rdm:'Labo RDM · essais',cafet:'Cafét’ · foyer étudiant'}).forEach(([k,n])=>{const r=ROOMS.find(r=>r.id===k);if(r)r.n=n});
{const C={cao:'#2f5d9b',dir:'#8a3a5c',lean:'#2f7a62',amphi:'#5b4a8a',atelier:'#b4592b',hall:'#6b6459',rdm:'#4f5fa0',cafet:'#b07a2a'};ROOMS.forEach(r=>{if(C[r.id])r.c=C[r.id]})}
function chairM(R,x,z,ry,c='#2b2f36'){const g=new THREE.Group();g.add(boxM(1.1,.12,1.05,c,0,1.15,0));g.add(boxM(1.1,1.2,.1,c,0,1.85,-.48));const p=new THREE.Mesh(geo('cpole',()=>new THREE.CylinderGeometry(.06,.06,1.05,8)),mat('#52525b',{metalness:.6,roughness:.3}));p.position.y=.55;g.add(p);g.add(boxM(.9,.06,.9,'#3f3f46',0,.05,0));g.position.set(x,0,z);g.rotation.y=ry;R.add(g)}
function pcDesk(R,x,z,face=0){const g=new THREE.Group();g.add(boxM(4,.12,2.2,'#c8b79c',0,2.05,0));[[-1.85,-.95],[1.85,-.95],[-1.85,.95],[1.85,.95]].forEach(([a,b])=>g.add(boxM(.1,2,.1,'#52525b',a,1,b)));
  [-1,1].forEach(s=>{g.add(boxM(1.5,.95,.08,'#111827',s*.95,2.75,-.6));const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.36,.8),new THREE.MeshStandardMaterial({color:'#1e3a5f',emissive:'#4b8fd6',emissiveIntensity:.55}));sc.position.set(s*.95,2.75,-.555);g.add(sc);g.add(boxM(.12,.4,.12,'#27272a',s*.95,2.25,-.65));g.add(boxM(1,.05,.35,'#27272a',s*.95,2.14,.1))});
  g.add(boxM(.5,1.1,1.2,'#1f2937',1.5,.6,0));g.position.set(x,0,z);g.rotation.y=face;R.add(g);T3.solids.push([x-2.1,z-1.2,4.2,2.4]);[-1,1].forEach(s=>chairM(R,x+s*.95,z+1.7,Math.PI+face))}
function board(R,x,z,w,ry,txt){const g=new THREE.Group();g.add(boxM(w+.3,3.4,.12,'#9ca3af',0,5.3,0));const p=new THREE.Mesh(new THREE.PlaneGeometry(w,3.1),new THREE.MeshStandardMaterial({map:txt?signTex(txt,'#f8fafc','#334155'):null,color:'#f8fafc',roughness:.35}));p.position.set(0,5.3,.07);g.add(p);g.add(boxM(w,.12,.3,'#9ca3af',0,3.6,.15));g.position.set(x,0,z);g.rotation.y=ry;R.add(g)}
function doorway(R,r,CH){const top=r.y<40,dx=r.x+r.w/2,z0=top?r.y+r.h-.5:r.y,zc=z0+.25,side=top?1:-1;
  rbox(R,dx-3,z0,6,.5,CH-7.6,WALL_C,7.6);[-1,1].forEach(s=>R.add(boxM(.28,7.6,.72,'#3f444b',dx+s*3,3.8,zc)));R.add(boxM(6.56,.3,.72,'#3f444b',dx,7.75,zc));
  const pv=new THREE.Group();pv.position.set(dx-2.85,0,zc);const lf=boxM(2.8,7.3,.12,'#8d6748',1.4,3.7,0,{roughness:.6});pv.add(lf);pv.add(boxM(.1,.12,.3,'#d4d4d8',2.55,3.6,.1));const vw=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.8),new THREE.MeshPhysicalMaterial({color:'#cfe3ef',transparent:true,opacity:.5}));vw.position.set(2.1,5,.07);pv.add(vw);pv.rotation.y=side*1.75;R.add(pv);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.8),new THREE.MeshStandardMaterial({map:signTex(r.n,'#1f2937','#f8fafc'),emissive:'#ffffff',emissiveMap:signTex(r.n,'#1f2937','#f8fafc'),emissiveIntensity:.25}));pl.position.set(dx+5.6,5.6,top?r.y+r.h+.04:r.y-.04);if(!top)pl.rotation.y=Math.PI;R.add(pl)}
BUILD3D.iut=function(R){const CH=10.5;
  ROOMS.forEach(r=>{const t=.5,h=2.6,top=r.y<40,dx=r.x+r.w/2;const seg=(x,z,w,d)=>{solid(R,x,z,w,d,h,WALL_C);rbox(R,x,z,w,d,.3,r.c,h)};
    const edge=(z,gap)=>{if(gap){seg(r.x,z,dx-3-r.x,t);seg(dx+3,z,r.x+r.w-dx-3,t)}else seg(r.x,z,r.w,t)};edge(r.y,!top);edge(r.y+r.h-t,top);seg(r.x,r.y,t,r.h);seg(r.x+r.w-t,r.y,t,r.h);doorway(R,r,CH)});
  /* CAO · FAO */
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)pcDesk(R,6.5+i*8,9+j*9,0);board(R,15,2.6,14,0,'SolidWorks · CATIA · PowerMill');
  /* direction · secrétariat */
  rbox(R,33,8,10,4,2.05,'#7a5a3e');chairM(R,38,13.5,Math.PI);rbox(R,31,25,6,10,6.5,'#9a8a74');rbox(R,41,25,6,10,6.5,'#9a8a74');rbox(R,34,30.5,6,3,2.3,'#cbb89a');plant(R,46,4);
  /* métrologie : MMT, marbres, rugosimètre */
  {const g=new THREE.Group();g.add(boxM(9,2.6,6.5,'#3a3e44',0,1.3,0,{roughness:.35}));g.add(boxM(8.6,.06,6.1,'#4b5058',0,2.63,0,{roughness:.15,metalness:.2}));[-1,1].forEach(s=>g.add(boxM(.5,5.2,.7,'#d9dce0',s*4,5.2,0)));g.add(boxM(8.8,.7,.9,'#d9dce0',0,7.9,0));const zc=boxM(.6,4,.6,'#c7cbd1',.6,6.2,0);g.add(zc);const pr=new THREE.Mesh(geo('probe',()=>new THREE.SphereGeometry(.12,10,8)),mat('#dc2626'));pr.position.set(.6,4.05,0);g.add(pr);
    g.position.set(60,0,25);g.traverse(o=>{if(o.isMesh)o.castShadow=true});R.add(g);T3.solids.push([55.3,21.6,9.4,6.8])}
  [[53.5,33],[66.5,33]].forEach(([x,z])=>{rbox(R,x-2.4,z-1.6,4.8,3.2,.9,'#5b5f66',1.9);[[-2,-1.2],[2,-1.2],[-2,1.2],[2,1.2]].forEach(([a,b])=>R.add(boxM(.15,1.9,.15,'#3f3f46',x+a,.95,z+b)))});
  rbox(R,64.5,5,5,2.2,2.1,'#d6d3cd');R.add(boxM(1.2,.8,.8,'#1f2937',66,2.5,6));rbox(R,51,3,3,8,6,'#7d8590');board(R,60,2.6,9,0,'Salle à 20 °C · gants obligatoires');
  /* amphi C : gradins bois + sièges */
  for(let j=0;j<5;j++){rbox(R,74,11.2+j*5,22,1.6,.8+j*.25,'#7a5a3a');rbox(R,74.5,12+j*5,21,.7,.8,'#2f3e56',.8+j*.25)}rbox(R,76,3,18,.3,3.6,'#f4f4f5',1);rbox(R,80,6.5,8,2.2,2.2,'#6b4a2b');
  /* atelier de fabrication : établis, étaux, armoires */
  rbox(R,2.6,60,2.4,9,2.2,'#6b6f76');[0,1,2].forEach(k=>R.add(boxM(.5,.6,.8,'#2f5d9b',3.8,2.5,61.5+k*3)));rbox(R,30,54,5,1.5,6,'#b4592b');
  /* hall du département */
  R.add(boxM(7.2,2.6,.22,'#2b2f36',42.8,5.4,52.72));const gm=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1.3),new THREE.MeshStandardMaterial({map:signTex('GÉNIE MÉCANIQUE ET PRODUCTIQUE','#8a2035'),emissive:'#fff',emissiveMap:signTex('GÉNIE MÉCANIQUE ET PRODUCTIQUE','#8a2035'),emissiveIntensity:.3}));gm.position.set(42.8,5.45,52.845);R.add(gm);
  board(R,57,52.6,7,0,'Stages · alternance · projets');rbox(R,40,66,6,1.6,1.2,'#7a5a3a');rbox(R,54,66,6,1.6,1.2,'#7a5a3a');
  /* labo RDM : machine de traction */
  {const g=new THREE.Group();g.add(boxM(5,1.8,3,'#2f3e56',0,.9,0));[-1.6,1.6].forEach(s=>g.add(boxM(.35,7,.35,'#c7cbd1',s,4.4,0)));g.add(boxM(4.2,.8,1.2,'#2f5d9b',0,5.2,0));g.add(boxM(4.2,.8,1.2,'#2f5d9b',0,7.9,0));g.add(boxM(.25,2.4,.25,'#e5e7eb',0,3.9,0));g.position.set(76,0,57);R.add(g);T3.solids.push([73.4,55.4,5.2,3.2])}
  rbox(R,66,69,8,2.4,2.1,'#6b6f76');R.add(boxM(1.4,1,.2,'#111827',69,2.7,69.6));
  /* cafét' : comptoir, machine, tables */
  rbox(R,84,60,10,3,2.2,'#b07a2a');rbox(R,84,54,4,2,4,'#3f3f46');[[87,69],[94,69]].forEach(([x,z])=>{rbox(R,x-1.6,z-1.6,3.2,3.2,2.05,'#6b4a2b');chairM(R,x-2.4,z,Math.PI/2,'#b07a2a');chairM(R,x+2.4,z,-Math.PI/2,'#b07a2a')});
  [[3,41],[97,41],[3,49],[97,49],[30,41]].forEach(([x,z])=>plant(R,x,z))};

/* ---------- couleurs des bâtiments : moins de blanc ---------- */
Object.entries({'IUT de Nantes · Fleuriaye':'#d6c4a4','Frac des Pays de la Loire':'#cfd0c8','Résidence étudiante':'#d8c5aa','Pharmacie de la Fleuriaye':'#dde2d3','Super U':'#d3d7dc','Manoir des Renaudières':'#e0d1b2','Château des Renaudières':'#e2d4b6','Pôle d’entreprises':'#c3c9cf','Bureaux Fleuriaye':'#cdc6ba','Médiathèque':'#b98a55','CarqueFood · halle à manger':'#a8753f'}).forEach(([k,c])=>{if(BSTYLE[k])BSTYLE[k][1]=c});

/* ===================================================================
   v57 : panneaux centrés, textes masqués par les murs, passants,
         activités à Nantes (ligne verte, fléchettes, jongleuse, statue,
         pigeons), boutiques, mini-carte, optimisations
   =================================================================== */
/* ---------- panneaux : texte ajusté et proportions respectées ---------- */
signTex=function(t,bg,fg='#fff',asp){t=String(t);const k='sg2:'+t+'|'+bg+'|'+fg+'|'+(asp?Math.round(asp*8):0);if(T3.tex[k])return T3.tex[k];
  const H=128,W=asp?Math.max(192,Math.min(2048,Math.round(H*asp))):640;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=4;g.strokeRect(8,8,W-16,H-16);
  let fs=60;const F=s=>`800 ${s}px 'Space Grotesk',system-ui,Arial,sans-serif`;g.font=F(fs);const mw=W-48,tw=g.measureText(t).width;if(tw>mw){fs=Math.max(14,fs*mw/tw);g.font=F(fs)}
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H/2+3);const tex=mkTex(c);tex.userData={sign:[t,bg,fg]};return T3.tex[k]=tex};
function fixSigns(root){root.traverse(o=>{if(!o.isMesh||!o.geometry||o.geometry.type!=='PlaneGeometry')return;const m=o.material;if(!m||Array.isArray(m))return;const sg=m.map&&m.map.userData&&m.map.userData.sign;if(!sg)return;
  const P=o.geometry.parameters,asp=(P.width*Math.abs(o.scale.x))/(P.height*Math.abs(o.scale.y)||1);const nt=signTex(sg[0],sg[1],sg[2],asp);if(m.map!==nt){m.map=nt;if(m.emissiveMap&&m.emissiveMap.userData&&m.emissiveMap.userData.sign)m.emissiveMap=nt;m.needsUpdate=true}})}
/* ---------- affiches : au-dessus du soubassement, décollées du mur ---------- */
poster=function(R,x,z,ry,i,w=1.6){const m=new THREE.Mesh(geo('pstG'+w,()=>new THREE.PlaneGeometry(w,w*1.375)),new THREE.MeshStandardMaterial({map:gmpPosterTex(i),roughness:.7}));m.position.set(x+Math.sin(ry)*.12,4.9,z+Math.cos(ry)*.12);m.rotation.y=ry;R.add(m);return m};
/* ---------- étiquettes : cachées derrière les murs (toutes) ---------- */
labOcc=function(){const L=T3.labels;if(!L||!L.length)return;T3.ray=T3.ray||new THREE.Raycaster();const cp=T3.cam.position;const n=Math.min(L.length,12);const doors=T3.exits&&T3.exits.length&&T3.exits[0]&&T3.exits[0].g;
  for(let j=0;j<n;j++){const i=(T3.occI=((T3.occI||0)+1)%L.length);const a=L[i];if(i===T3.meLab){a.occ=false;continue}if(a.cls&&a.cls.startsWith('lexit')&&doors&&on3D()){a.occ=true;continue}
    if(!T3.occL||!T3.occL.length){a.occ=false;continue}const t=new THREE.Vector3(a.x,a.y-(a.npc?.6:.2),a.z);const d=t.distanceTo(cp);if(d<3.5){a.occ=false;continue}T3.ray.set(cp,t.sub(cp).normalize());T3.ray.far=Math.max(.1,d-1.4);a.occ=T3.ray.intersectObjects(T3.occL,false).length>0}};

/* ---------- Nantes : passants ---------- */
const NT_PATHS=[[[0,163],[560,163]],[[560,189],[0,189]],[[0,193],[560,193]],[[192,4],[192,104],[232,150]],[[126,100],[184,100]],[[200,74],[352,74]],[[206,112],[300,112],[300,156],[206,156],[206,112]],
  [[34,104],[122,104],[122,156],[34,156],[34,104]],[[110,254.8],[300,254.8]],[[104,301],[306,301]],[[110,315],[300,315]],[[4,312],[100,312]],[[390.8,204],[390.8,326]],[[20,381],[230,381]],[[74,300],[74,384]],[[310,300],[310,384]],[[357,12],[357,150]],[[475,204],[475,320]],[[486,72],[556,72]],[[203,196],[203,300]]];
function walkerChar(i){const fem=i%2===0;const o=npcOpts({seed:'passant nantes '+i,n:'p',fem,coat:['#0ea5e9','#e11d48','#f59e0b','#7c3aed','#16a34a','#334155','#a16207','#be185d','#0f766e','#1f2937'][i%10],bag:i%3===0,hs:i%13,topT:['hoodie','veste','tshirt','chemise','polo'][i%5]});return makeChar(o)}
function addWalkers(R){T3.nwalk=[];const N=gfxHigh()?48:26;for(let i=0;i<N;i++){const p0=NT_PATHS[i%NT_PATHS.length];const path=(i>>1)%2?p0.slice().reverse():p0;const c=walkerChar(i);
    const pair=i%5===0;c.npath=path;c.seg=0;c.u=Math.random();c.sp=2.6+Math.random()*1.3;c.lat=pair?-.75:(Math.random()-.5)*1.6;c.ph=Math.random()*6;R.add(c.g);T3.nwalk.push(c);
    if(pair){const c2=walkerChar(i+100);Object.assign(c2,{npath:path,seg:0,u:c.u,sp:c.sp,lat:.75,ph:c.ph+1.3,buddy:c});R.add(c2.g);T3.nwalk.push(c2)}}}
function walkersTick(dt){const W=T3.nwalk;if(!W)return;const cp=T3.cam.position;
  W.forEach(c=>{const p=c.npath;let a=p[c.seg],b=p[Math.min(c.seg+1,p.length-1)];if(c.seg>=p.length-1){c.seg=0;c.u=0;a=p[0];b=p[1]}
    const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;const x0=a[0]+(b[0]-a[0])*c.u-dz*c.lat,z0=a[1]+(b[1]-a[1])*c.u+dx*c.lat;
    const block=Math.hypot(ST.x-(x0+dx*1.2),ST.y-(z0+dz*1.2))<1.5||(T3.tram&&hit3(x0+dx*1.4,z0+dz*1.4)&&Math.abs(z0-176)<9);const sp=c.buddy?(c.buddy._stop?0:c.sp):(block?0:c.sp);c._stop=sp===0;
    c.u+=sp*dt/L;if(c.u>=1){c.u=0;c.seg++;if(c.seg>=p.length-1){c.seg=0;if(p[0][0]!==p[p.length-1][0]||p[0][1]!==p[p.length-1][1])c.npath=p.slice().reverse()}}
    const ddx=x0-cp.x,ddz=z0-cp.z,d2=ddx*ddx+ddz*ddz;const vis=d2<78*78;if(c.g.visible!==vis)c.g.visible=vis;
    c.g.position.set(x0,heightAt(x0,z0),z0);if(!vis)return;c.g.rotation.y=lerpAng(c.g.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*6));
    if(sp>0){c.ph+=dt*sp*2.7;swing(c,c.ph,.5)}else swing(c,c.ph,.05)})}

/* ---------- Nantes : la ligne verte (Voyage à Nantes) ---------- */
const LV_PTS=[[92,196],[92,150],[122,100],[190,100],[192,68],[192,108],[250,130],[300,163],[357,163],[357,86],[357,196],[203,196],[203,250],[203,297],[203,315],[74,315],[74,350],[74,377],[130,379]];
const LV_CK=[1,3,4,6,9,12,14,16,18];
function buildLigneVerte(R){const gm=new THREE.MeshStandardMaterial({color:'#1fa35a',roughness:.75,emissive:'#0b5d2f',emissiveIntensity:.25});
  for(let i=0;i<LV_PTS.length-1;i++){const[a,b]=[LV_PTS[i],LV_PTS[i+1]];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.ceil(L/6));
    for(let k=0;k<n;k++){const u0=k/n,u1=(k+1)/n,x=a[0]+(b[0]-a[0])*(u0+u1)/2,z=a[1]+(b[1]-a[1])*(u0+u1)/2;const m=new THREE.Mesh(new THREE.PlaneGeometry(.7,L/n+.05),gm);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(b[0]-a[0],b[1]-a[1]);m.position.set(x,heightAt(x,z)+.05,z);m.userData.noSolid=1;m.receiveShadow=true;R.add(m)}}
  T3.lv=LV_CK.map((pi,k)=>{const[x,z]=LV_PTS[pi];const y=heightAt(x,z);const d=new THREE.Mesh(geo('lvd',()=>new THREE.CylinderGeometry(1.7,1.7,.12,28)),new THREE.MeshStandardMaterial({color:'#22c55e',emissive:'#16a34a',emissiveIntensity:.7}));d.position.set(x,y+.07,z);d.userData.noSolid=1;R.add(d);
    const bm=new THREE.Mesh(geo('lvb',()=>new THREE.CylinderGeometry(.55,.9,9,16,1,true)),new THREE.MeshBasicMaterial({color:'#4ade80',transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));bm.position.set(x,y+4.6,z);bm.userData.noSolid=1;R.add(bm);return{x,z,d,bm}})}
function lvTick(dt){if(!T3.lv||ST.map!=='bouffay')return;const s=stS();const i=s.lv|0;T3.lv.forEach((c,k)=>{const on=k===i;c.bm.visible=on;c.d.material.emissiveIntensity=k<i?.15:on?.9+Math.sin(T3.t*4)*.3:.4;if(on)c.bm.rotation.y+=dt});
  if(i<T3.lv.length){const c=T3.lv[i];if(Math.hypot(ST.x-c.x,ST.y-c.z)<2.6){s.lv=i+1;S.t=(S.t||0)+5;save();if(typeof tixAll==='function')tixAll();sfx('card');
    if(s.lv>=T3.lv.length){S.t+=60;save();toast('🟢 Ligne verte terminée ! Tu as fait le tour de Nantes : +60 🎟 (et +5 par étape)',4200);if(typeof confetti==='function')confetti(60)}
    else toast(`🟢 Ligne verte : étape ${s.lv}/${T3.lv.length} · +5 🎟 · suis la ligne au sol jusqu’à la prochaine balise`,3000)}}}

/* ---------- Nantes : jongleuse, statue vivante, pigeons ---------- */
['jongleur','statue'].forEach(i=>NOWANDER.add(i));
{const f=MAPS.bouffay.npcs;MAPS.bouffay.npcs=()=>[...f(),{id:'jongleur',n:'Jongleuse de la place',x:262,y:126,coat:'#7c3aed',seed:'jongleuse bouffay',fem:true,hs:9,topT:'tshirt'},{id:'statue',n:'Statue vivante',x:98,y:132,coat:'#b8860b',seed:'statue vivante doree',hs:2,topT:'veste'}]}
function pigeonMesh(){const g=new THREE.Group();const M1=mat('#8b8f98',{roughness:.8}),M2=mat('#5b6070');const b=new THREE.Mesh(geo('pgb',()=>new THREE.SphereGeometry(.28,10,8)),M1);b.scale.set(1,.8,1.5);b.position.y=.35;g.add(b);
  const h=new THREE.Mesh(geo('pgh',()=>new THREE.SphereGeometry(.15,8,6)),M2);h.position.set(0,.62,.33);g.add(h);const bk=new THREE.Mesh(geo('pgk',()=>new THREE.ConeGeometry(.04,.12,6)),mat('#e5b85c'));bk.rotation.x=Math.PI/2;bk.position.set(0,.6,.5);g.add(bk);
  [-1,1].forEach(s=>{const w=new THREE.Mesh(geo('pgw',()=>new THREE.BoxGeometry(.5,.04,.4)),M2);w.position.set(s*.3,.42,0);g.add(w);g['w'+s]=w});g.head=h;return g}
function addPigeons(R){T3.pig=[];[[230,135],[250,140],[270,125],[240,150],[260,148],[285,118],[220,122],[70,130],[90,120],[60,145],[110,150],[95,108],[150,312],[180,310]].forEach(([x,z],i)=>{const g=pigeonMesh();g.position.set(x,0,z);g.rotation.y=Math.random()*6.28;R.add(g);T3.pig.push({g,hx:x,hz:z,st:0,t:Math.random()*3,vx:0,vy:0,vz:0,k:i})})}
function pigeonsTick(dt){(T3.pig||[]).forEach(p=>{const g=p.g;if(p.st===0){p.t-=dt;g.head.position.y=.62-Math.max(0,Math.sin(T3.t*5+p.k))*.12;if(p.t<0){p.t=1+Math.random()*3;g.rotation.y+=(Math.random()-.5)*1.5;const nx=g.position.x+Math.sin(g.rotation.y)*.5,nz=g.position.z+Math.cos(g.rotation.y)*.5;if(!hit3(nx,nz)&&Math.hypot(nx-p.hx,nz-p.hz)<5){g.position.x=nx;g.position.z=nz}}
      if(Math.hypot(ST.x-g.position.x,ST.y-g.position.z)<5){p.st=1;p.t=7;const a=Math.atan2(g.position.x-ST.x,g.position.z-ST.y)+(Math.random()-.5);p.vx=Math.sin(a)*7;p.vz=Math.cos(a)*7;p.vy=6+Math.random()*3;g.rotation.y=a;try{sfx('flap',.3)}catch(e){}}}
    else{p.t-=dt;g.position.x+=p.vx*dt;g.position.z+=p.vz*dt;g.position.y+=p.vy*dt;p.vy=Math.max(1.5,p.vy-dt*2);const f=Math.sin(T3.t*28+p.k)*.9;g['w-1'].rotation.z=f;g['w1'].rotation.z=-f;
      if(p.t<0&&Math.hypot(ST.x-p.hx,ST.y-p.hz)>22){p.st=0;g.position.set(p.hx,0,p.hz);g['w-1'].rotation.z=g['w1'].rotation.z=0}}})}
function performersTick(dt){const j=T3.chars&&T3.chars.jongleur;if(j&&j.arms){if(!T3.balls){T3.balls=['#ef4444','#facc15','#3b82f6'].map(c=>{const b=new THREE.Mesh(geo('jball',()=>new THREE.SphereGeometry(.2,10,8)),mat(c));T3.root.add(b);return b})}
    const t=T3.t*3.4;j.arms.forEach((a,i)=>{a.rotation.x=-1.1+Math.sin(t*2+i*Math.PI)*.25;a.rotation.z=(i?-1:1)*.15});(j.elbows||[]).forEach(e=>e.rotation.x=-1.3);
    const ry=j.g.rotation.y,rx=Math.cos(ry),rz=-Math.sin(ry),fx=Math.sin(ry),fz=Math.cos(ry);T3.balls.forEach((b,i)=>{const ph=t+i*2.094;const s=Math.cos(ph)*.95;b.position.set(j.g.position.x+rx*s+fx*.9,j.g.position.y+4.4+Math.abs(Math.sin(ph))*1.9,j.g.position.z+rz*s+fz*.9)})}
  const st=T3.chars&&T3.chars.statue;if(st&&st.arms){if(!st._gold){st._gold=1;const gm=new THREE.MeshStandardMaterial({color:'#c9a227',metalness:.75,roughness:.32});st.g.traverse(o=>{if(o.isMesh)o.material=gm});st.arms[0].rotation.set(-2.6,0,.2);if(st.elbows)st.elbows[0].rotation.x=-.4}
    const d=Math.hypot(ST.x-st.g.position.x,ST.y-st.g.position.z);st._b=(st._b||0)+((d<4?.45:0)-(st._b||0))*Math.min(1,dt*3);st.body.rotation.x=st._b;st.arms[0].rotation.x=-2.6+st._b*2}}

/* ---------- fléchettes au Prohibition ---------- */
function dartsGame(){if((S.t||0)<10){toast('Il te faut 10 🎟 pour une partie.');return}S.t-=10;save();if(typeof tixAll==='function')tixAll();
  modal(`<div class="mbox darts"><h3>🎯 Fléchettes au Prohibition</h3><p>Clique quand le viseur passe au centre. Tu as 3 fléchettes.</p><canvas id="dcv" width="300" height="300" style="display:block;margin:8px auto;cursor:crosshair;max-width:100%"></canvas><p id="dsc" style="text-align:center;font-weight:700">Score : 0</p><div class="acts"><button class="btn" data-x>Fermer</button></div></div>`);
  const cv=$('#dcv'),g=cv.getContext('2d');let t=0,n=0,sc=0;const hits=[];let on=true;
  const draw=()=>{if(!on||!document.body.contains(cv))return;t+=.016;const x=150+Math.sin(t*2.2)*92,y=150+Math.sin(t*3.05+1)*92;g.clearRect(0,0,300,300);
    [[146,'#111827'],[118,'#f5f0e1'],[94,'#b91c1c'],[70,'#f5f0e1'],[46,'#15803d'],[22,'#b91c1c'],[8,'#facc15']].forEach(([r,c])=>{g.fillStyle=c;g.beginPath();g.arc(150,150,r,0,7);g.fill()});
    hits.forEach(([a,b])=>{g.fillStyle='#0f172a';g.beginPath();g.arc(a,b,4,0,7);g.fill();g.strokeStyle='#e5e7eb';g.beginPath();g.moveTo(a,b);g.lineTo(a+9,b-9);g.stroke()});
    g.strokeStyle='#f97316';g.lineWidth=2.4;g.beginPath();g.arc(x,y,10,0,7);g.moveTo(x-17,y);g.lineTo(x+17,y);g.moveTo(x,y-17);g.lineTo(x,y+17);g.stroke();cv._x=x;cv._y=y;requestAnimationFrame(draw)};draw();
  cv.onclick=()=>{if(n>=3)return;const d=Math.hypot(cv._x-150,cv._y-150);const p=d<8?50:d<22?25:d<46?15:d<70?10:d<94?5:d<118?2:0;sc+=p;n++;hits.push([cv._x,cv._y]);sfx('card');$('#dsc').textContent=`Score : ${sc} (${p?'+'+p:'raté'})`;
    if(n>=3){on=false;const gain=Math.round(sc/2.5);S.t+=gain;save();if(typeof tixAll==='function')tixAll();$('#dsc').textContent=`Score final : ${sc} · +${gain} 🎟`;if(sc>=60&&typeof confetti==='function')confetti(40)}}}
{const _ns57=npcScript;npcScript=function(id){const r=_ns57(id);if(!ST||ST.map!=='bouffay'||!r||r.choices||r.duel||r.end)return r;
  if(id==='bar4')return{...r,choices:[{t:'🎯 Une partie de fléchettes (10 🎟)',go:()=>({lines:['Trois fléchettes, vise le centre. Le record du bar est à 125.'],end:()=>dartsGame()})},{t:'Une autre fois',go:()=>({lines:['Pas de souci, la cible t’attend.']})}]};
  if(id==='jongleur')return{lines:['Trois balles, deux mains, zéro stress. Enfin presque.','Tu veux un conseil ? Regarde le haut de la trajectoire, jamais tes mains.'],choices:[{t:'Laisser une pièce (1 🎟)',go:()=>{if((S.t||0)>=1){S.t-=1;save()}return{lines:['Merci ! Je t’en lance une en retour… attrape ! 🎾','*elle ajoute une quatrième balle sous les applaudissements*']}}},{t:'Applaudir',go:()=>({lines:['Merci, ça fait plaisir ! 👏']})}]};
  if(id==='statue')return{lines:['*ne bouge pas d’un millimètre*','…','*te fait un clin d’œil doré quand tu poses une pièce imaginaire*']};return r}}

/* ---------- Nantes : boutiques, mobilier urbain, bordures ---------- */
const NT_SHOPS=[[140,160,18,0,'Boulangerie','#b45309'],[168,160,18,0,'Tabac · Presse','#1d4ed8'],[15,160,16,0,'Opticien','#0f766e'],[215,106,18,0,'Crêperie','#9a3412'],[240,106,20,0,'Librairie Coiffard','#7c2d12'],[270,106,18,0,'Glacier','#db2777'],
  [306,130,18,-Math.PI/2,'Biscuiterie nantaise','#ca8a04'],[330,160,16,0,'Fromagerie','#a16207'],[130,244,18,0,'Friperie','#6d28d9'],[175,244,20,0,'Berlingots nantais','#be185d'],[130,256,18,Math.PI,'Disquaire','#111827'],[180,256,18,Math.PI,'Bubble tea','#0891b2'],
  [260,256,18,Math.PI,'Pharmacie','#16a34a'],[285,256,14,Math.PI,'Kebab','#b91c1c'],[268,244,18,0,'Fleuriste','#15803d'],[184,30,16,Math.PI/2,'Tatoueur','#27272a'],[200,30,16,-Math.PI/2,'Galerie d’art','#57534e'],[90,160,18,0,'Café de la Bourse','#3f3f46']];
function addShops(R){NT_SHOPS.forEach(([x,z,w,ry,n,c])=>shopFront(R,{x,z,w,ry,n,c}))}
function addStreetFurniture(R){const pts=[];for(let x=14;x<560;x+=22)pts.push([x,161.2],[x+11,190.8]);[[206,110],[300,110],[206,158],[300,158],[126,96],[126,106],[184,96],[184,106]].forEach(p=>pts.push(p));
  const bol=new THREE.InstancedMesh(geo('bolG',()=>new THREE.CylinderGeometry(.22,.26,1.6,10)),mat('#2b2f36',{metalness:.4,roughness:.5}),pts.length);const o=new THREE.Object3D();pts.forEach(([x,z],i)=>{o.position.set(x,.8,z);o.updateMatrix();bol.setMatrixAt(i,o.matrix)});bol.castShadow=true;R.add(bol);
  [[60,162],[200,162],[330,162],[470,162],[110,190],[260,190],[420,190],[230,152],[90,152],[160,250],[250,300],[380,240]].forEach(([x,z])=>{R.add(boxM(.9,1.8,.9,'#3f6b35',x,.9,z));R.add(boxM(1,.12,1,'#1f2937',x,1.86,z))});
  [[40,162.6],[300,162.6],[150,189.4],[400,189.4]].forEach(([x,z])=>{for(let k=0;k<5;k++){const r=new THREE.Mesh(geo('rack',()=>new THREE.TorusGeometry(.7,.06,6,16,Math.PI)),mat('#94a3b8',{metalness:.6}));r.position.set(x+k*1.1,0,z);r.rotation.y=Math.PI/2;R.add(r)}});
  [[0,159.6,560,.4],[0,186.6,560,.4],[0,191.6,560,.4],[0,203.6,560,.4]].forEach(([x,z,w,d])=>R.add(boxM(w,.22,d,'#9a948a',x+w/2,.11,z+d/2)))}
{const _bb=BUILD3D.bouffay;BUILD3D.bouffay=function(R){_bb(R);addShops(R);addStreetFurniture(R);buildLigneVerte(R);addPigeons(R);addWalkers(R)}}

/* ---------- mini-carte ---------- */
{const st=document.createElement('style');st.textContent=`#mmap{position:fixed;right:14px;top:62px;width:148px;height:148px;border-radius:50%;z-index:30;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.35),0 0 0 3px rgba(15,17,21,.75),0 0 0 4px rgba(217,160,102,.55);background:#1b1d22;display:none}
#mmap canvas{width:148px;height:148px;border-radius:50%;display:block}#mmap b{position:absolute;left:50%;top:6px;transform:translateX(-50%);font:800 10px 'Space Grotesk';color:#fde68a;text-shadow:0 1px 2px #000}
#mmap.on{display:block}@media (max-width:700px){#mmap{width:104px;height:104px;top:58px}#mmap canvas{width:104px;height:104px}}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='mmap';d.innerHTML='<canvas width="296" height="296"></canvas><b>N</b>';document.body.appendChild(d)}
let MMt=0;
function mmTick(dt){const el=$('#mmap');if(!el)return;const show=on3D()&&document.querySelector('#story.on')&&!T3.fight&&!(ST&&ST.dlg)&&!document.querySelector('#modal.on')&&stS().mm!==0;if(el.classList.contains('on')!==!!show)el.classList.toggle('on',!!show);if(!show)return;
  MMt-=dt;if(MMt>0)return;MMt=.09;const cv=el.querySelector('canvas'),g=cv.getContext('2d'),S0=296,M=MAP(),OUTD=['campus','bourg','guinguette','bouffay','bkext'].includes(ST.map);const sc=OUTD?(ST.map==='bouffay'?1.5:2):3.2;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S0,S0);g.save();g.beginPath();g.arc(148,148,146,0,7);g.clip();g.fillStyle='#2a2c31';g.fillRect(0,0,S0,S0);g.translate(148,148);g.rotate(YAW);g.scale(sc,sc);g.translate(-ST.x,-ST.y);
  const tex=T3.tex&&T3.tex['f:'+ST.map];if(tex&&tex.image&&OUTD){try{g.drawImage(tex.image,0,0,M.W,M.H)}catch(e){}}else{g.fillStyle='#d6cdbd';g.fillRect(0,0,M.W||100,M.H||75)}
  g.fillStyle=OUTD?'rgba(30,28,26,.62)':'#4a4540';(T3.solids||[]).forEach(s=>{if(s[2]*s[3]>(OUTD?2:.2))g.fillRect(s[0],s[1],s[2],s[3])});
  if(T3.tram&&ST.map==='bouffay'){const s=T3.tram.solid;g.fillStyle='#7ac143';g.fillRect(s[0],s[1],s[2],s[3])}
  (M.exits||[]).forEach(e=>{if(e.hidden)return;g.fillStyle='#f97316';g.beginPath();g.arc(e.x,e.y,2.6/sc*2.2,0,7);g.fill()});
  if(T3.lv&&ST.map==='bouffay'){const i=stS().lv|0;if(i<T3.lv.length){const c=T3.lv[i];g.fillStyle='#22c55e';g.beginPath();g.arc(c.x,c.z,6/sc,0,7);g.fill()}}
  try{M.npcs().forEach(n=>{if(!n||n.mach||n.car)return;const q=npcP(n);const qh=typeof questHook==='function'&&n.id&&(QS.some(x=>x.giver===n.id));g.fillStyle=qh?'#fbbf24':'rgba(255,255,255,.75)';g.beginPath();g.arc(q.x,q.y,(qh?3.4:2)/sc*1.6,0,7);g.fill()})}catch(e){}
  g.restore();g.fillStyle='#fde68a';g.strokeStyle='#16181d';g.lineWidth=2;g.beginPath();g.moveTo(148,134);g.lineTo(157,158);g.lineTo(148,153);g.lineTo(139,158);g.closePath();g.fill();g.stroke();
  const nb=el.querySelector('b');const a=YAW;nb.style.left=`${50+Math.sin(-a)*-42}%`;nb.style.top=`${50-Math.cos(-a)*42}%`;nb.style.transform='translate(-50%,-50%)'}
document.addEventListener('keydown',e=>{if((e.key==='m'||e.key==='M')&&document.querySelector('#story.on')&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){const s=stS();s.mm=s.mm===0?1:0;save();toast(s.mm===0?'Mini-carte masquée (M)':'Mini-carte affichée (M)')}});

/* ---------- boucle et reconstruction ---------- */
{const _t=v55Tick;v55Tick=function(dt){_t(dt);walkersTick(dt);pigeonsTick(dt);performersTick(dt);lvTick(dt);mmTick(dt)}}
{const _b=build3D;build3D=function(){if(T3){T3.nwalk=null;T3.pig=null;T3.balls=null;T3.lv=null}const r=_b.apply(this,arguments);try{if(T3&&T3.root)fixSigns(T3.root)}catch(e){}return r}}

