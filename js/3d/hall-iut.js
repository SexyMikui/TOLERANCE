/* =====================================================================
   v66 — HALL DE L'IUT refait d'après photo : trémie ouverte sur le niveau bas,
   escalier + passerelle bois devant la verrière, façade rouge/blanche à l'ouest,
   colonnade blanche + bardage à lames gris à l'est, sol clair à bandes grises,
   charpente bois et puits de lumière.
   ===================================================================== */
(function(){
if(typeof BUILD3D==='undefined'||!BUILD3D.hall)return;
const OLD=BUILD3D.hall;
const HOLE=[58,20,92,36];           /* trémie : x0,z0,x1,z1 */
const STAIR=[38.5,13,45.5,40];      /* escalier : x0,z0,x1,z1 (bas au sud) */
const GL=7;                          /* niveau de la passerelle / coursives */
const ins=(b,x0,z0,x1,z1)=>b.max.x>x0&&b.min.x<x1&&b.max.z>z0&&b.min.z<z1;
/* déplace le présentoir qui tomberait dans la trémie */
try{const d=DECOR_HALL.find(d=>/Maquette/.test(d.card));if(d){d.x=22;d.y=36}}catch(e){}
/* profs placés dans la trémie ou l'escalier : on les décale à côté */
try{const IN=(x,y,r)=>x>r[0]-2&&x<r[2]+2&&y>r[1]-2&&y<r[3]+2;let k=0;Object.values(TEACH_POS).forEach(p=>{if(p&&p[0]==='hall'&&(IN(p[1],p[2],HOLE)||IN(p[1],p[2],STAIR))){p[1]=30+(k%3)*4;p[2]=46+Math.floor(k/3)*3;k++}})}catch(e){}

const terrTex=()=>ctex58('terr66',512,512,(g,w,h)=>{g.fillStyle='#d8c29a';g.fillRect(0,0,w,h);const r=rnd58(66);
  for(let i=0;i<9000;i++){const c=r();g.fillStyle=c<.5?`rgba(120,92,55,${.06+r()*.14})`:c<.8?`rgba(255,248,230,${.2+r()*.3})`:`rgba(170,130,80,${.1+r()*.18})`;const s=.6+r()*1.8;g.fillRect(r()*w,r()*h,s,s)}
  g.strokeStyle='rgba(150,140,125,.18)';g.lineWidth=1.2;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(0,k*h/4);g.lineTo(w,k*h/4);g.stroke();g.beginPath();g.moveTo(k*w/4,0);g.lineTo(k*w/4,h);g.stroke()}});
const louvTex=()=>ctex58('louv66',128,256,(g,w,h)=>{g.fillStyle='#5d636b';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){const G=g.createLinearGradient(0,y,0,y+16);G.addColorStop(0,'#c5cad0');G.addColorStop(.55,'#8d939b');G.addColorStop(1,'#4a4f56');g.fillStyle=G;g.fillRect(0,y+1,w,13)}});
const winTex=k=>ctex58('win66'+k,256,256,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,k?'#9fb8c8':'#5f7686');G.addColorStop(1,k?'#d9e6ee':'#2e3d48');g.fillStyle=G;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(w*.15,0);g.lineTo(w*.4,0);g.lineTo(w*.05,h);g.lineTo(0,h);g.fill();g.strokeStyle='#e5e7eb';g.lineWidth=10;g.strokeRect(0,0,w,h);g.lineWidth=6;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke()});
const woodPale=()=>ctex58('wpale66',256,64,(g,w,h)=>{g.fillStyle='#d5b07c';g.fillRect(0,0,w,h);const r=rnd58(9);g.strokeStyle='rgba(140,95,50,.28)';for(let i=0;i<26;i++){g.lineWidth=.6+r()*1.4;g.beginPath();const y=r()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+r()*6-3,w*.6,y+r()*6-3,w,y+r()*4-2);g.stroke()}});

BUILD3D.hall=function(R){
  const c0=R.children.length,s0=T3.solids.length,p0=T3.plats.length;
  OLD(R);
  const CH=T3.CH||16,B=new THREE.Box3();
  /* ---- 1. on retire de l'ancien hall ce qui ne colle pas à la photo ---- */
  const OLDCOL=[[36,14],[66,14],[114,14],[36,44],[66,44],[114,44]];
  const kill=[];
  for(let i=c0;i<R.children.length;i++){const o=R.children[i];B.setFromObject(o);if(B.isEmpty())continue;
    const cx=(B.min.x+B.max.x)/2,cz=(B.min.z+B.max.z)/2;
    if(B.min.y>CH-2.6&&(B.max.x-B.min.x>2||B.max.z-B.min.z>2)){kill.push(o);continue}  /* lattes + poutres du plafond */
    {const p=o.geometry&&o.geometry.parameters;if(p&&B.min.y>CH-7&&((o.geometry.type==='CylinderGeometry'&&(p.radiusTop===.03||p.radiusTop===.25))||(o.geometry.type==='CircleGeometry'&&p.radius===.98))){kill.push(o);continue}} /* suspensions */
    if(B.max.x<11.7||B.min.x>168.6){kill.push(o);continue}                            /* murs brique / bois + panneaux collés */
    if(ins(B,76,7,104,21.5)&&B.max.y<6){kill.push(o);continue}                        /* gradins */
    if(ins(B,HOLE[0]-1.5,HOLE[1]-1.5,HOLE[2]+1.5,HOLE[3]+1.5)&&B.min.y<6){kill.push(o);continue}
    if(ins(B,STAIR[0]-.5,STAIR[1],STAIR[2]+.5,STAIR[3])&&B.min.y<6){kill.push(o);continue}
    if(OLDCOL.some(([x,z])=>Math.abs(cx-x)<1.2&&Math.abs(cz-z)<1.4)){kill.push(o);continue}}
  kill.forEach(o=>R.remove(o));
  T3.solids=T3.solids.filter((s,i)=>{if(i<s0)return true;const b={min:{x:s[0],z:s[1]},max:{x:s[0]+s[2],z:s[1]+s[3]}};
    if(b.max.x<11.7||b.min.x>168.6)return false;if(ins(b,76,7,104,21.5))return false;if(ins(b,HOLE[0]-1,HOLE[1]-1,HOLE[2]+1,HOLE[3]+1))return false;
    if(ins(b,STAIR[0],STAIR[1],STAIR[2],STAIR[3]))return false;return !OLDCOL.some(([x,z])=>Math.abs(s[0]+s[2]/2-x)<1.2&&Math.abs(s[1]+s[3]/2-z)<1.2)});
  T3.plats=T3.plats.filter((p,i)=>i<p0||!ins({min:{x:p[0],z:p[1]},max:{x:p[0]+p[2],z:p[1]+p[3]}},76,7,104,21.5));

  const nos=m=>{m.userData.noSolid=1;return m};
  const MU={metalness:.65,roughness:.3};
  const add=(w,h,d,c,x,y,z,o)=>nos(bx58(R,w,h,d,c,x,y,z,o));
  const glass=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(geo(`g66_${w}_${h}_${d}`,()=>new THREE.BoxGeometry(w,h,d)),mat('#cfe3ec',{transparent:true,opacity:.2,roughness:.05,metalness:.2,depthWrite:false}));m.position.set(x,y,z);R.add(m);return nos(m)};
  const occM=m=>{try{occ(m)}catch(e){}return m};

  /* ---- 2. sol terrazzo clair avec bandes grises (autour de la trémie) ---- */
  if(T3.floor)T3.floor.visible=false;
  const FM=new THREE.MeshStandardMaterial({map:terrTex(),roughness:.2,metalness:.05});FM.userData.ds=1;
  const fpl=(x0,z0,x1,z1)=>{const w=x1-x0,d=z1-z0;if(w<=0||d<=0)return;const g=new THREE.PlaneGeometry(w,d);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(x0+uv.getX(i)*w)/12,(z0+(1-uv.getY(i))*d)/12);
    const m=new THREE.Mesh(g,FM);m.rotation.x=-Math.PI/2;m.position.set(x0+w/2,0,z0+d/2);m.receiveShadow=true;R.add(m)};
  fpl(0,0,180,HOLE[1]);fpl(0,HOLE[3],180,75);fpl(0,HOLE[1],HOLE[0],HOLE[3]);fpl(HOLE[2],HOLE[1],180,HOLE[3]);
  const BM=mat('#a78d64',{roughness:.25});
  const band=(x0,z0,x1,z1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),BM);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.012,(z0+z1)/2);m.receiveShadow=true;R.add(m)};
  [44,57,69].forEach(z=>band(11,z,169,z+1.1));band(11,HOLE[1]-3,HOLE[0]-2,HOLE[1]-1.9);band(HOLE[2]+2,HOLE[1]-3,156,HOLE[1]-1.9);
  band(155.2,0,156.3,75);band(11.6,0,12.7,75);

  /* ---- 3. trémie ouverte sur le niveau bas ---- */
  const [hx0,hz0,hx1,hz1]=HOLE,hw=hx1-hx0,hd=hz1-hz0,DEP=6.6;
  T3.solids.push([hx0-.6,hz0-.6,hw+1.2,hd+1.2]);
  {const g=new THREE.PlaneGeometry(hw,hd);const m=new THREE.Mesh(g,FM);m.rotation.x=-Math.PI/2;m.position.set(hx0+hw/2,-DEP,hz0+hd/2);m.receiveShadow=true;R.add(m)}
  const WH=mat('#f1efea',{roughness:.7});
  [[hx0+hw/2,hz0,hw,.3],[hx0+hw/2,hz1,hw,.3],[hx0,hz0+hd/2,.3,hd],[hx1,hz0+hd/2,.3,hd]].forEach(([x,z,w,d])=>{const m=new THREE.Mesh(geo(`pw66_${w}_${d}`,()=>new THREE.BoxGeometry(w,DEP,d)),WH);m.position.set(x,-DEP/2,z);m.receiveShadow=true;R.add(nos(m))});
  /* vitrines du niveau bas (côté nord, face à la caméra) */
  for(let x=hx0+2;x<hx1-3;x+=6.4){const P=new THREE.Mesh(new THREE.PlaneGeometry(5.6,3.8),new THREE.MeshStandardMaterial({map:winTex(1),emissive:'#fff6e0',emissiveIntensity:.25,roughness:.2}));P.material.userData.ds=1;P.position.set(x+2.8,-DEP+2.2,hz0+.17);R.add(P)}
  add(hw,.5,.4,'#3f444b',hx0+hw/2,-DEP+4.4,hz0+.3,MU);
  /* banquettes + gens en bas */
  [[hx0+8,hz0+6],[hx0+22,hz0+9]].forEach(([x,z])=>{add(6,.9,1.6,'#2b2f36',x,-DEP+.45,z,{roughness:.6})});
  const peeps=[[hx0+6,hz0+4,'#334155'],[hx0+14,hz0+5,'#b91c1c'],[hx0+27,hz0+7,'#0f766e'],[hx0+20,hz0+12,'#1f2937']];
  peeps.forEach(([x,z,c],i)=>{try{const ch=makeChar({...npcOpts({seed:'bas66'+i,n:'p',coat:c}),lite:true});ch.g.position.set(x,-DEP,z);ch.g.rotation.y=i*1.7;R.add(ch.g)}catch(e){}});
  /* bord béton + garde-corps inox, vitrage et main courante bois */
  const rail=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(x1-x0,z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2;
    const curb=new THREE.Mesh(new THREE.BoxGeometry(.7,.42,L+.7),WH);curb.position.set(cx,.21,cz);curb.rotation.y=ang;curb.castShadow=true;curb.receiveShadow=true;R.add(nos(curb));
    const gl=glass(.08,2.4,L,cx,1.65,cz);gl.rotation.y=ang;
    const hr=new THREE.Mesh(new THREE.BoxGeometry(.32,.2,L+.3),new THREE.MeshStandardMaterial({map:woodPale(),roughness:.5}));hr.position.set(cx,3.0,cz);hr.rotation.y=ang;hr.castShadow=true;R.add(nos(hr));
    const n=Math.max(2,Math.round(L/3));for(let k=0;k<=n;k++){const t=k/n;const p=cy58(R,.07,2.6,'#a8adb3',x0+(x1-x0)*t,1.72,z0+(z1-z0)*t,MU,8);nos(p)}};
  rail(hx0,hz0,hx1,hz0);rail(hx0,hz1,hx1,hz1);rail(hx0,hz0,hx0,hz1);rail(hx1,hz0,hx1,hz1);
  /* grand ficus en pot posé contre le garde-corps */
  {const x=hx0+hw*.62,z=hz1+2.2;cy58(R,1.2,2.2,'#d6d3cd',x,1.1,z,{roughness:.8},20);T3.solids.push([x-1.3,z-1.3,2.6,2.6]);cy58(R,.14,4.6,'#6b4a2b',x,4.2,z,null,8);
    const LM=mat('#3f6b35',{roughness:.85});const r=rnd58(31);for(let i=0;i<14;i++){const b=new THREE.Mesh(geo('fic66',()=>new THREE.SphereGeometry(1,12,9)),LM);b.position.set(x+(r()-.5)*2.6,4.3+r()*3.4,z+(r()-.5)*2.6);b.scale.setScalar(.6+r()*.7);b.castShadow=true;R.add(nos(b))}}

  /* ---- 4. escalier vers la passerelle ---- */
  {const [sx0,sz0,sx1,sz1]=STAIR,sw=sx1-sx0,run=sz1-sz0-4,n=22,rise=GL/n,tr=run/n;T3.solids.push([sx0-.4,sz0,sw+.8,sz1-sz0]);
    const SM=mat('#dcd6ca',{roughness:.5}),NM=mat('#9a958c',{roughness:.5});
    for(let i=0;i<n;i++){const y=(i+1)*rise,z=sz1-(i+.5)*tr;const s=new THREE.Mesh(geo('st66',()=>new THREE.BoxGeometry(sw,.22,tr+.05)),SM);s.position.set(sx0+sw/2,y-.11,z);s.castShadow=s.receiveShadow=true;R.add(nos(s));
      const nb=new THREE.Mesh(geo('stn66',()=>new THREE.BoxGeometry(sw,.05,.18)),NM);nb.position.set(sx0+sw/2,y+.02,z+tr/2-.1);R.add(nos(nb))}
    add(sw,.6,4,'#dcd6ca',sx0+sw/2,GL-.3,sz0+2);
    const L=Math.hypot(run,GL),ang=Math.atan2(GL,run);
    [sx0-.15,sx1+.15].forEach(x=>{const st=new THREE.Mesh(new THREE.BoxGeometry(.3,1,L),mat('#c2410c',{roughness:.5}));st.position.set(x,GL/2-.3,sz1-run/2);st.rotation.x=ang;st.castShadow=true;R.add(nos(st));
      const g=new THREE.Mesh(new THREE.BoxGeometry(.06,2.2,L),mat('#cfe3ec',{transparent:true,opacity:.22,depthWrite:false}));g.position.set(x,GL/2+1.2,sz1-run/2);g.rotation.x=ang;R.add(nos(g));
      const h=new THREE.Mesh(new THREE.BoxGeometry(.22,.16,L+.4),new THREE.MeshStandardMaterial({map:woodPale(),roughness:.5}));h.position.set(x,GL/2+2.4,sz1-run/2);h.rotation.x=ang;R.add(nos(h))});
    /* sous l'escalier : limon plein */
    const sb=new THREE.Mesh(new THREE.BoxGeometry(sw,.3,L),mat('#e5e2db',{roughness:.8}));sb.position.set(sx0+sw/2,GL/2-.5,sz1-run/2);sb.rotation.x=ang;R.add(nos(sb))}

  /* ---- 5. passerelle bois devant la verrière ---- */
  {const z0=3.2,z1=9.6,dz=z1-z0;
    const deck=occM(add(157,.9,dz,'#f4f2ee',90,GL-.45,z0+dz/2,{roughness:.8}));
    const WM=new THREE.MeshStandardMaterial({map:woodPale(),roughness:.55});WM.map.repeat&&WM.map.repeat.set(1,1);
    const face=new THREE.Mesh(boxUV58(157,1.6,.3,6),WM);face.position.set(90,GL-.3,z1+.15);face.castShadow=true;R.add(nos(face));occM(face);
    glass(157,2.4,.08,90,GL+1.6,z1);
    const hr=new THREE.Mesh(boxUV58(157,.18,.3,6),WM);hr.position.set(90,GL+2.95,z1);R.add(nos(hr));
    for(let x=12;x<=168;x+=3.2)nos(cy58(R,.06,2.6,'#a8adb3',x,GL+1.7,z1,MU,8));
    [24,50,76,104,128,154].forEach(x=>{cy58(R,.35,GL-.9,'#e8e6e1',x,(GL-.9)/2,z1-.6,{roughness:.6},16);T3.solids.push([x-.45,z1-1.05,.9,.9])});
    /* gens sur la passerelle */
    [[70,6.2,'#1f2937'],[112,7,'#94a3b8']].forEach(([x,z,c],i)=>{try{const ch=makeChar({...npcOpts({seed:'pass66'+i,n:'p',coat:c}),lite:true});ch.g.position.set(x,GL,z);ch.g.rotation.y=i?Math.PI:.4;R.add(ch.g)}catch(e){}})}

  /* ---- 6. façade ouest : socle clair + étage rouge brique / blanc, coursive vitrée ---- */
  {const PM=mat('#e6e4df',{roughness:.85}),RM=mat('#d9653a',{roughness:.85});
    [[0,0,11,35],[0,45,11,30]].forEach(([x,z,w,d])=>{T3.solids.push([x,z,w,d]);const m=new THREE.Mesh(geo(`ww66_${d}`,()=>new THREE.BoxGeometry(w,CH,d)),PM);m.position.set(x+w/2,CH/2,z+d/2);m.receiveShadow=true;R.add(nos(m))});
    {const m=new THREE.Mesh(geo('wl66',()=>new THREE.BoxGeometry(11,CH-9.4,10)),PM);m.position.set(5.5,9.4+(CH-9.4)/2,40);R.add(nos(m))}
    /* rez-de-chaussée : portes vitrées doubles + bandeau de lames sombre au-dessus (photo 1) */
    const DM=new THREE.MeshStandardMaterial({map:winTex(0),roughness:.12,metalness:.25});DM.userData.ds=1;
    [[5,31],[49,71]].forEach(([a,b])=>{for(let z=a;z+5<=b;z+=9){const P=new THREE.Mesh(new THREE.PlaneGeometry(4.6,5),DM);P.position.set(11.03,2.5,z+2.3);P.rotation.y=Math.PI/2;R.add(P);
      add(.2,5.2,.22,'#4b5057',11.1,2.6,z,MU);add(.2,5.2,.22,'#4b5057',11.1,2.6,z+4.6,MU);add(.2,.22,4.8,'#4b5057',11.1,5.1,z+2.3,MU);add(.2,5,.12,'#4b5057',11.1,2.5,z+2.3,MU);
      [z+1.9,z+2.7].forEach(zz=>add(.25,1.4,.08,'#c9cdd2',11.25,2.6,zz,MU))}});
    [[0,35],[45,75]].forEach(([a,b])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(b-a,1.3),new THREE.MeshStandardMaterial({map:louvTex(),roughness:.5,metalness:.3}));m.material.userData.ds=1;m.position.set(11.06,5.95,(a+b)/2);m.rotation.y=Math.PI/2;R.add(m)});
    /* étage : grand mur saumon percé de loggias vitrées (photos 1 et 2) */
    {const m=new THREE.Mesh(new THREE.BoxGeometry(.5,CH-GL-.4,75),RM);m.position.set(11.25,GL+.2+(CH-GL-.4)/2,37.5);m.receiveShadow=true;R.add(nos(m))}
    for(let z=3;z<72;z+=9){const W=5.4,H=4.8,y=GL+1.4+H/2;
      const P=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:winTex(1),roughness:.12,metalness:.25}));P.material.userData.ds=1;P.position.set(11.52,y,z+W/2);P.rotation.y=Math.PI/2;R.add(P);
      add(.7,.2,W+.4,'#f4f3f0',11.7,y-H/2-.1,z+W/2);add(.7,.2,W+.4,'#f4f3f0',11.7,y+H/2+.1,z+W/2);add(.7,H+.4,.2,'#f4f3f0',11.7,y,z-.1);add(.7,H+.4,.2,'#f4f3f0',11.7,y,z+W+.1);
      glass(.05,1.6,W,11.95,y-H/2+.85,z+W/2);add(.1,.1,W,'#a8adb3',11.95,y-H/2+1.7,z+W/2,MU)}
    /* haut-parleurs */
    [[24],[52]].forEach(([z])=>{add(.9,1.5,1,'#141518',11.9,GL+.9,z,{roughness:.6});add(.05,.5,.5,'#2a2d33',12.38,GL+1.2,z)})
    /* dalle de coursive + garde-corps */
    add(2.6,.55,74,'#f1efea',12.3,GL-.25,37.5,{roughness:.8});glass(.06,2.3,74,13.55,GL+1.2,37.5);add(.12,.12,74,'#a8adb3',13.55,GL+2.4,37.5,MU);
    /* caméras de surveillance */
    [12,30,52,68].forEach(z=>{add(.5,.3,.3,'#e5e7eb',11.6,CH-2.4,z);add(.8,.35,.35,'#f8fafc',12.1,CH-2.5,z)})}

  /* ---- 7. façade est : colonnade blanche + bardage à lames gris ---- */
  {const PM=mat('#e6e4df',{roughness:.85});
    [[169,0,11,35],[169,45,11,30]].forEach(([x,z,w,d])=>{T3.solids.push([x,z,w,d]);const m=new THREE.Mesh(geo(`we66_${d}`,()=>new THREE.BoxGeometry(w,CH,d)),PM);m.position.set(x+w/2,CH/2,z+d/2);m.receiveShadow=true;R.add(nos(m))});
    {const m=new THREE.Mesh(geo('el66',()=>new THREE.BoxGeometry(11,CH-9.4,10)),PM);m.position.set(174.5,9.4+(CH-9.4)/2,40);R.add(nos(m))}
    occM(add(12.4,.6,75,'#f1efea',162.8,GL-.3,37.5,{roughness:.8}));
    for(let z=4;z<75;z+=7.5){cy58(R,.72,GL-.6,'#dcdcd6',156.6,(GL-.6)/2,z,{roughness:.55},20);T3.solids.push([155.8,z-.8,1.6,1.6])}
    const LM=new THREE.MeshStandardMaterial({map:louvTex(),roughness:.45,metalness:.35});LM.userData.ds=1;
    for(let z=0;z<75;z+=4.2){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.9,CH-GL-3.2),LM);m.position.set(157.05,GL+2.4+(CH-GL-3.2)/2,z+2.1);m.rotation.y=-Math.PI/2;R.add(m);add(.25,CH-GL-3,.18,'#6b7178',157,GL+2.3+(CH-GL-3)/2,z+.05,MU)}
    glass(.06,2.1,75,156.9,GL+1.05,37.5);add(.12,.12,75,'#a8adb3',156.9,GL+2.1,37.5,MU)}

  /* ---- 8. charpente bois + puits de lumière ---- */
  {const BMt=new THREE.MeshStandardMaterial({map:woodPale(),roughness:.6});
    for(let z=2;z<=74;z+=6){const b=new THREE.Mesh(boxUV58(146,1.2,.55,8),BMt);b.position.set(90,CH-.9,z);R.add(nos(b))}
    [40,90,140].forEach(x=>{const b=new THREE.Mesh(boxUV58(.7,.8,75,8),BMt);b.position.set(x,CH-1.8,37.5);R.add(nos(b))});
    const SK=new THREE.MeshBasicMaterial({color:'#eef7ff'});for(let z=5;z<=71;z+=6){const p=new THREE.Mesh(new THREE.PlaneGeometry(140,2.6),SK);p.rotation.x=Math.PI/2;p.position.set(90,CH-.05,z);R.add(p)}}

  /* ---- 9. rangées de sièges poutre noirs le long de la façade ouest ---- */
  {const seat=(x,z,n)=>{add(.25,.18,n*1.5,'#3f3f46',x,.9,z+n*.75,MU);for(let k=0;k<n;k++){const zz=z+.75+k*1.5;add(1.25,.12,1.3,'#22252b',x+.15,1.02,zz,{roughness:.55});add(.12,1.2,1.3,'#22252b',x-.5,1.62,zz,{roughness:.55})}
      [z+.4,z+n*1.5-.4].forEach(zz=>{add(.12,.9,.12,'#52525b',x-.3,.45,zz,MU);add(.12,.9,.12,'#52525b',x+.3,.45,zz,MU);add(.9,.08,.14,'#52525b',x,.05,zz,MU)});T3.solids.push([x-.7,z,1.5,n*1.5])};
    seat(15.6,13,4);seat(15.6,20.5,4);seat(15.6,28,3);
    [[20.8,16.4],[20.8,24.4]].forEach(([x,z])=>{add(2.2,.12,1.4,'#4a3424',x,1.1,z,{roughness:.5});[[-.9,-.5],[.9,-.5],[-.9,.5],[.9,.5]].forEach(([a,b])=>add(.1,1,.1,'#52525b',x+a,.5,z+b,MU));T3.solids.push([x-1.1,z-.7,2.2,1.4])})}

  /* ---- 10. détails d'après les photos ---- */
  const dsM=(t,em)=>{const M=new THREE.MeshStandardMaterial({map:t,roughness:.6,side:THREE.DoubleSide,emissive:em?'#ffffff':'#000000',emissiveMap:em?t:null,emissiveIntensity:em||0});M.userData.ds=1;return M};
  /* bannière sur la passerelle */
  sign58(R,'BIENVENUE À L’IUT DE NANTES · COURSE EN COURS',62,GL+1.65,9.78,26,2.1,0,'#3a7cc0','#ffffff',.25,true);
  /* sas d'entrée vitré côté sud */
  {const x0=84,x1=96,z0=68.5,h=6.4,zc=(z0+75)/2,dz=75-z0;
    glass(.1,h,dz,x0,h/2,zc);glass(.1,h,dz,x1,h/2,zc);glass(4,h,.1,86,h/2,z0);glass(4,h,.1,94,h/2,z0);glass(4,h-4.4,.1,90,4.4+(h-4.4)/2,z0);
    T3.solids.push([x0-.3,z0,.6,dz],[x1-.3,z0,.6,dz],[x0,z0-.3,4,.6],[92,z0-.3,4,.6]);
    [[x0,z0],[x1,z0],[88,z0],[92,z0]].forEach(([x,z])=>add(.3,h,.3,'#3f444b',x,h/2,z,MU));add(12.6,.35,dz+.4,'#3f444b',90,h+.17,zc,MU);add(4,.25,.3,'#3f444b',90,4.4,z0,MU);
    sign58(R,'Entrée',90,h-.75,z0-.2,4.2,.8,Math.PI,'#1e5aa8','#ffffff',.35)}
  /* kakémono « Partenaire de votre réussite » + comptoir IUT (photo 1) */
  {const kak=ctex58('kak66',256,600,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#14306b');G.addColorStop(1,'#0b1c40');g.fillStyle=G;g.fillRect(0,0,w,h);
      [['#38bdf8',150],['#a3e635',112],['#f97316',78],['#e879f9',46]].forEach(([c,r])=>{g.strokeStyle=c;g.lineWidth=12;g.beginPath();g.arc(w*.5,h*.42,r,0,Math.PI*2);g.stroke()});
      g.fillStyle='#ffffff';g.font='bold 30px system-ui';g.textAlign='center';g.fillText('Partenaire',w/2,64);g.fillText('de votre réussite',w/2,100);
      g.fillStyle='#0b1c40';for(let i=0;i<14;i++){const x=20+i*16;g.beginPath();g.arc(x,h*.62,6,0,7);g.fill();g.fillRect(x-5,h*.62+6,10,26)}
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('Formations · Recherche',w/2,h*.78);g.font='bold 48px system-ui';g.fillText('iut',w/2,h*.92)});
    const x=101,z=64.5;add(3.4,.25,.8,'#9ca3af',x,.12,z,MU);const k=pl58(R,3.2,7.4,dsM(kak),x,3.95,z,Math.PI);nos(k);T3.solids.push([x-1.7,z-.4,3.4,.8]);
    cy58(R,.85,2.3,'#e8f1fb',x-3.2,1.15,z-1.2,{roughness:.4},20);cy58(R,.95,.12,'#1e3a8a',x-3.2,2.36,z-1.2,null,20);T3.solids.push([x-4.1,z-2.1,1.8,1.8]);
    const ins=ctex58('insc66',512,340,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#1f3a5f';g.fillRect(0,h-70,w,70);g.beginPath();g.arc(92,h/2-30,58,0,7);g.fill();
      g.fillStyle='#ffffff';g.beginPath();g.moveTo(60,h/2-30);g.lineTo(98,h/2-62);g.lineTo(98,h/2-44);g.lineTo(126,h/2-44);g.lineTo(126,h/2-16);g.lineTo(98,h/2-16);g.lineTo(98,h/2+2);g.fill();
      g.strokeStyle='#a3b11c';g.lineWidth=10;g.strokeRect(176,h/2-80,310,100);g.fillStyle='#ffffff';g.fillRect(200,h/2-90,262,120);g.fillStyle='#1f3a5f';g.font='bold 40px system-ui';g.textAlign='center';g.fillText('INSCRIPTIONS',331,h/2-16);
      g.fillStyle='#ffffff';g.font='bold 26px system-ui';g.fillText('UNIVERSITÉ DE NANTES',w/2,h-26)});
    cy58(R,.08,3.6,'#111827',106.5,1.8,58.5,null,8);add(1.2,.1,1.2,'#111827',106.5,.05,58.5);nos(pl58(R,3,2,dsM(ins),106.5,4.3,58.5,Math.PI*.82));T3.solids.push([105.9,57.9,1.2,1.2])}
  /* tables hautes (mange-debout) */
  [[44,55.5],[50,55.5],[56,55.5]].forEach(([x,z])=>{cy58(R,.9,.1,'#e5e7eb',x,3.05,z,{roughness:.4},24);cy58(R,.09,3,'#111827',x,1.5,z,MU,8);cy58(R,.7,.08,'#111827',x,.04,z,MU,20);T3.solids.push([x-.6,z-.6,1.2,1.2])});
  /* tables pliantes bois à pieds verts + chaises noires (photo 6) */
  {const TM=new THREE.MeshStandardMaterial({map:woodPale(),roughness:.5});[[123,44.5],[133,44.5],[123,49.5],[133,49.5]].forEach(([x,z])=>{const t=new THREE.Mesh(boxUV58(7,.12,1.6,3),TM);t.position.set(x,2.15,z);t.castShadow=t.receiveShadow=true;R.add(nos(t));
      [-3,3].forEach(a=>{const l=add(.08,2.1,1.4,'#2f8f4e',x+a,1.05,z,MU);l.rotation.x=.08});T3.solids.push([x-3.5,z-.8,7,1.6]);[-2,1.5].forEach(a=>{chair58(R,x+a,z-1.6,0,'#1f2124');chair58(R,x+a+.5,z+1.6,Math.PI,'#1f2124')})})}
  /* piste « Course en Cours » : rail alu sur pieds noirs, barrières, portique à écrans (photo 3) */
  {const x0=100,x1=140,z=27,L=x1-x0,AL={metalness:.75,roughness:.28};
    add(L,.35,1.4,'#cfd4da',(x0+x1)/2,2.2,z,AL);add(L,.12,.08,'#9aa1a9',(x0+x1)/2,2.43,z,AL);add(L,.25,.08,'#b8bec5',(x0+x1)/2,2.46,z-.66,AL);add(L,.25,.08,'#b8bec5',(x0+x1)/2,2.46,z+.66,AL);
    for(let x=x0+2;x<x1;x+=5){add(.25,2.05,.25,'#111111',x,1.02,z);add(1.6,.12,.2,'#111111',x,.06,z);add(.2,.12,1.6,'#111111',x,.06,z)}T3.solids.push([x0,z-.8,L,1.6]);
    add(.9,.4,.5,'#16a34a',x1-3,2.6,z-.3,{roughness:.4});add(.9,.4,.5,'#2563eb',x1-6,2.6,z+.3,{roughness:.4});
    const barrier=(x,zz)=>{add(4,.1,.1,'#a8adb3',x+2,2.1,zz,MU);add(4,.1,.1,'#a8adb3',x+2,.45,zz,MU);for(let k=0;k<=8;k++)add(.05,1.65,.05,'#a8adb3',x+k*.5,1.27,zz,MU);[x+.2,x+3.8].forEach(a=>{add(.1,.1,1,'#a8adb3',a,.05,zz,MU)});T3.solids.push([x,zz-.3,4,.6])};
    [100,104.2,108.4,112.6].forEach(x=>barrier(x,23.4));[106,110.2,114.4,118.6,122.8].forEach(x=>barrier(x,30.6));
    const tw=(x,zz)=>{[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([a,b])=>nos(cy58(R,.05,6.2,'#d6d9dd',x+a,3.1,zz+b,AL,6)));for(let y=.5;y<6.2;y+=.8){add(.62,.05,.05,'#d6d9dd',x,y,zz-.3,AL);add(.62,.05,.05,'#d6d9dd',x,y,zz+.3,AL);add(.05,.05,.62,'#d6d9dd',x-.3,y,zz,AL);add(.05,.05,.62,'#d6d9dd',x+.3,y,zz,AL)}T3.solids.push([x-.4,zz-.4,.8,.8])};
    tw(124,23.2);tw(124,30.8);add(.6,.6,8.2,'#d6d9dd',124,6.4,27,AL);
    [[-1,0],[1,Math.PI]].forEach(([s,ry])=>{add(.12,1.7,3,'#0b0d10',124+s*.45,4.9,27);const sc=pl58(R,2.8,1.5,new THREE.MeshStandardMaterial({color:'#0b2a4a',emissive:'#1d6fd1',emissiveIntensity:.55}),124+s*.52,4.9,27,s<0?-Math.PI/2:Math.PI/2);nos(sc)});
    add(4,.12,1.8,'#f4f4f2',116,2.1,32.6);[[-1.8,-.8],[1.8,-.8],[-1.8,.8],[1.8,.8]].forEach(([a,b])=>add(.1,2.05,.1,'#9ca3af',116+a,1.02,32.6+b,MU));add(1.2,.06,.8,'#1f2937',115.4,2.2,32.6);add(1.2,.75,.05,'#111827',115.4,2.6,32.25);add(.8,.4,.6,'#1d4ed8',117.2,2.36,32.6);T3.solids.push([114,31.7,4,1.8])}
};
})();

