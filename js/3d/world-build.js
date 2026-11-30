/* ---------- décors 3D par lieu ---------- */
const occ=m=>{m.material=Array.isArray(m.material)?m.material.map(x=>{const y=x.clone();y.transparent=true;return y}):Object.assign(m.material.clone(),{transparent:true});m.userData.occ=1;T3.occ.push(m);return m};
const solid=(R,x,z,w,d,h,c,o)=>{T3.solids.push([x,z,w,d]);const m=rbox(R,x,z,w,d,h,c,0,o);if(h>2.4&&!(o&&o.transparent))occ(m);return m};
const plat=(R,x,z,w,d,h,c)=>{T3.plats.push([x,z,w,d,h]);return rbox(R,x,z,w,d,h,c)};
const GLASS={transparent:true,opacity:.42};
function tree(R,x,z,s=1){s*=1.45;if((Math.floor(x*7+z*13))%2){tree2(R,x,z,s);return}const n0=R.children.length;setTimeout(()=>{},0);R.add(boxM(.5*s,2*s,.5*s,'#7c4a21',x,s,z));const c=new THREE.Mesh(geo('tree',()=>new THREE.ConeGeometry(1.8,3.6,9)),mat(['#2f5d2a','#3b6b2e','#2a5226'][Math.floor(x+z)%3]));c.position.set(x,3.4*s,z);c.scale.setScalar(s);c.castShadow=true;R.add(c);regFol(c);
  const c2=new THREE.Mesh(geo('tree2',()=>new THREE.ConeGeometry(1.4,2.6,9)),mat('#46773a'));c2.position.set(x,4.7*s,z);c2.scale.setScalar(s);c2.castShadow=true;R.add(c2);regFol(c2)}
function plant(R,x,z){R.add(boxM(1,1,1,'#c2410c',x,.5,z));const b=new THREE.Mesh(geo('bush',()=>new THREE.SphereGeometry(1,12,10)),mat('#22c55e'));b.position.set(x,1.7,z);b.castShadow=true;R.add(b)}
function car(R,x,z,c,rot=0){const g=new THREE.Group();g.scale.setScalar(1.3);const P={roughness:.35,metalness:.45};g.add(boxM(3.9,.75,1.85,c,0,.72,0,P));g.add(boxM(1.2,.25,1.8,c,1.25,1.15,0,P));g.add(boxM(.9,.25,1.8,c,-1.4,1.15,0,P));
  g.add(boxM(2,.72,1.66,'#1e293b',-.15,1.45,0,{roughness:.1,metalness:.6}));g.add(boxM(2.05,.12,1.7,c,-.15,1.86,0,P));
  [-1,1].forEach(a=>[-1,1].forEach(b=>{const w=new THREE.Mesh(geo('wheel2',()=>new THREE.CylinderGeometry(.4,.4,.32,14)),mat('#111827'));w.rotation.x=Math.PI/2;w.position.set(a*1.25,.4,b*.88);g.add(w);const rim=new THREE.Mesh(geo('rim',()=>new THREE.CylinderGeometry(.2,.2,.34,10)),mat('#cbd5e1',{metalness:.8,roughness:.3}));rim.rotation.x=Math.PI/2;rim.position.copy(w.position);g.add(rim)}));
  [-.6,.6].forEach(b=>{g.add(boxM(.08,.18,.4,'#fffbe6',1.96,.85,b,{emissive:'#fff7cc',emissiveIntensity:.6}));g.add(boxM(.08,.18,.4,'#ef4444',-1.96,.85,b,{emissive:'#b91c1c',emissiveIntensity:.4}))});
  g.children.forEach(c=>{c.castShadow=true});g.position.set(x,0,z);g.rotation.y=rot;R.add(g);return g;
}
function carOld(R,x,z,c,rot=0){const g=new THREE.Group();g.add(boxM(3.6,1,1.8,c,0,.7,0));g.add(boxM(2,.8,1.6,tint(c,.5),-.2,1.5,0));[-1,1].forEach(a=>[-1,1].forEach(b=>{const w=new THREE.Mesh(geo('wheel',()=>new THREE.CylinderGeometry(.38,.38,.3,12)),mat('#1f2430'));w.rotation.x=Math.PI/2;w.position.set(a*1.15,.38,b*.9);g.add(w)}));g.position.set(x,0,z);g.rotation.y=rot;R.add(g)}
function windows(R,x,z,w,h,y0,rows,c='#7dd3fc'){for(let r=0;r<rows;r++)for(let i=x+1.5;i<x+w-1.5;i+=3)R.add(boxM(1.7,1.2,.12,c,i+.85,y0+1.4+r*2.2,z+.06,{emissive:'#0c4a6e',emissiveIntensity:.25}))}
function stool(R,x,z,c){const m=new THREE.Mesh(geo('stool',()=>new THREE.CylinderGeometry(.55,.55,.9,10)),mat(c));m.position.set(x,.45,z);m.castShadow=true;R.add(m)}
function regFol(m){if(!T3.fol)T3.fol=[];m.material=m.material.clone();m.material.transparent=true;T3.fol.push(m)}

/* ---------- détails d'environnement (affiches, casiers, poubelles, vélos…) ---------- */
const POSTERS=[['TOLÉRANCES','ISO 286 · H7/g6','#1e3a8a','#facc15'],['SÉCURITÉ','Lunettes obligatoires à l’atelier','#dc2626','#fff'],['BDE GMP','Soirée jeudi · Bouffay','#7c3aed','#fde68a'],['MRC LEAGUE','Paris ouverts · salle de combat','#16181d','#f87171'],['STAGE','Novatics recrute en BUT GMP','#0f766e','#ccfbf1'],['ERASMUS','Partir en Malaisie ?','#ea580c','#fff7ed'],['SUAPS','Muscu · Lutte · Boxe','#0284c7','#e0f2fe'],['MATHS','Matrice diagonale : facile !','#334155','#a7f3d0']];
function gmpPosterTex(i){const k='pst'+i;if(T3.tex[k])return T3.tex[k];const [t,s,bg,fg]=POSTERS[i%POSTERS.length];const cv=document.createElement('canvas');cv.width=256;cv.height=352;const g=cv.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,256,352);g.fillStyle='rgba(255,255,255,.08)';for(let k2=0;k2<8;k2++){g.beginPath();g.arc(Math.random()*256,Math.random()*352,20+Math.random()*60,0,7);g.fill()}
  g.fillStyle=fg;g.font='900 38px sans-serif';g.textAlign='center';g.fillText(t,128,70);g.fillRect(40,90,176,5);g.font='700 20px sans-serif';const ws=s.split(' ');let line='',y=140;ws.forEach(w=>{if(g.measureText(line+w).width>210){g.fillText(line,128,y);line='';y+=28}line+=w+' '});g.fillText(line,128,y);
  g.strokeStyle=fg;g.lineWidth=6;g.beginPath();g.arc(128,265,48,0,7);g.stroke();g.font='900 40px sans-serif';g.fillText('GMP',128,280);return T3.tex[k]=mkTex(cv)}
function poster(R,x,z,ry,i,w=1.6){const m=new THREE.Mesh(geo('pstG'+w,()=>new THREE.PlaneGeometry(w,w*1.375)),new THREE.MeshStandardMaterial({map:gmpPosterTex(i),roughness:.7}));m.position.set(x,1.75,z);m.rotation.y=ry;R.add(m);return m}
function instBoxes(R,list,w,h,d,c,o){if(!list.length)return;const im=new THREE.InstancedMesh(geo(`b${w}_${h}_${d}`,()=>new THREE.BoxGeometry(w,h,d)),mat(c,o),list.length);const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1);
  list.forEach(([x,y,z,ry=0],i)=>{e.set(0,ry,0);q.setFromEuler(e);M4.compose(new THREE.Vector3(x,y,z),q,one);im.setMatrixAt(i,M4)});im.castShadow=true;im.receiveShadow=true;R.add(im);return im}
function instCyl(R,list,r,h,c,o){if(!list.length)return;const im=new THREE.InstancedMesh(geo(`cy${r}_${h}`,()=>new THREE.CylinderGeometry(r,r*.92,h,14)),mat(c,o),list.length);const M4=new THREE.Matrix4();list.forEach(([x,y,z],i)=>{M4.makeTranslation(x,y,z);im.setMatrixAt(i,M4)});im.castShadow=true;R.add(im);return im}
function bike(R,x,z,c){const g=new THREE.Group();[-1,1].forEach(s=>{const w=new THREE.Mesh(geo('bkw',()=>new THREE.TorusGeometry(.42,.05,6,18)),mat('#111827'));w.position.set(0,.45,s*.62);w.rotation.y=Math.PI/2;g.add(w)});
  const f=boxM(.07,.07,1.2,c,0,.78,0);f.rotation.x=.15;g.add(f);g.add(boxM(.06,.5,.06,c,0,.78,-.25));g.add(boxM(.3,.06,.12,'#16181d',0,1.06,-.3));g.add(boxM(.5,.05,.05,'#9ca3af',0,1.1,.5));g.position.set(x,0,z);R.add(g)}
function addDetails(R,id){
  if(id==='iut'){let pi=0;const ext=[],lock=[],bins=[];
    ROOMS.forEach(r=>{const top=r.y<40,dx=r.x+r.w/2,wz=top?r.y+r.h+.02:r.y-.02,ry=top?0:Math.PI;
      for(let x=r.x+2.2;x<r.x+r.w-1.5;x+=3.4){if(Math.abs(x-dx)<4.6)continue;if(top)poster(R,x,wz,ry,pi++);else lock.push([x,1.1,r.y-.35]),lock.push([x+1.05,1.1,r.y-.35])}
      ext.push([dx+3.7,.45,top?wz+.2:wz-.2]);bins.push([dx-3.8,.45,top?wz+.35:wz-.35])});
    instBoxes(R,lock,1,2.2,.6,'#64748b',{metalness:.5,roughness:.4});instCyl(R,ext,.16,.9,'#dc2626',{roughness:.35});instCyl(R,bins,.3,.9,'#16a34a',{roughness:.7});
    for(let x=6;x<96;x+=12)R.add(boxM(1.4,.06,.8,'#fef9c3',x,2.62,45,{emissive:'#fef08a',emissiveIntensity:.6}))}
  if(id==='campus'){const bins=[],boll=[],pl=[];[[72,28],[80,32],[30,16.5],[70,16.5],[90,16.5],[40,94.6],[58,94.6],[140,56]].forEach(([x,z])=>bins.push([x+2.4,.5,z]));
    for(let x=58;x<=86;x+=2.8)if(x<66||x>78)boll.push([x,.45,92.2]);for(let x=112;x<178;x+=7)boll.push([x,.45,33.2]);
    instCyl(R,bins,.35,1,'#14532d',{roughness:.7});instCyl(R,boll,.13,.9,'#374151',{metalness:.4,roughness:.5});
    for(let i=0;i<10;i+=2)bike(R,48+i*1.1,95.6,['#2563eb','#dc2626','#16a34a','#f59e0b','#7c3aed'][i/2|0]);
    [[63,96.2],[81,96.2],[60,96.2],[84,96.2]].forEach(([x,z])=>{R.add(boxM(2.2,.6,1.1,'#9ca3af',x,.3,z));const fl=new THREE.InstancedMesh(geo('flw',()=>new THREE.SphereGeometry(.14,6,4)),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8}),14);const M4=new THREE.Matrix4(),C=new THREE.Color();for(let k=0;k<14;k++){M4.makeTranslation(x+(Math.random()-.5)*1.9,.68+Math.random()*.15,z+(Math.random()-.5)*.8);fl.setMatrixAt(k,M4);fl.setColorAt(k,C.set(['#e11d48','#facc15','#f8fafc','#a855f7','#fb923c'][k%5]))}R.add(fl)});
    [[30,28],[38,40]].forEach(([x,z])=>{const g=new THREE.Group();g.add(boxM(3,.15,1.4,'#92400e',0,1,0));[-1,1].forEach(s=>g.add(boxM(3,.12,.4,'#92400e',0,.55,s*1.1)));[-1.2,1.2].forEach(a=>g.add(boxM(.12,1,.12,'#374151',a,.5,0)));g.position.set(x,0,z);R.add(g)})}
  if(id==='mrc'){const tr=new THREE.Group();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b],i,arr)=>{const [c2,d2]=arr[(i+1)%4];const len=Math.hypot(c2-a,d2-b)*9;const bar=boxM(.35,.35,len,'#27272a',(a+c2)*4.5,13,(b+d2)*4.5);bar.rotation.y=Math.atan2(c2-a,d2-b);tr.add(bar);
      const lp=boxM(1,.7,1,'#3f3f46',a*9,12.4,b*9);tr.add(lp);tr.add(boxM(.7,.08,.7,'#fff7d6',a*9,12.02,b*9,{emissive:'#fff7d6',emissiveIntensity:1.4}))});tr.position.set(RING.x,0,RING.z);R.add(tr);
    [[-1,'#dc2626'],[1,'#2563eb']].forEach(([s,c])=>{R.add(boxM(.9,.8,.9,c,RING.x+s*13.2,1.78,RING.z));instCyl(R,[[RING.x+s*13.2+.6,1.85,RING.z+.6],[RING.x+s*13.2+.75,1.85,RING.z+.3]],.09,.5,'#38bdf8',{transparent:true,opacity:.8,roughness:.1})})}
}
const BUILD3D={
  campus(R){
    CAMPUS_BLD.forEach(b=>{const S=BSTYLE[b.n]||[/Résidence/.test(b.n)?'housing':'ribbon'];if(S[4])b.ht=S[4];bldg(R,b.x,b.y,b.w,b.h,b.ht,S[1]||b.f[0],S[2]||b.f[1],S[3]||b.f[2],{noHvac:!!b.roof,st:S[0]});
      if(b.roof){const rf=new THREE.Mesh(new THREE.ConeGeometry(1,1,4,1),mat('#3f4652',{roughness:.6}));rf.scale.set(b.w*.74,6,b.h*.74);rf.rotation.y=Math.PI/4;rf.position.set(b.x+b.w/2,b.ht+3,b.y+b.h/2);rf.castShadow=true;R.add(rf);occ(rf)}});
    iutComplex(R);campusProps(R);
    rbox(R,68.5,97.4,7,.6,5.6,'#0f2742',0,{roughness:.1,metalness:.6});rbox(R,67,95.2,10,2.8,.35,'#8a2035',5.8);
    rbox(R,129,51.8,20,.3,2.4,'#dc2626',7.2);rbox(R,135,51.6,8,.5,5,'#0f2742',0,{roughness:.1,metalness:.6});
    rbox(R,163,49.8,8,.5,4,'#0f2742',0,{roughness:.1,metalness:.6});rbox(R,165,67.8,4,.3,2,'#22c55e',4,{emissive:'#16a34a',emissiveIntensity:.8});
    const cyl=new THREE.Mesh(new THREE.CylinderGeometry(9,9,14.4,28,1,false,0,Math.PI),mat('#c4b5fd'));cyl.position.set(69,7.2,64);cyl.rotation.y=Math.PI/2;cyl.scale.z=.5;cyl.castShadow=true;R.add(cyl);occ(cyl);
    for(let x=2;x<100;x+=6){if(x<26||x>62)tree(R,x,10,.75);tree(R,x+3,18.2,.75)}
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;tree(R,34+Math.cos(a)*15,36+Math.sin(a)*9,.9)}
    [[4,40],[50,26],[52,40],[90,4],[94,40],[60,40],[88,22]].forEach(([x,z])=>tree(R,x,z,1.2));
    [[60,22],[70,36],[82,24],[92,34]].forEach(([x,z])=>tree(R,x,z,1));bench(R,72,28);bench(R,80,32,Math.PI);
    const pond=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshStandardMaterial({color:'#2f5f72',roughness:.08,metalness:.4,transparent:true,opacity:.94}));pond.rotation.x=-Math.PI/2;pond.scale.set(10,5.5,1);pond.position.set(34,.08,36);R.add(pond);
    [[12,134,8,3],[30,140,12,4],[52,132,9,3],[70,142,14,3],[88,136,8,4]].forEach(([x,z,w,d])=>{const p=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshStandardMaterial({color:'#3a6070',roughness:.08,metalness:.35}));p.rotation.x=-Math.PI/2;p.scale.set(w,d,1);p.position.set(x,.07,z);R.add(p);
      for(let k=0;k<14;k++){const r=new THREE.Mesh(geo('reed',()=>new THREE.CylinderGeometry(.06,.1,2.4,4)),mat('#6b7f3a'));r.position.set(x+(Math.random()-.5)*w*2.4,1.2,z+(Math.random()-.5)*d*2.6);r.rotation.z=(Math.random()-.5)*.3;R.add(r)}});
    const CC=['#ef4444','#2563eb','#f8fafc','#16a34a','#facc15','#7c3aed','#0ea5e9','#f97316','#16181d','#9ca3af'];
    for(let r=0;r<3;r++)for(let i=0;i<15;i++)if((i*7+r*3)%10<7&&!(r===1&&i>=10&&i<=12))car(R,7.6+i*3.2,56+r*9,CC[(i*3+r)%10],Math.PI/2);
    for(let r=0;r<2;r++)for(let i=0;i<12;i++)if((i*5+r)%3)car(R,121.6+i*3.2,61+r*10,['#e11d48','#14b8a6','#a855f7','#f59e0b','#f8fafc'][(i+r)%5],Math.PI/2);
    car(R,60,86.6,'#16181d',-.05);car(R,24,88.6,'#dc2626',Math.PI-.05);car(R,103.4,110,'#2563eb',-Math.PI/2);car(R,150,84.6,'#f8fafc',0);car(R,180.5,50,'#0ea5e9',Math.PI/2);car(R,140,27,'#facc15',Math.PI);
    const AV=[[94,87],[70,87],[40,88],[-2,89]];for(let t=.04;t<1;t+=.08){const [lx,lz]=bez(t,AV);lamp(R,lx,lz+4.4);lamp(R,lx,lz-4.6)}
    for(let z=4;z<72;z+=10){lamp(R,109.5,z);lamp(R,99,z)}for(let x=118;x<200;x+=12)lamp(R,x,89.5);for(let x=112;x<178;x+=14)lamp(R,x,31.6);
    bench(R,30,16.5);bench(R,70,16.5);bench(R,90,16.5);bench(R,40,94.6);bench(R,58,94.6);bench(R,140,56);
    for(let i=0;i<10;i++){const r=new THREE.Mesh(geo('rack',()=>new THREE.TorusGeometry(.5,.06,6,14,Math.PI)),mat('#94a3b8',{metalness:.7,roughness:.3}));r.position.set(48+i*1.1,0,95.6);R.add(r)}
    bus(R,86,87.4,.0);rbox(R,82,90.6,8,.2,2.8,'#bfe3f5',0,GLASS);rbox(R,81.6,90,8.8,1.6,.2,'#16a34a',2.9);
    const fence=(x,z,w,d)=>{[[x,z,w,.15],[x,z+d,w,.15],[x,z,.15,d],[x+w,z,.15,d]].forEach(([a,b,c,e])=>rbox(R,a,b,c,e,2.2,'#f59e0b',0,{transparent:true,opacity:.75}))};fence(140,122,52,26);
    rbox(R,146,128,30,14,1.2,'#9ca3af');for(let k=0;k<6;k++)rbox(R,148+k*5,130,.6,.6,4,'#64748b',1.2);
    const cr=new THREE.Group();for(let k=0;k<9;k++)cr.add(boxM(1.2,3,1.2,'#facc15',0,1.5+k*3,0));cr.add(boxM(30,1,1,'#facc15',8,27.5,0));cr.add(boxM(4,2,2,'#475569',-6,26,0));cr.add(boxM(.1,10,.1,'#1f2937',18,22,0));cr.position.set(184,0,132);cr.rotation.y=.6;R.add(cr);
    rbox(R,182,140,8,4,3,'#e5e7eb');rbox(R,164,144,10,3,3,'#e5e7eb');
    [[116,120],[112,140],[118,60],[112,52],[114,40],[188,40],[190,60],[188,100],[194,118],[136,100],[158,100],[178,120],[46,128],[96,124],[96,112],[8,122]].forEach(([x,z])=>tree(R,x,z,1.1));
    T3.traffic=[];const TR=[[[[94,85.6],[70,85.6],[40,86.6],[-2,87.6]],7],[[[-2,90.4],[40,89.4],[70,88.4],[94,88.4]],8],[[[102.6,76],[102.6,55],[102.6,30],[103.6,-2]],9],[[[106.4,-2],[105.4,30],[105.4,55],[105.4,76]],7.5],[[[114,84.6],[140,84.6],[170,83.6],[202,82.6]],9],[[[202,85.4],[170,86.4],[140,87.4],[114,87.4]],8]];
    TR.forEach(([pts,sp],i)=>{const g=car(R,pts[0][0],pts[0][1],['#e11d48','#f8fafc','#2563eb','#16181d','#facc15','#64748b'][i],0);T3.traffic.push({g,pts,u:Math.random(),sp})});
    const fo=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3,.8,20),mat('#cbd5e1'));fo.position.set(104,.4,86);R.add(fo);R.add(boxM(.8,6,.8,'#7c3aed',104,3,86));
  },
  iut(R){
    ROOMS.forEach(r=>{const t=.5,h=2.6,wc=tint(r.c,.62),top=r.y<40,dx=r.x+r.w/2;
      const seg=(x,z,w,d)=>{solid(R,x,z,w,d,h,wc);rbox(R,x,z,w,d,.3,r.c,h)};
      const edge=(z,gap)=>{if(gap){seg(r.x,z,dx-3-r.x,t);seg(dx+3,z,r.x+r.w-dx-3,t)}else seg(r.x,z,r.w,t)};
      edge(r.y,!top);edge(r.y+r.h-t,top);seg(r.x,r.y,t,r.h);seg(r.x+r.w-t,r.y,t,r.h)});
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=4+i*6,z=10+j*8;rbox(R,x,z,4,2.4,1.1,'#475569');rbox(R,x+.8,z+.2,2.4,.3,1.4,'#38bdf8',1.1)}
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)rbox(R,52+i*6,12+j*7,5,3,1.1,'#d6b98c');
    for(let j=0;j<5;j++)rbox(R,74,11.2+j*5,22,1.6,.8+j*.25,'#8b5cf6');
    rbox(R,76,3,18,.3,3.6,'#ffffff',1);rbox(R,34,12,10,5,1.1,'#78350f');rbox(R,32,3,14,.3,3.4,'#fde68a',.8);
    rbox(R,66,54,10,3,1,'#94a3b8');rbox(R,84,60,10,3,1.2,'#d97706');
    [[3,41],[97,41],[3,49],[97,49],[30,41]].forEach(([x,z])=>plant(R,x,z));
  },
  hall(R){
    solid(R,0,0,11,35,5.5,'#b9583f');solid(R,0,45,11,30,5.5,'#b9583f');rbox(R,0,35,11,10,.6,'#9a4632',4.9);
    solid(R,169,0,11,35,6.5,'#a1a1aa');solid(R,169,45,11,30,6.5,'#a1a1aa');rbox(R,169,35,11,10,.8,'#71717a',5.7);
    rbox(R,14,0,118,1.2,5,'#bfe3f5',0,GLASS);rbox(R,144,0,22,1.2,5,'#bfe3f5',0,GLASS);for(let x=14;x<=166;x+=6)if(x<132||x>144)rbox(R,x,0,.3,1.4,5.2,'#e2e8f0');
    rbox(R,14,0,152,1.4,.3,'#e2e8f0',5.2);rbox(R,132,0,.4,1.6,5.4,'#f26b1d');rbox(R,144,0,.4,1.6,5.4,'#f26b1d');rbox(R,132,0,12.4,1.6,.5,'#f26b1d',5);
    for(let i=0;i<6;i++)plat(R,78,8+i*2,24,2,(6-i)*.45,i%2?'#d6d3d1':'#e7e5e4');rbox(R,77.5,8,.5,12,3.4,'#d97706');rbox(R,102,8,.5,12,3.4,'#d97706');
    solid(R,98,34,20,5,1.5,'#1e3a8a');rbox(R,98,34,20,.5,.2,'#93c5fd',1.5);
    [[30,30],[60,40],[86,48],[120,30],[150,24],[46,52]].forEach(([x,z])=>{const t=new THREE.Mesh(geo('rtab',()=>new THREE.CylinderGeometry(2,2,.2,20)),mat('#18181b'));t.position.set(x,1.2,z);t.castShadow=true;R.add(t);R.add(boxM(.3,1.2,.3,'#52525b',x,.6,z));stool(R,x-3,z,'#f26b1d');stool(R,x+3,z,'#0d9488')});
    [[20,12],[70,12],[110,12],[160,30],[20,70],[160,70],[64,70]].forEach(([x,z])=>plant(R,x,z));
    rbox(R,20,60,16,4,.9,'#f26b1d');rbox(R,38,60,16,4,.9,'#0d9488');rbox(R,28,66,12,3,.6,'#a16207');
    plat(R,114,58,44,12,.3,'#ffffff');
    [[147,12,'#64748b'],[152,12,'#22c55e'],[157,12,'#facc15']].forEach(([x,z,c])=>rbox(R,x,z,4,3,2.2,c));
  },
  atelier(R){
    solid(R,40,4,7,26,9,'#3b82f6');for(let i=1;i<6;i++)rbox(R,40,4,7.1,.2,.3,'#1e3a8a',i*1.6);
    rbox(R,54,44,40,3,1.1,'#facc15');rbox(R,54,20,16,3,1.1,'#facc15');for(let i=0;i<10;i++)rbox(R,55+i*4,44,.3,3,1.3,'#a16207');
    const fence=(x,z,w,d)=>{rbox(R,x,z,w,.2,1.6,'#94a3b8',0,GLASS);rbox(R,x,z+d,w,.2,1.6,'#94a3b8',0,GLASS);rbox(R,x,z,.2,d,1.6,'#94a3b8',0,GLASS);rbox(R,x+w,z,.2,d,1.6,'#94a3b8',0,GLASS)};
    fence(70,8,26,22);fence(72,50,12,14);
    [[20,46],[30,46],[20,52]].forEach(([x,z])=>rbox(R,x,z,8,4,1.1,'#f8fafc'));
  },
  ru(R){
    solid(R,10,4,80,9.5,1.5,'#cbd5e1');rbox(R,10,12.6,80,.2,1.4,'#e0f2fe',1.5,GLASS);
    for(let i=0;i<8;i++)rbox(R,13+i*9.5,6,7,5,.3,['#fde68a','#bbf7d0','#fecaca','#bfdbfe'][i%4],1.5);
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=14+c*16,z=28+r*12;rbox(R,x,z,10,5,1.1,'#d6b98c');[[x+2,z-1.4],[x+8,z-1.4],[x+2,z+6.4],[x+8,z+6.4]].forEach(([a,b])=>stool(R,a,b,'#b91c1c'));if((r+c)%2)rbox(R,x+3,z+1,4,3,.2,'#ffffff',1.1)}
    solid(R,78,32,14,5,1.3,'#475569');rbox(R,80,32.5,5,2,.6,'#22c55e',1.3);
    rbox(R,34,68,18,5,1.5,'#64748b');rbox(R,0,24,1.5,34,5,'#bfe3f5',0,GLASS);
  },
  mrc(R){
    plat(R,32,16,36,28,1.38,'#16181d');
    octagon(R);
    for(let r=0;r<3;r++){rbox(R,4,14+r*6,22,2.5,.6+r*.5,'#3f3f46');rbox(R,74,14+r*6,22,2.5,.6+r*.5,'#3f3f46')}
    [[40,30],[60,30]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(9,14,24,1,true),new THREE.MeshBasicMaterial({color:0xfff7cc,transparent:true,opacity:.08,depthWrite:false}));c.position.set(x,9,z);R.add(c)});
    const ban=new THREE.Mesh(new THREE.PlaneGeometry(26,7),new THREE.MeshBasicMaterial({color:0xffffff}));ban.position.set(50,6,1.4);ban.material.map=posterTex2('MRC LEAGUE','#dc2626');R.add(ban);
    rbox(R,0,0,100,1.2,9,'#1c1825');solid(R,74,48,12,3,1.3,'#16181d');rbox(R,74,48,12,.2,.5,'#facc15',1.3);
    const L1=new THREE.PointLight(0xfff1d6,.28,70);L1.position.set(50,14,30);R.add(L1);
    T3.recTex=[22,78].map(x=>{const cv=document.createElement('canvas');cv.width=1024;cv.height=560;const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const b=new THREE.Mesh(new THREE.PlaneGeometry(18,9.8),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));b.position.set(x,6.2,1.32);R.add(b);
      rbox(R,x-9.4,1.18,18.8,.12,10.6,'#facc15',.9);return t});drawRecords();
    {const L=new THREE.SpotLight(0xffffff,0,40,.32,.6,1.4);L.position.set(20,16,60);L.target.position.set(20,0,60);R.add(L);R.add(L.target);T3.entL=L}
    T3.rimL=[[0xff4d4d,-1],[0x4d8bff,1]].map(([col,s])=>{const L=new THREE.SpotLight(col,0,40,.5,.8,1.5);L.position.set(RING.x+s*14,11,RING.z+s*6);L.target.position.set(RING.x,2.5,RING.z);R.add(L);R.add(L.target);return L});
  },
  cachee(R){
    rbox(R,0,0,100,1.5,9,'#2e1065');[0,98.5].forEach(x=>rbox(R,x,0,1.5,75,9,'#2e1065'));
    const led=(x,z,w,d,c)=>{const b=new THREE.Mesh(geo(`led${w}_${d}`,()=>new THREE.BoxGeometry(w,.2,d)),new THREE.MeshBasicMaterial({color:c}));b.position.set(x+w/2,8.8,z+d/2);R.add(b)};
    led(0,1.4,100,.3,'#22d3ee');led(1.4,0,.3,75,'#f472b6');led(98.3,0,.3,75,'#a855f7');
    [12,30,70,88].forEach((x,i)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(10,14),new THREE.MeshBasicMaterial({color:0xffffff}));p.position.set(x,5.5,1.6);R.add(p);
      p.material.map=posterTex(['TYSMA BOY','TYSMA BOY','WORLD TOUR','N°1'][i],['#f472b6','#22d3ee','#a855f7','#facc15'][i]);p.material.needsUpdate=true});
    solid(R,34,20,32,5,2.4,'#18181b');rbox(R,34,20,32,.2,.3,'#a855f7',2.4);
    [[40,0],[50,0],[60,0]].forEach(([x],i)=>{const scr=new THREE.Mesh(new THREE.PlaneGeometry(9,5.2),new THREE.MeshBasicMaterial({color:0xffffff}));scr.position.set(x,5.4,21.4);scr.rotation.y=(i-1)*-.25;R.add(scr);scr.material.map=gameTex(i);scr.material.needsUpdate=true;R.add(boxM(9.4,5.6,.4,'#0f0f14',x,5.4,21.1));});
    R.add(boxM(.6,2.6,.6,'#27272a',50,3.6,21.6));
    const ch=new THREE.Group();ch.add(boxM(3.2,.6,3.2,'#dc2626',0,1.6,0));ch.add(boxM(3.2,4,.6,'#dc2626',0,3.6,1.4));ch.add(boxM(1.2,1.2,.62,'#16181d',0,5,1.45));ch.add(boxM(.4,1.3,.4,'#27272a',0,.65,0));ch.position.set(50,0,35);R.add(ch);{const bt=new THREE.Group();bt.add(boxM(.01,.01,.01,'#000',0,0,0));const b1=new THREE.Mesh(geo('pb1',()=>new THREE.CylinderGeometry(.45,.45,1.6,14)),mat('#eab308',{transparent:true,opacity:.85,roughness:.1}));b1.position.y=.8;bt.add(b1);const b2=new THREE.Mesh(geo('pb2',()=>new THREE.CylinderGeometry(.2,.35,.5,12)),mat('#eab308',{transparent:true,opacity:.85,roughness:.1}));b2.position.y=1.85;bt.add(b2);bt.add(boxM(.42,.22,.42,'#2563eb',0,2.2,0));bt.position.set(54.5,0,36);R.add(bt)}
    const bb=new THREE.Mesh(new THREE.SphereGeometry(3,16,12),mat('#7c3aed'));bb.scale.set(1,.55,1);bb.position.set(18,1.4,58);bb.castShadow=true;R.add(bb);
    rbox(R,80,56,5,5,4,'#e5e7eb');rbox(R,80,61,5,.1,3.2,'#94a3b8',.4);
    rbox(R,62,48,6,6,.4,'#f59e0b');rbox(R,62.2,48.2,5.6,.1,5.6,'#fde68a',.4);
    [[70,24],[72,24.5],[30,24]].forEach(([x,z])=>{const c=new THREE.Mesh(geo('can',()=>new THREE.CylinderGeometry(.35,.35,1,10)),mat('#2563eb'));c.position.set(x,2.9,z);R.add(c)});
    const L1=new THREE.PointLight(0xa855f7,.8,60);L1.position.set(50,7,30);R.add(L1);
  },
  bk(R){
    solid(R,10,4,70,10,1.6,'#7c2d12');rbox(R,10,4,70,.6,.4,'#dc2626',1.6);for(let i=0;i<4;i++)rbox(R,14+i*17,0,14,.4,2.4,'#16181d',2.6);
    for(let i=0;i<4;i++)rbox(R,15+i*17,.45,12,.1,1.6,'#facc15',3);
    [[4,26],[4,32],[4,38]].forEach(([x,z])=>{rbox(R,x,z,5,1,3.2,'#16181d');rbox(R,x+.6,z+1,3.8,.1,2.2,'#ef4444',.8)});
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=56+c*14,z=30+r*12;rbox(R,x,z,9,5,1.1,'#dc2626');rbox(R,x,z-2.4,9,1.6,.8,'#f59e0b');rbox(R,x,z+5.8,9,1.6,.8,'#f59e0b')}
    car(R,6,66,'#f8fafc',Math.PI/2);car(R,30,66,'#16a34a',Math.PI/2);
  },
  bourg(R){
    solid(R,0,0,30,12,7,'#f5f5f4');rbox(R,-.3,-.3,30.6,12.6,.6,'#334155',7);rbox(R,13,11.9,4,.3,3,'#1e3a8a');for(let i=2;i<28;i+=4)rbox(R,i,11.95,2,.1,1.8,'#7dd3fc',3.5);
    rbox(R,12,6,6,6,1.2,'#1e3a8a',7);
    solid(R,36,0,22,12,6,'#fde68a');rbox(R,35.5,11.5,23,2,.3,'#dc2626',3.2);rbox(R,40,11.95,14,.1,2,'#bfe3f5',.4);
    solid(R,64,0,20,12,6,'#bfdbfe');rbox(R,63.5,11.5,21,2,.3,'#2563eb',3.2);
    solid(R,88,30,12,16,5,'#bbf7d0');rbox(R,87.9,36,.1,4,4,'#22c55e',.5);
    const f=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.8,32),mat('#a8a29e'));f.position.set(50,.4,38);f.receiveShadow=true;R.add(f);T3.plats.push([42,30,16,16,.8]);
    const w=new THREE.Mesh(new THREE.CylinderGeometry(8,8,.2,32),mat('#38bdf8',{transparent:true,opacity:.85}));w.position.set(50,.85,38);R.add(w);R.add(boxM(1.2,3,1.2,'#e2e8f0',50,2,38));
    [[20,26],[80,24],[20,56],[84,56]].forEach(([x,z])=>tree(R,x,z,1));rbox(R,24,46,8,2,.9,'#78350f');
    car(R,40,68,'#ef4444',0);car(R,70,69,'#f8fafc',Math.PI);
  },
  guinguette(R){
    const wat=new THREE.Mesh(new THREE.PlaneGeometry(40,75),mat('#3b82f6',{transparent:true,opacity:.0}));
    solid(R,40,8,26,14,4.5,'#c08457');rbox(R,39,7,28,16,.5,'#7c2d12',4.5);rbox(R,40,21.9,26,.2,2,'#fde68a',1.2);
    for(let r=0;r<4;r++)for(let i=0;i<9;i++){const b=new THREE.Mesh(geo('vine',()=>new THREE.SphereGeometry(.9,8,6)),mat('#4d7c0f'));b.position.set(73+i*3,.8,6+r*6);b.castShadow=true;R.add(b)}
    for(let i=0;i<9;i++){const b=new THREE.Mesh(geo('bulb',()=>new THREE.SphereGeometry(.4,8,6)),new THREE.MeshBasicMaterial({color:0xfde047}));b.position.set(36+i*5,4.2+Math.sin(i)*.3,30);R.add(b)}
    [34,78].forEach(x=>rbox(R,x,29.7,.4,.6,4.6,'#78350f'));
    for(let i=0;i<4;i++){rbox(R,36+i*10,30,6,3,1.1,'#a16207');}
    plat(R,46,40,18,10,.8,'#78350f');rbox(R,46,40,18,.5,3,'#be185d',.8);
    rbox(R,12,40,16,3,.4,'#a16207');[[14,44],[20,45],[25,44]].forEach(([x,z],i)=>{const k=boxM(4,.6,1.2,['#ef4444','#facc15','#22c55e'][i],x,.3,z);k.rotation.y=.3;R.add(k)});
    [[30,20],[34,64],[66,40]].forEach(([x,z])=>tree(R,x,z,1.2));
    for(let i=0;i<3;i++){const t=boxM(3,.4,1.6,['#f97316','#0ea5e9','#e11d48'][i],62+i*5,.6,34);R.add(t)}
    car(R,64,68,'#1e3a8a',0);rbox(R,63.5,67.3,1,1,.4,'#3b82f6',2.2);
  },
  tournoi(R){
    rbox(R,30,1,40,1,6,'#ffffff');rbox(R,30,.9,40,.2,6.4,'#16181d');
    TOUR.forEach((t,i)=>rbox(R,32+i*13,2.05,10,.1,1.4,t.c,3.5));rbox(R,32+39-.5,2.05,1,.1,1,'#f26b1d',3.5);
    for(let i=0;i<4;i++)plat(R,0,18+i*4,12-i,4,.6*(i+1),i%2?'#475569':'#64748b');for(let i=0;i<4;i++)plat(R,88+i,18+i*4,12-i,4,.6*(i+1),i%2?'#475569':'#64748b');
    TOUR.forEach((t,i)=>{rbox(R,25+i*20,36,10,4,1.1,'#ffffff');rbox(R,25.2+i*20,36.2,9.6,3.6,.1,'#16a34a',1.1)});
    rbox(R,76,24,10,3,1.3,'#f59e0b');
    [['#16a34a',10],['#2563eb',30],['#dc2626',50],['#f26b1d',70]].forEach(([c,x])=>rbox(R,x,74,12,.4,5,c,1));
  },
  store(R){
    ['#16a34a','#f59e0b','#2563eb','#78716c','#7c3aed'].forEach((c,i)=>{const x=6+i*18;[x,x+7].forEach(xx=>{solid(R,xx,8,5,34,3.4,tint(c,.15));for(let k=1;k<4;k++)rbox(R,xx-.15,8,5.3,34,.18,tint(c,.6),k*.85)})});
    for(let i=0;i<3;i++){solid(R,62+i*10,56,7,4,1.2,'#475569');rbox(R,63+i*10,56.5,1,1,1.4,'#22c55e',1.2)}
    rbox(R,0,50,12,4,1,'#fde68a');rbox(R,34,50,12,4,1.4,'#1d4ed8');rbox(R,88,30,10,4,1.2,'#fde047');rbox(R,56,45,9,4,1.6,'#dc2626');
    [[8,62],[30,66],[50,62]].forEach(([x,z])=>{rbox(R,x,z,6,4,1.6,'#94a3b8',.4,GLASS);rbox(R,x,z,6,4,.2,'#64748b',.4)});
  },
  food(R){
    ['#ef4444','#f59e0b','#3b82f6','#22c55e'].forEach((c,i)=>{const x=3+i*24;solid(R,x,2,22,10,3,'#fafaf9');rbox(R,x-.5,11.5,23,2.5,.4,c,3.6);rbox(R,x,12,22,.4,1.3,c,0)});
    for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=10+c*22,z=44+r*12;rbox(R,x,z,12,5,1.1,'#a16207');stool(R,x+2,z-1.4,'#f59e0b');stool(R,x+10,z+6.4,'#f59e0b')}
    for(let i=0;i<10;i++){const b=new THREE.Mesh(geo('bulb',()=>new THREE.SphereGeometry(.4,8,6)),new THREE.MeshBasicMaterial({color:0xfde047}));b.position.set(6+i*10,5,20);R.add(b)}
  },
  theatre(R){
    plat(R,10,4,80,22,1.2,'#78350f');rbox(R,10,3,80,1,8,'#991b1b');rbox(R,8,4,4,22,8,'#b91c1c');rbox(R,88,4,4,22,8,'#b91c1c');
    for(let r=0;r<5;r++)for(let c=0;c<12;c++){const x=12+c*6.5,z=34+r*7;rbox(R,x,z,5,4,.8,'#7f1d1d');rbox(R,x,z,5,.8,1.8,'#991b1b')}
    [30,50,70].forEach(x=>{const c=new THREE.Mesh(new THREE.ConeGeometry(5,10,20,1,true),new THREE.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:.13,depthWrite:false}));c.position.set(x,6,15);R.add(c)});
  },
};

function octagon(R){const cx=50,cz=30,r=12.3;T3.cageNet=[];
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.1,8),new THREE.MeshStandardMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#5f646c';g.fillRect(0,0,512,512);
    g.strokeStyle='rgba(0,0,0,.05)';for(let i=0;i<60;i++){g.beginPath();g.arc(Math.random()*512,Math.random()*512,Math.random()*40,0,7);g.stroke()}g.translate(256,256);g.fillStyle='rgba(220,38,38,.85)';g.font='900 120px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('MRC',0,-20);g.font='800 42px Arial';g.fillStyle='rgba(22,24,29,.8)';g.fillText('LEAGUE · GMP',0,70);
    g.strokeStyle='rgba(22,24,29,.35)';g.lineWidth=6;g.beginPath();g.arc(0,0,200,0,7);g.stroke();return new THREE.CanvasTexture(c)})(),roughness:.85}));if(fl.material.map){fl.material.map.encoding=THREE.sRGBEncoding;fl.material.map.needsUpdate=true};fl.rotation.y=Math.PI/8;fl.position.set(cx,1.35,cz);fl.receiveShadow=true;R.add(fl);
  const net=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.strokeStyle='rgba(30,30,30,.9)';g.lineWidth=2.2;g.beginPath();g.moveTo(0,32);g.lineTo(32,0);g.lineTo(64,32);g.lineTo(32,64);g.closePath();g.stroke();const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,7);return t})();
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8,a2=(i+1)/8*Math.PI*2+Math.PI/8;const x1=cx+Math.cos(a)*r,z1=cz+Math.sin(a)*r,x2=cx+Math.cos(a2)*r,z2=cz+Math.sin(a2)*r;
    const p=new THREE.Mesh(geo('opost',()=>new THREE.CylinderGeometry(.22,.22,5.4,10)),mat('#111827',{metalness:.6,roughness:.35}));p.position.set(x1,1.4+2.7,z1);p.castShadow=true;R.add(p);
    const pad=new THREE.Mesh(geo('opad',()=>new THREE.CylinderGeometry(.42,.42,4,10)),mat(i%2?'#dc2626':'#16181d',{roughness:.6}));pad.position.set(x1,1.4+2.1,z1);R.add(pad);
    const L=Math.hypot(x2-x1,z2-z1);const pn=new THREE.Mesh(new THREE.PlaneGeometry(L,4.6),new THREE.MeshStandardMaterial({map:net,transparent:true,side:THREE.DoubleSide,depthWrite:false,metalness:.5,roughness:.4}));pn.position.set((x1+x2)/2,1.4+2.7,(z1+z2)/2);pn.rotation.y=-Math.atan2(z2-z1,x2-x1);const door=i===0||i===2;if(door){pn.scale.y=.22;pn.position.y=1.4+5.05-.5}R.add(pn);T3.cageNet.push({m:pn,x:pn.position.x,z:pn.position.z,y:pn.position.y,nx:Math.cos((i+1)*Math.PI/4),nz:Math.sin((i+1)*Math.PI/4),a:0,v:0,door});
    const top=new THREE.Mesh(geo('otop'+L.toFixed(1),()=>new THREE.BoxGeometry(L,.22,.22)),mat('#111827',{metalness:.6}));top.position.set((x1+x2)/2,1.4+5.05,(z1+z2)/2);top.rotation.y=-Math.atan2(z2-z1,x2-x1);R.add(top);
    if(i!==0&&i!==2){const bot=new THREE.Mesh(geo('obot'+L.toFixed(1),()=>new THREE.BoxGeometry(L,.6,.3)),mat('#16181d',{roughness:.5}));bot.position.set((x1+x2)/2,1.4+.3,(z1+z2)/2);bot.rotation.y=-Math.atan2(z2-z1,x2-x1);R.add(bot)}}
  [[cx,cz,18]].forEach(([x,z])=>{const sp=new THREE.SpotLight(0xffe6cc,.5,60,.55,.7,1.4);sp.position.set(x,24,z+4);sp.target.position.set(x,1.4,z);sp.castShadow=false;R.add(sp);R.add(sp.target)})}
function posterTex(t,c){const k='p:'+t+c;if(T3.tex[k])return T3.tex[k];const cv=document.createElement('canvas');cv.width=256;cv.height=358;const g=cv.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,358);gr.addColorStop(0,c);gr.addColorStop(1,'#1e1036');g.fillStyle=gr;g.fillRect(0,0,256,358);
  g.fillStyle='rgba(255,255,255,.15)';for(let i=0;i<12;i++){g.beginPath();g.arc(Math.random()*256,Math.random()*250,Math.random()*30+5,0,7);g.fill()}
  g.fillStyle='#f6d3b3';g.beginPath();g.arc(128,130,52,0,7);g.fill();g.fillStyle='#2a1c13';g.beginPath();g.arc(128,110,54,Math.PI,0);g.fill();
  g.fillStyle='#16181d';g.fillRect(88,120,80,16);g.fillStyle='#0ea5e9';g.fillRect(80,186,96,60);
  g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(t,128,295);g.font='bold 22px sans-serif';g.fillStyle='#facc15';g.fillText('★ ★ ★',128,330);
  return T3.tex[k]=mkTex(cv)}
function gameTex(i){const k='g:'+i;if(T3.tex[k])return T3.tex[k];const cv=document.createElement('canvas');cv.width=320;cv.height=184;const g=cv.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,120);sky.addColorStop(0,['#f97316','#7c3aed','#0ea5e9'][i]);sky.addColorStop(1,'#fde68a');g.fillStyle=sky;g.fillRect(0,0,320,184);
  for(let b=0;b<12;b++){g.fillStyle=b%2?'#1f2937':'#374151';const h=40+((b*37+i*11)%70);g.fillRect(b*28,120-h,24,h);g.fillStyle='#fde047';for(let w=0;w<4;w++)g.fillRect(b*28+5,128-h+w*14,4,6)}
  g.fillStyle='#4b5563';g.fillRect(0,120,320,64);g.strokeStyle='#fff';g.setLineDash([16,12]);g.lineWidth=3;g.beginPath();g.moveTo(0,152);g.lineTo(320,152);g.stroke();
  g.fillStyle='#dc2626';g.fillRect(130,134,52,16);g.fillStyle='#111';g.fillRect(138,148,10,8);g.fillRect(166,148,10,8);
  g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(32,152,24,0,7);g.fill();g.fillStyle='#facc15';g.font='bold 18px sans-serif';g.fillText('★★★',248,26);g.fillStyle='#22c55e';g.fillText('$ 1 337',236,48);
  return T3.tex[k]=mkTex(cv)}
function posterTex2(t,c){const k='b:'+t;if(T3.tex[k])return T3.tex[k];const cv=document.createElement('canvas');cv.width=512;cv.height=138;const g=cv.getContext('2d');
  const gr=g.createLinearGradient(0,0,512,0);gr.addColorStop(0,c);gr.addColorStop(1,'#1e3a8a');g.fillStyle=gr;g.fillRect(0,0,512,138);g.fillStyle='#fff';g.font='900 72px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,72);
  g.fillStyle='#facc15';g.font='bold 22px sans-serif';g.fillText('🥊  MMA AMICAL · PARIS OUVERTS  🥊',256,122);return T3.tex[k]=mkTex(cv)}
function megane3D(B){B.scale.setScalar(1.25);const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};
  A(6.4,1.3,2.9,'#1d4ed8',0,1.05,0);A(3.6,1.1,2.6,'#1e40af',-.3,2.2,0);A(3.4,.9,2.7,'#bfe3f5',-.3,2.2,0,{transparent:true,opacity:.75});
  [-1,1].forEach(a=>[-1,1].forEach(b=>{const w=new THREE.Mesh(geo('mwheel',()=>new THREE.CylinderGeometry(.62,.62,.45,16)),mat('#1f2430'));w.rotation.x=Math.PI/2;w.position.set(a*2.05,.62,b*1.4);w.castShadow=true;B.add(w)}));
  A(.15,.4,.6,'#fde047',3.22,1.2,.9);A(.15,.4,.6,'#fde047',3.22,1.2,-.9);A(.15,.35,.5,'#ef4444',-3.22,1.25,.95);A(.15,.35,.5,'#ef4444',-3.22,1.25,-.95);A(1.2,.06,.4,'#f8fafc',3.2,.9,0);
  B.rotation.y=Math.PI/2;B.children.forEach(m=>{m.castShadow=true})}
function machine3D(B,id){
  const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};
  if(id==='bellotti'){A(9,.8,5,'#94a3b8',0,.4,0);[-1,1].forEach(s=>A(1,5,1.2,'#f26b1d',s*4.2,2.9,-1.6));A(9.6,1,1.4,'#f26b1d',0,5.6,-1.6);A(1.4,1.6,1.4,'#e2e8f0',0,4.7,-1);A(.4,1.2,.4,'#64748b',0,3.5,-1);
    const pz=A(2.2,.4,1.6,'#fcd5b5',0,1,-.2);A(1.2,1.2,1.2,'#1e293b',4.6,1.4,1.5)}
  else if(id==='imp3d'){A(6,.5,6,'#334155',0,.25,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>A(.35,6,.35,'#e2e8f0',a*2.8,3.2,b*2.8));A(6,.4,.4,'#e2e8f0',0,6.2,-2.8);A(6,.4,.4,'#e2e8f0',0,6.2,2.8);
    A(1,.8,1,'#f26b1d',0,5.6,0);for(let i=0;i<5;i++)A(2.6-i*.3,.5,2.6-i*.3,`hsl(${20+i*14},90%,55%)`,0,.75+i*.5,0)}
  else{const lathe=id==='tourcn',conv=id==='fraiseuse';const bc=conv?'#0ea5e9':'#f1f5f9';
    A(8,4.6,5,bc,0,2.3,0);A(conv?3:5,2.4,.15,'#7dd3fc',-.8,2.9,2.55,{transparent:true,opacity:.7});A(2,4.8,5.2,conv?'#0369a1':'#f26b1d',3.2,2.4,0);
    A(1.2,.9,.2,'#1e293b',3.2,3.4,2.65);A(.8,.5,.1,'#22c55e',3.2,3.4,2.76);A(8.2,.5,5.2,'#334155',0,4.85,0);
    if(lathe){A(3,.5,.5,'#94a3b8',-.8,2.6,1.6)}else if(conv){const w=new THREE.Mesh(new THREE.TorusGeometry(.5,.08,6,16),mat('#e2e8f0'));w.position.set(-3,1.6,2.7);B.add(w)}else{A(1,1,1,'#facc15',-.8,3.6,1.2)}}
  B.children.forEach(m=>{m.castShadow=true;m.receiveShadow=true});
}
/* ---------- construction d'un lieu ---------- */
function fpRoom(R,W,H,bg,id){const CH=id==='tournoi'||id==='theatre'||id==='mrc'?16:10.5;T3.CH=CH;
  const dark=id==='mrc'||id==='cachee'||id==='theatre';
  const wall=new THREE.MeshStandardMaterial({color:dark?tint(bg,.12):new THREE.Color(bg).lerp(new THREE.Color('#e4dfd6'),.88),roughness:.92,map:plasterTex()});
  const base=new THREE.MeshStandardMaterial({color:dark?'#0b0b10':'#3f3f46',roughness:.8});
  const ceil=new THREE.MeshStandardMaterial({color:dark?'#111018':'#e7e5e0',roughness:1,side:THREE.DoubleSide});
  [[W/2,-1.2,W+2.4,.4],[W/2,H+1.2,W+2.4,.4],[-1.2,H/2,.4,H+2.4],[W+1.2,H/2,.4,H+2.4]].forEach(([x,z,w,d])=>{const mw=new THREE.Mesh(new THREE.BoxGeometry(w,CH,d),wall);mw.position.set(x,CH/2,z);mw.receiveShadow=true;R.add(mw);
    const sk=new THREE.Mesh(new THREE.BoxGeometry(w+.02,.5,d+.08),base);sk.position.set(x,.25,z);R.add(sk)});
  const c=new THREE.Mesh(new THREE.PlaneGeometry(W+3,H+3),ceil);c.rotation.x=Math.PI/2;c.position.set(W/2,CH,H/2);R.add(c);
  const pm=new THREE.MeshBasicMaterial({color:dark?'#7c3aed':'#fffbeb'});const pg=new THREE.BoxGeometry(5,.12,1.4);const nx=Math.max(1,Math.round(W/18)),nz=Math.max(1,Math.round(H/16));
  const inst=new THREE.InstancedMesh(pg,pm,nx*nz);const o=new THREE.Object3D();let k=0;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){o.position.set((i+.5)*W/nx,CH-.08,(j+.5)*H/nz);o.updateMatrix();inst.setMatrixAt(k++,o.matrix)}R.add(inst);
  if(!dark){const h=new THREE.PointLight(0xfff4e0,.35,Math.max(W,H)*1.2);h.position.set(W/2,CH-1,H/2);R.add(h)}}
/* ---- mobilier urbain devant les façades ---- */
function campusProps(R){const P=(k)=>{const g=new THREE.Group();
  if(k===0){const s=boxM(3,.14,.9,'#7c5a3c',0,.9,0);g.add(s);g.add(boxM(3,.7,.12,'#7c5a3c',0,1.35,-.4));[-1.3,1.3].forEach(x=>g.add(boxM(.12,.9,.9,'#27272a',x,.45,0)))}
  else if(k===1){const c=new THREE.Mesh(new THREE.CylinderGeometry(.42,.38,1.1,14),mat('#2f4a3a',{roughness:.6}));c.position.y=.55;g.add(c);g.add(boxM(.95,.08,.95,'#1f2937',0,1.13,0))}
  else if(k===2){for(let i=0;i<4;i++){const t=new THREE.Mesh(geo('hoop',()=>new THREE.TorusGeometry(.55,.045,6,14,Math.PI)),mat('#9ca3af',{metalness:.7,roughness:.35}));t.position.set(i*1.1-1.65,0,0);g.add(t)}}
  else if(k===3){g.add(boxM(2.2,.8,2.2,'#b8b2a7',0,.4,0));const b=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),mat('#4d6b35',{roughness:.95}));b.position.y=1.25;b.scale.set(1,.7,1);g.add(b)}
  else{[-.8,.8].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.14,.16,1,10),mat('#3f3f46',{metalness:.4,roughness:.5}));c.position.set(x,.5,0);g.add(c)})}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g};
  const ex=MAPS.campus.exits.map(e=>[e.x/CS,e.y/CS]);let k=0;
  CAMPUS_BLD.forEach(b=>{for(let x=b.x+3;x<b.x+b.w-2;x+=6.5){const z=b.y+b.h+2.2;if(ex.some(([a,c])=>Math.hypot(a-x,c-z)<7))continue;const o=P(k++%5);o.position.set(x,0,z);R.add(o)}})}
/* ---- le bâtiment de l'IUT (plan en peigne : forum central, ailes R+1, amphis, halle, 4e aile métallique sur poteaux en V) ---- */
function iutComplex(R){const BX=(x,y,z,w,h,d,c,o)=>{const b=boxM(w*CS,h,d*CS,c,x*CS,y,z*CS,o);b.userData.ws=1;b.castShadow=true;b.receiveShadow=true;R.add(b);return b};
  [20,32,44,56].forEach(x=>bldg(R,x,108,8,20,17,'#d4c1a0','#3f74a3','#8a2035',{noHvac:true,st:'ribbon'}));
  bldg(R,64,96.6,16,16,24,'#c5ccd2','#5c8fb8','#8a2035',{noHvac:true,st:'curtain'});
  bldg(R,66,110,14,14,14,'#b5a993','#5c8fb8','#8a2035',{noHvac:true,st:'concrete'});
  bldg(R,2,113,15,16,12,'#3a3f47','#6b9cc4','#8a2035',{noHvac:true,st:'metal',lift:6});
  for(let i=0;i<4;i++){const x=3.5+i*4,z=121;[-1,1].forEach(sg=>{const c=BX(x,3,z,.35,6.6,.35,'#e5e7eb',{metalness:.6,roughness:.3});c.rotation.z=sg*.32})}
  for(let i=0;i<5;i++){const s=BX(84+i*3.4,17.1,114,1.2,1.6,27,'#9fc3dc',{metalness:.3,roughness:.15});s.rotation.z=.55}
  BX(72,5.8,95.4,10,.4,4,'#8a2035');[[67.6,93.8],[76.4,93.8]].forEach(([x,z])=>BX(x,2.9,z,.3,5.8,.3,'#334155'));
  const sgC=document.createElement('canvas');sgC.width=1024;sgC.height=160;const g=sgC.getContext('2d');g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,1024,160);g.fillStyle='#8a2035';g.font='800 96px "Space Grotesk",Arial,sans-serif';g.textBaseline='middle';g.fillText('IUT',20,84);g.fillStyle='#1f2937';g.font='600 52px "Space Grotesk",Arial,sans-serif';g.fillText('de Nantes · Nantes Université',210,90);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(26,4),new THREE.MeshBasicMaterial({map:mkTex(sgC),transparent:true}));sg.position.set(30*CS,17,97.9*CS);sg.rotation.y=Math.PI;sg.userData.ws=1;R.add(sg);
  const hs=sg.clone();hs.material=new THREE.MeshBasicMaterial({map:signTex('HALLE TECHNOLOGIQUE','#8a2035'),transparent:false});hs.scale.set(.75,.75,1);hs.position.set(91*CS,15,99.9*CS);hs.userData.ws=1;R.add(hs);
  [[18,130],[30,131],[42,130],[54,131],[66,127]].forEach(([x,z])=>{tree(R,x,z,1.15)});for(let x=17;x<64;x+=3.2){const h=new THREE.Mesh(geo('hedge',()=>new THREE.BoxGeometry(5.7,1.3,1.3)),mat('#3f6b2c',{roughness:.95}));h.position.set(x,.65,96.2);R.add(h)}}
function raiseWalls(R,c0){const CH=T3.CH||14;for(let i=c0;i<R.children.length;i++){const o=R.children[i];if(!o.isMesh||!o.userData.rb||!o.geometry.parameters)continue;const P=o.geometry.parameters,h=P.height*o.scale.y,[w,d]=o.userData.rb;
    if(Math.min(w,d)<=1.25&&Math.max(w,d)>=3.5&&h>=1.2&&h<=5&&o.position.y-h/2<.35){o.scale.y=CH/P.height;o.position.y=CH/2;o.castShadow=false}}}
function campusSpread(R,c0,s0){const v=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),M4=new THREE.Matrix4();
  for(let i=c0;i<R.children.length;i++){const o=R.children[i];if(o.userData.ws)continue;
    if(o.isInstancedMesh){for(let k=0;k<o.count;k++){o.getMatrixAt(k,M4);M4.decompose(v,q,sc);v.x*=CS;v.z*=CS;M4.compose(v,q,sc);o.setMatrixAt(k,M4)}o.instanceMatrix.needsUpdate=true;continue}
    o.position.x*=CS;o.position.z*=CS;
    if(o.isMesh&&Math.abs(o.rotation.x+Math.PI/2)<.01&&o.position.y<.3){o.scale.x*=CS;o.scale.y*=CS}
    else if(o.userData.rb){const[w,d]=o.userData.rb;if(w>=5)o.scale.x*=CS;if(d>=5)o.scale.z*=CS}}
  for(let i=s0;i<T3.solids.length;i++){const s=T3.solids[i];if(s.ws)continue;s[0]*=CS;s[1]*=CS;s[2]*=CS;s[3]*=CS}
  (T3.traffic||[]).forEach(t=>{t.pts=t.pts.map(([x,z])=>[x*CS,z*CS]);t.sp*=CS/1.3})}
function build3D(){
  const M=MAP(),id=ST.map,W=M.W||100,H=M.H||75,R=T3.root;
  while(R.children.length){const ch=R.children[0];disposeOwn(ch);R.remove(ch)}
  T3.chars={};T3.solids=[];T3.plats=[];T3.exits=[];T3.occ=[];T3.fol=[];T3.map=id;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({color:FLOOR_TINT[id]||FLOOR_TINT2[id]||'#ffffff',roughness:.95,metalness:0}));fl.rotation.x=-Math.PI/2;fl.position.set(W/2,0,H/2);fl.receiveShadow=true;R.add(fl);T3.floor=fl;
  floorTex(id,W,H,t=>{if(T3.map===id){if((id==='campus'||id==='bourg'||id==='guinguette')&&t.image&&!t.image._ds){t.image._ds=1;try{const g=t.image.getContext('2d');const D=g.getImageData(0,0,t.image.width,t.image.height),d=D.data;for(let i=0;i<d.length;i+=4){const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11;d[i]=d[i]+(l-d[i])*.28;d[i+1]=d[i+1]+(l-d[i+1])*.28;d[i+2]=d[i+2]+(l-d[i+2])*.28}g.putImageData(D,0,0);t.needsUpdate=true}catch(e){}}if(!fl.userData.real){fl.material.map=t;fl.material.needsUpdate=true}if(id==='campus'||id==='bourg'||id==='guinguette')grassFor(R,t,W,H)}});
  const OUT=id==='campus'||id==='bourg'||id==='guinguette'||id==='bouffay'||id==='bkext';T3.lampHeads=[];T3.lampLights=[];T3.bmats=[];T3.ground=null;T3.dome=null;T3.clouds=[];
  if(OUT){const g=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshStandardMaterial({color:'#5f8341',roughness:1}));g.rotation.x=-Math.PI/2;g.position.set(W/2,-.06,H/2);g.receiveShadow=true;R.add(g);T3.ground=g;
    const dome=new THREE.Mesh(new THREE.SphereGeometry(420,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false}));dome.position.set(W/2,0,H/2);R.add(dome);T3.dome=dome;clouds(R,W,H)}
  else{const bg=INT_BG[id]||INT_BG2[id]||'#2b2350';T3.scene.background=new THREE.Color(bg);T3.scene.fog=null;
    const wc=tint(bg,.18);[[-1.2,-1.2,W+2.4,1.2],[-1.2,H,W+2.4,1.2],[-1.2,0,1.2,H],[W,0,1.2,H]].forEach(([x,z,w,d])=>rbox(R,x,z,w,d,1.6,wc));
    if(fpMode()&&id!=='store')fpRoom(R,W,H,bg,id)}
  const _c0=R.children.length,_s0=T3.solids.length;T3._cs=id==='campus';(BUILD3D[id]||(()=>{}))(R,W,H);addDetails(R,id);T3._cs=false;if(id==='campus')campusSpread(R,_c0,_s0);if(!OUT&&id!=='store'&&fpMode())raiseWalls(R,_c0);if(OUT)desatMap(R,.9);else{desatMap(R,.4);if(fpMode()){realFloor(fl,id,W,H);grainPass(R,_c0)}}autoSolids(R,_c0);T3.occL=[];R.traverse(o=>{if(o.isMesh&&o.geometry&&(o.geometry.type==='BoxGeometry'||o.geometry.type==='CylinderGeometry')){o.geometry.computeBoundingBox&&o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(!b)return;const sx=(b.max.x-b.min.x)*o.scale.x,sy=(b.max.y-b.min.y)*o.scale.y,sz=(b.max.z-b.min.z)*o.scale.z;if(sy>3.2&&Math.max(sx,sz)>3.5&&!o.userData.noOcc)T3.occL.push(o)}});R.updateMatrixWorld(true);mapCompact(R);
  if(!OUT)M.decor.forEach(d=>{const cid=COLL.find(i=>CARDS[i].n===d.card);if(cid)standee(R,cid,d.x+d.w/2,d.y+d.w*66/120,d.w,heightAt(d.x+d.w/2,d.y+d.w*.55))});
  M.exits.filter(e=>!e.hidden).forEach(e=>{if(typeof exitDoor==='function'){T3.exits.push(exitDoor(R,e,id,OUT,W,H));return}const g=new THREE.Group();const ring=new THREE.Mesh(geo('exr',()=>new THREE.RingGeometry(1.7,2.4,32)),new THREE.MeshBasicMaterial({color:0xf26b1d,transparent:true,opacity:.85,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;g.add(ring);
    const ar=new THREE.Mesh(geo('exa',()=>new THREE.ConeGeometry(.7,1.4,4)),new THREE.MeshBasicMaterial({color:0xff8a3d}));ar.rotation.x=Math.PI;ar.position.y=2.6;g.add(ar);
    g.position.set(e.x,0,e.y);R.add(g);T3.exits.push({ring,ar})});
  M.npcs().forEach(n=>{let c;
    if(n.mach){const g=new THREE.Group(),body=new THREE.Group();g.add(body);machine3D(body,n.mach.id);c={g,body,legs:null,mach:1,k:0};try{g.position.set(n.x,0,n.y);g.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(g);const w=(B.max.x-B.min.x)*.72,d=(B.max.z-B.min.z)*.72;if(w>0&&w<30)T3.solids.push([n.x-w/2,n.y-d/2,w,d])}catch(e){}}
    else if(n.car){const g=new THREE.Group(),body=new THREE.Group();g.add(body);megane3D(body);c={g,body,legs:null,mach:1,k:0}}
    else if(n.gift){c=gift3D()}
    else if(n.board){const g=new THREE.Group();c={g,body:g,legs:null,mach:1,k:0}}
    else {c=makeChar(npcOpts(n));if(n.fight)c.fighter=n.fight}
    c.g.position.set(n.x,heightAt(n.x,n.y),n.y);c.g.userData.npc=n.id;c.n=n;R.add(c.g);T3.chars[n.id]=c});
  if(id!=='campus')T3.traffic=null;applyTOD(OUT);rain3D(OUT&&rainNow(),W,H);
  T3.walkers=[];if(id==='campus'){const PATHS=[[[2,93],[50,93],[96,92]],[[96,92],[50,93],[2,93]],[[4,14],[60,14],[100,14]],[[100,14],[60,14],[4,14]],[[109,2],[109,40],[109,76]],[[114,90],[160,89],[198,88]],[[30,80],[40,92],[70,94]],[[60,70],[80,72],[96,80]],[[120,56],[140,55],[170,57]],[[176,2],[176,40],[176,80]]].map(P=>P.map(([x,y])=>[x*CS,y*CS]));
    PATHS.forEach((pth,i)=>{const o=npcOpts({bag:i%2===0,seed:'passant'+i+id,coat:['#0ea5e9','#e11d48','#f59e0b','#7c3aed','#16a34a'][i%5],n:'p'});const c=makeChar(o);c.path=pth;c.seg=0;c.u=Math.random();c.sp=3.2+Math.random()*1.5;R.add(c.g);T3.walkers.push(c)})}
  YAW={campus:Math.PI,bourg:0,guinguette:0}[id]||0;T3.yawS=YAW;
  T3.out=OUT;T3.sunOff=OUT?TOD[todKey()].sunPos:[-40,95,55];
  const s=T3.sun,E=OUT?55:Math.max(W,H)*.78;s.position.set(W/2-40,95,H/2+55);s.target.position.set(W/2,0,H/2);const sc=s.shadow.camera;sc.left=-E;sc.right=E;sc.top=E;sc.bottom=-E;sc.near=10;sc.far=300;sc.updateProjectionMatrix();
  if(hit3(ST.x,ST.y)){ST.x=M.start.x;ST.y=M.start.y;ST.tx=null}
  T3.snap=true;
}
function ensurePlayer3D(){const o=playerOpts(),k=JSON.stringify(o);if(T3.pl&&T3.plKey===k)return;if(T3.pl)T3.scene.remove(T3.pl.g);T3.pl=makeChar(o);T3.plKey=k;T3.scene.add(T3.pl.g);T3.pl.g.position.set(ST.x,0,ST.y)}
function badgeFor(n,s){
  if(n.id==='book')return '<b class="nb nb-q">🎟</b>';
  if(n.id==='mrcA'||n.id==='mrcB')return '<b class="nb nb-q">🥊</b>';
  if(n.car)return '<b class="nb nb-q">🚗</b>';
  if(n.id.startsWith('tour')&&TOUR[+n.id.slice(4)]){const i=+n.id.slice(4),r=s.tour||0;return i<r?'<b class="nb nb-ok">✓</b>':i===r?'<b class="nb nb-q">⚔</b>':'<b class="nb nb-l">🔒</b>'}
  if(n.id==='arbitre')return `<b class="nb nb-q">${Math.min(s.tour||0,3)}/3</b>`;
  const d=STORY_DUELS[n.id];
  if(n.mach){const b=(s.best||{})[n.mach.id];return `<b class="nb ${b?'nb-ok':'nb-q'}">${b?String(b).replace('.',','):'⚙'}</b>`}
  if(n.id==='ru')return Date.now()-(s.ru||0)>30*60*1000?'<b class="nb nb-q">🍽</b>':s.won.richard?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>';
  if(n.id==='cashier')return '<b class="nb nb-q">🛒</b>';
  if(n.id==='stag'&&!(s.izly>0))return '<b class="nb nb-q">💳</b>';
  if((n.id==='kass'&&!s.kass)||(n.id==='mich'&&!s.mich))return '<b class="nb nb-q">🎁</b>';
  if(n.id.startsWith('t:'))return s.tw[n.n]?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>';
  if(n.id==='deleg'&&!s.intro)return '<b class="nb nb-q">!</b>';
  if(d){if(n.id==='cheffe'&&piecesFound()<4)return '<b class="nb nb-l">🔒</b>';return s.won[n.id]?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>'}
  if(n.id==='cafet'&&Date.now()-(s.cafe||0)>30*60*1000)return '<b class="nb nb-q">☕</b>';
  return '';
}
function labels3D(){
  const M=MAP(),W=M.W||100,s=stS();T3.labels=[];let html='';
  const add=(x,y,z,inner,cls,attrs='')=>{const o={x,y,z,cls};if(cls.startsWith('lnpc')){const mm=/data-npc="([^"]+)"/.exec(attrs);if(mm)o.npc=mm[1];o.hy=y}T3.labels.push(o);html+=`<div class="l3 ${cls}" ${attrs}>${inner}</div>`};
  const tmp=document.createElement('div');tmp.innerHTML=M.labels();
  [...tmp.children].forEach(el=>{const l=parseFloat(el.style.left),t=parseFloat(el.style.top);if(isNaN(l)||isNaN(t))return;const x=l/100*W+2,z=t/100*(M.H||75)+1;
    let hh=heightAt(x,z);if(id3solidH(x,z))hh=id3solidH(x,z);add(x,hh+.3,z,el.innerHTML,'lmap'+(el.classList.contains('busstop')?' bus':''),el.style.color?`style="--c:${el.style.color}"`:'')});
  M.exits.filter(e=>!e.hidden).forEach(e=>add(e.x,4.2,e.y,e.label+' ▸','lexit'));
  M.npcs().forEach(n=>add(n.x,(n.mach?7.8:5.6)+heightAt(n.x,n.y),n.y,`${badgeFor(n,s)}<span>${n.n}</span><i class="talk">${n.mach?'Usiner':n.gift?'Ouvrir':n.id==='cashier'?'Boutique':'Parler'}</i>`,'lnpc'+(n.mach?' lmach':'')+(n.id===ST.near?' near':''),`data-npc="${n.id}"`));
  add(ST.x,5.6,ST.y,'TOI','lme');T3.meLab=T3.labels.length-1;
  T3.lab.innerHTML=html;T3.labEls=[...T3.lab.children];
}
function labOcc(){const L=T3.labels;if(!L||!L.length||!T3.occL||!T3.occL.length)return;T3.ray=T3.ray||new THREE.Raycaster();const cp=T3.cam.position;const n=Math.min(L.length,10);
  for(let j=0;j<n;j++){const i=(T3.occI=((T3.occI||0)+1)%L.length);const a=L[i];if(i===T3.meLab||!a.npc){a.occ=false;continue}const t=new THREE.Vector3(a.x,a.y-.6,a.z);const d=t.distanceTo(cp);if(d<4){a.occ=false;continue}
    T3.ray.set(cp,t.sub(cp).normalize());T3.ray.far=d-1.2;a.occ=T3.ray.intersectObjects(T3.occL,false).length>0}}
function id3solidH(x,z){let h=0;T3.root.children.forEach(m=>{if(m.isMesh&&m.geometry.type==='BoxGeometry'&&m.position.y>2){const p=m.geometry.parameters;if(Math.abs(x-m.position.x)<p.width/2&&Math.abs(z-m.position.z)<p.depth/2)h=Math.max(h,m.position.y+p.height/2)}});return h}
function resize3D(){if(T3&&T3.menu){const b=$('#menuBg');const w=b.clientWidth,h=b.clientHeight;if(w&&h){T3.W=w;T3.H=h;T3.r.setSize(w,h);T3.cam.aspect=w/h;T3.cam.updateProjectionMatrix()}return}const sw=$('#story .swrap');if(!sw||!T3)return;const w=sw.clientWidth,h=sw.clientHeight;if(!w||!h)return;T3.W=w;T3.H=h;T3.r.setSize(w,h);T3.cam.aspect=w/h;T3.cam.updateProjectionMatrix()}
function render3DStory(){
  if(T3.menu)menuLeave();
  const sm=$('#smap');T3.active=true;document.body.classList.add('s3d');sm.classList.add('three');
  if(!sm.contains(T3.r.domElement)){sm.innerHTML='';sm.style.cssText='';sm.appendChild(T3.r.domElement);const L=document.createElement('div');L.id='lab3';sm.appendChild(L);T3.lab=L;
    L.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-npc]');if(!el||!ST||ST.dlg)return;e.stopPropagation();e.preventDefault();clickNpc3(el.dataset.npc)})}
  resize3D();
  if(T3.map!==ST.map||T3.force){build3D();T3.force=false}
  ensurePlayer3D();labels3D();
  if(!T3.raf)T3.raf=requestAnimationFrame(tick3D);
}
function clickNpc3(id){const o=findNpc(id);if(!o)return;const q=npcP(o);if(ST.near===o.id)talk(o.id);else moveTo(q.x,q.y+3.2,o.id)}
function pick3D(e){
  const r=T3.r.domElement.getBoundingClientRect();const v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);T3.ray.setFromCamera(v,T3.cam);
  const hit=T3.ray.intersectObjects(Object.values(T3.chars).map(c=>c.g),true)[0];
  if(hit){let o=hit.object;while(o&&!o.userData.npc)o=o.parent;if(o)return{npc:o.userData.npc}}
  const p=new THREE.Vector3();if(T3.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),p))return{x:p.x,y:p.z};return null;
}
function tick3D(t){
  if(!on3D()||!(document.querySelector('#story.on')||(T3.menu&&document.querySelector('#menu.on')))){if(T3)T3.raf=null;return}
  T3.raf=requestAnimationFrame(tick3D);
  const dt=Math.min(.05,(t-(T3.lt||t))/1000);T3.lt=t;T3.t+=dt;
  const P=T3.pl,px=ST.x,pz=ST.y,py=heightAt(px,pz);
  const dx=px-P.g.position.x,dz=pz-P.g.position.z,dist=Math.hypot(dx,dz);
  if(T3.snap)P.g.position.set(px,py,pz);else P.g.position.set(px,P.g.position.y+(py-P.g.position.y)*.25,pz);
  if(dist>.004&&!T3.snap)P.face=Math.atan2(dx,dz);
  P.g.rotation.y=lerpAng(P.g.rotation.y,P.face??0,1-Math.exp(-dt*12));
  const mv=dist/Math.max(dt,1e-3)>2;P.ph+=mv?dt*13:0;P.amp+=((mv?.62:0)-P.amp)*.2;swing(P,P.ph,P.amp);charLife(P,dt,null);
  const cp=T3.cam.position;for(const c of Object.values(T3.chars)){
    {const _w=c.g.parent===T3.root?c.g.position:charWP(c);const dx=_w.x-cp.x,dz=_w.z-cp.z;const d2=dx*dx+dz*dz;const far=d2>85*85&&!c.fighter;if(far){if(c.g.visible)c.g.visible=false;continue}else if(!c.g.visible)c.g.visible=true;if(c.smalls){const lo=d2>(c.lod?30*30:34*34)?1:0;if(lo!==c.lod){c.lod=lo;c.smalls.forEach(s=>s.visible=!lo)}}}
    if(T3.fight&&c.fighter){charLife(c,dt,null);continue}
    if(c.mach){if(c.gift){c.body.rotation.y+=dt*1.6;c.body.position.y=.3+Math.sin(T3.t*3)*.3}continue}
    if(c.cheer>0){c.cheer-=dt;c.body.position.y=Math.abs(Math.sin(c.cheer*18))*.6;c.arms.forEach(a=>a.rotation.x=-2.6);continue}
    if(c.seated){seatTick(c,dt,px,pz);continue}
    const _wk=typeof npcWalk==='function'&&npcWalk(c,dt,px,pz);if(_wk){charLife(c,dt,Math.hypot(px-c.g.position.x,pz-c.g.position.z)<7?{x:px,z:pz}:null);continue}
    c.body.position.y=Math.sin(T3.t*2.2+c.k)*.04;charLife(c,dt,Math.hypot(px-c.g.position.x,pz-c.g.position.z)<9?{x:px,z:pz}:null);
    const ddx=px-c.g.position.x,ddz=pz-c.g.position.z,d=Math.hypot(ddx,ddz);
    c.g.rotation.y=lerpAng(c.g.rotation.y,d<7?Math.atan2(ddx,ddz):(c.wd?c.wd.h:0)+Math.sin(T3.t*.3+c.k)*.4,1-Math.exp(-dt*(c.wd?2:4)));
    c.arms[0].rotation.x=Math.sin(T3.t*2.2+c.k)*.06;c.arms[1].rotation.x=-Math.sin(T3.t*2.2+c.k)*.06;
  }
  rainTick(dt,px,pz);
  if(T3.traffic&&ST.map==='campus')T3.traffic.forEach(tr=>{const len=110*CS;tr.u=(tr.u+dt*tr.sp/len)%1;const [x,z]=bez(tr.u,tr.pts),[x2,z2]=bez(Math.min(1,tr.u+.01),tr.pts);tr.g.position.set(x,0,z);if(tr.u<.99)tr.g.rotation.y=Math.atan2(-(z2-z),x2-x)});
  (T3.clouds||[]).forEach((c,i)=>{c.position.x+=dt*(1.2+i*.15);if(c.position.x>260)c.position.x=-160});
  (T3.walkers||[]).forEach(c=>{const p=c.path;let a=p[c.seg],b=p[(c.seg+1)%p.length];const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;c.u+=c.sp*dt/L;if(c.u>=1){c.u=0;c.seg=(c.seg+1)%p.length;a=p[c.seg];b=p[(c.seg+1)%p.length]}
    const x=a[0]+(b[0]-a[0])*c.u,z=a[1]+(b[1]-a[1])*c.u;c.g.position.set(x,0,z);c.g.rotation.y=lerpAng(c.g.rotation.y,Math.atan2(b[0]-a[0],b[1]-a[1]),.15);c.ph+=dt*11;swing(c,c.ph,.55)});
  if(!T3.fight)for(const c of Object.values(T3.chars))if(c.fighter){c.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.1);if(c.elbows)c.elbows.forEach(e=>e.rotation.x=-1.2);const k=Math.sin(T3.t*9+c.k);c.arms[0].rotation.x=-1.3+Math.max(0,k)*-.6;c.arms[1].rotation.x=-1.3+Math.max(0,-k)*-.6;c.body.position.y=Math.abs(Math.sin(T3.t*6+c.k))*.15;c.g.rotation.y=c.fighter>0?Math.PI/2:-Math.PI/2;armSelfFix(c)}
  if(typeof v55Tick==='function')v55Tick(dt);else T3.exits.forEach((e,i)=>{if(!e.ring)return;const s=1+Math.sin(T3.t*4+i)*.1;e.ring.scale.set(s,s,s);e.ar.position.y=2.6+Math.sin(T3.t*3+i)*.35;e.ar.rotation.y+=dt*1.5});
  const tg=T3.tg;if(ST.tx!=null){tg.position.set(ST.tx,heightAt(ST.tx,ST.ty)+.08,ST.ty);tg.material.opacity=.9;tg.rotation.z+=dt*2}else tg.material.opacity*=.85;
  if(T3.fight)fight3D(dt);
  const port=T3.H>T3.W,D=(T3.fight?(port?23:17):(port?36:28))/Z3;T3.yawS=(T3.yawS??YAW)+(YAW-(T3.yawS??YAW))*Math.min(1,dt*6);const ya=T3.yawS;
  const foc=T3.fight?{x:(T3.fight.ca.g.position.x+T3.fight.cb.g.position.x)/2+Math.sin(T3.t*.25)*3,y:1.4,z:30}:{x:px,y:py,z:pz};const FC=T3.fight?camNoGrid(fightCam(T3.fight,dt)):null;const want=FC?T3.v.copy(FC.pos):T3.v.set(foc.x+Math.sin(ya)*D*.8,foc.y+D*.5,foc.z+Math.cos(ya)*D*.8);
  const FP=fpMode();P.g.visible=!FP;if(FP)T3.yawS=YAW;if(T3._fp!==FP){T3._fp=FP;const so=$('#story');if(so)so.classList.toggle('fp',FP);if(FP&&!stS().fpHint){stS().fpHint=1;save();toast(matchMedia('(pointer:coarse)').matches?'Vue à la 1re personne : glisse pour regarder, touche le sol pour avancer':'1re personne : ZQSD pour marcher, Maj pour courir, glisse (ou double-clic) pour regarder',4200)}}
  if(T3.occ.length&&!FP){const cp=T3.cam.position,dir=new THREE.Vector3(px,py+2,pz).sub(cp);const len=dir.length();dir.normalize();const ray=new THREE.Ray(cp.clone(),dir),bb=new THREE.Box3(),hp=new THREE.Vector3();
    T3.occ.forEach(m=>{bb.setFromObject(m);const hit=ray.intersectBox(bb,hp);const blk=hit&&hp.distanceTo(cp)<len-1;const tgo=blk?.12:1;(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{x.opacity+=(tgo-x.opacity)*.15;x.depthWrite=x.opacity>.9});m.castShadow=true})}
  const cut=FC&&T3.fight.cam.t<.04;const k=T3.snap||cut?1:1-Math.exp(-dt*(FC?3:4));if(FP){const bob=ST.moving?Math.sin(T3.t*10)*.07:0,ey=py+4.05+bob,pit=T3.pitch||0,fx=-Math.sin(YAW),fz=-Math.cos(YAW);T3.cam.position.set(px,ey,pz);T3.look.set(px+fx*10*Math.cos(pit),ey+Math.sin(pit)*10,pz+fz*10*Math.cos(pit));T3.cam.lookAt(T3.look);if(T3.cam.fov!==68){T3.cam.fov=68;T3.cam.near=.2;T3.cam.updateProjectionMatrix()}}else{if(T3.cam.fov!==38){T3.cam.fov=38;T3.cam.near=.5;T3.cam.updateProjectionMatrix()}T3.cam.position.lerp(want,k);T3.look.lerp(FC?FC.look:new THREE.Vector3(foc.x,foc.y+2.6,foc.z),T3.snap||cut?1:1-Math.exp(-dt*6));T3.cam.lookAt(T3.look)}
  if(T3.menu){P.g.visible=false;const a=T3.t*.035+.6,W=200*CS,H=150*CS;T3.cam.position.set(W/2+Math.cos(a)*78*CS*.8,48+Math.sin(T3.t*.11)*6,H/2+Math.sin(a)*58);T3.look.set(W/2+Math.cos(a+1.2)*18,2,H/2+Math.sin(a+1.2)*14);T3.cam.lookAt(T3.look);if(T3.cam.fov!==42){T3.cam.fov=42;T3.cam.updateProjectionMatrix()}}if(T3.shake>0){T3.shake=Math.max(0,T3.shake-dt);const sh=T3.shake*1.4;T3.cam.position.x+=(Math.random()-.5)*sh;T3.cam.position.y+=(Math.random()-.5)*sh}
  if(T3.fol&&T3.fol.length&&!FP){const A=T3.cam.position,B=new THREE.Vector3(px,py+2,pz),AB=B.clone().sub(A),L2=AB.lengthSq(),P=new THREE.Vector3();
    for(const f of T3.fol){P.copy(f.position).sub(A);const t=Math.max(0,Math.min(1,P.dot(AB)/L2));const d=P.sub(AB.clone().multiplyScalar(t)).length();const tg=d<4.2*Math.max(1,f.scale.x/1.2)?.18:1;const o=f.material.opacity+(tg-f.material.opacity)*.2;f.material.opacity=o;f.material.depthWrite=o>.9}}
  if(T3.out&&!T3.fight){const o=T3.sunOff;T3.sun.position.set(px+o[0],o[1],pz+o[2]);T3.sun.target.position.set(px,0,pz)}
  T3.snap=false;
  const v=new THREE.Vector3(),w=T3.W,h=T3.H;
  labOcc();T3.labels.forEach((a,i)=>{const el=T3.labEls[i];if(!el)return;if(i===T3.meLab&&FP){if(el._v!==0){el.style.display='none';el._v=0}return}if(i===T3.meLab){a.x=P.g.position.x;a.y=P.g.position.y+5.6;a.z=P.g.position.z}
    if(a.npc){const c=T3.chars[a.npc];if(c&&c.g){const w=charWP(c);a.x=w.x;a.z=w.z;if(c.seated)a.y=w.y+5.4}}
    {const dx=a.x-P.g.position.x,dz=a.z-P.g.position.z,d2=dx*dx+dz*dz;if(d2>(a.npc?1024:3600)||a.occ){if(el._v!==0){el.style.display='none';el._v=0}return}}
    v.set(a.x,a.y,a.z).project(T3.cam);if(v.z>1||Math.abs(v.x)>1.3||Math.abs(v.y)>1.3){if(el._v!==0){el.style.display='none';el._v=0}return}
    if(el._v!==1){el.style.display='';el._v=1}const X=Math.round((v.x*.5+.5)*w),Y=Math.round((-v.y*.5+.5)*h);if(el._x!==X||el._y!==Y){el._x=X;el._y=Y;el.style.transform=`translate(${X}px,${Y}px) translate(-50%,-100%)`}});
  /* ombres recalculées une image sur deux + résolution adaptative (garde la qualité max tant que l'appareil suit) */
  T3.fr=(T3.fr||0)+1;T3.r.shadowMap.autoUpdate=false;T3.r.shadowMap.needsUpdate=(T3.fr&1)===0||T3.fr<3;
  {const now=performance.now(),rd=T3.lastNow?now-T3.lastNow:16;T3.lastNow=now;T3.ft=T3.ft?T3.ft*.94+Math.min(100,rd)*.06:16;if(now-(T3.adT||0)>1800){T3.adT=now;const mx=Math.min(devicePixelRatio||1,gfxHigh()?1.5:1),pr=T3.r.getPixelRatio();
    if(T3.ft>27&&pr>.75){T3.r.setPixelRatio(Math.max(.75,pr-.15))}else if(T3.ft<17&&pr<mx){T3.r.setPixelRatio(Math.min(mx,pr+.1))}}}
  render3D();
}
function toggle3Dx(){}
function toggle3D(){if(T3&&T3.fight)return;const s=stS();s.v2d=!s.v2d;save();
  if(s.v2d){if(T3){T3.active=false;$('#smap').classList.remove('three');$('#smap').innerHTML=''}}
  else if(!init3D()){s.v2d=true;toast('La 3D n\'est pas disponible sur cet appareil')}
  if(T3&&!s.v2d)T3.force=true;
  $('#s3d').textContent=s.v2d?'3D':'2D';renderStory();
}

