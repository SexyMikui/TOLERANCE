/* =====================================================================
   v68 — halle technologique et entrée de l'IUT d'après photos
   ===================================================================== */
(function(){
const nos=m=>{m.userData.noSolid=1;return m};
const MU={metalness:.6,roughness:.35};

/* ---------------- HALLE TECHNOLOGIQUE ---------------- */
if(typeof BUILD3D!=='undefined'&&BUILD3D.atelier){const OA=BUILD3D.atelier;
BUILD3D.atelier=function(R){const c0=R.children.length;OA(R);const CH=T3.CH||16;
  /* charpente acier gris clair, murs blancs (photo 4) */
  const RE={'2f5d9b':'#8a96a3','b4c2cd':'#eef1f3','3b4652':'#6f7c89'};
  for(let i=c0;i<R.children.length;i++)R.children[i].traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.material.color)return;const k=o.material.color.getHexString();if(RE[k]){o.material=o.material.clone();o.material.color.set(RE[k])}});
  const ad=(w,h,d,c,x,y,z,o)=>nos(bx58(R,w,h,d,c,x,y,z,o));
  /* lampes industrielles suspendues en rangées */
  const LM=new THREE.MeshBasicMaterial({color:'#fff8e1'});
  [18.75,43.75,68.75,93.75].forEach(x=>{for(let z=6;z<72;z+=9){const c=new THREE.Mesh(geo('hb68',()=>new THREE.CylinderGeometry(.22,.85,.9,18,1,true)),mat('#5b6570',{metalness:.5,roughness:.4,side:THREE.DoubleSide}));c.position.set(x,11.6,z);R.add(nos(c));
    const d=new THREE.Mesh(geo('hbd68',()=>new THREE.CircleGeometry(.8,18)),LM);d.rotation.x=Math.PI/2;d.position.set(x,11.17,z);R.add(d);nos(cy58(R,.025,CH-12.05,'#1f2937',x,12.05+(CH-12.05)/2,z,null,4))}});
  /* ligne de production : convoyeurs à rails jaunes sur bâtis bleus, bacs rouges */
  const line=(x0,x1,z)=>{const L=x1-x0,xc=(x0+x1)/2;ad(L,.18,.25,'#facc15',xc,2.55,z-.75);ad(L,.18,.25,'#facc15',xc,2.55,z+.75);ad(L,.06,1.3,'#9ca3af',xc,2.42,z,MU);
    for(let x=x0+.5;x<x1;x+=2.2){ad(.2,2.4,.2,'#2563eb',x,1.2,z-.7);ad(.2,2.4,.2,'#2563eb',x,1.2,z+.7);ad(.16,.16,1.5,'#2563eb',x,.7,z)}
    for(let x=x0+1.6;x<x1-1;x+=3.4){ad(1.2,.14,1.1,'#d1d5db',x,2.55,z,MU);ad(.9,.55,.8,'#dc2626',x,2.9,z,{roughness:.6})}
    T3.solids.push([x0,z-1,L,2])};
  line(56,72,22);line(80,94,22);
  /* cellule robotisée grillagée au bout de la ligne */
  {const x0=73,x1=79,z0=18.5,z1=25.5,FM=mat('#cbd5e1',{transparent:true,opacity:.35,metalness:.4,roughness:.5,depthWrite:false});
    [[x0,z0,x1,z0],[x0,z1,x1,z1]].forEach(([a,b,c,d])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(c-a,3,.06),FM);m.position.set((a+c)/2,1.5,b);R.add(nos(m))});
    [[x0,z0],[x1,z0],[x0,z1],[x1,z1]].forEach(([x,z])=>ad(.15,3,.15,'#facc15',x,1.5,z));
    ad(1.4,1.2,1.4,'#f97316',76,.6,22);cy58(R,.35,1.6,'#f97316',76,2,22,null,14);ad(.4,1.6,.4,'#f97316',76.4,3.4,22.4).rotation.z=-.5;T3.solids.push([x0,z0,x1-x0,z1-z0])}
  /* sol béton gris : allées marquées en noir */
  const LMk=mat('#17181a',{roughness:.7});const strip=(x0,z0,x1,z1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1-x0)||.3,Math.abs(z1-z0)||.3),LMk);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.014,(z0+z1)/2);R.add(m)};
  strip(4,37.2,90,37.2);strip(4,42.8,84,42.8);strip(96,7,96,31);
  [[90,31,0],[84,48.8,Math.PI*1.5]].forEach(([x,z,a])=>{const r=new THREE.Mesh(new THREE.RingGeometry(5.85,6.15,24,1,a,Math.PI/2),LMk);r.rotation.x=-Math.PI/2;r.position.set(x,.014,z);R.add(r)});
  /* bacs rouges empilés sur étagère */
  {const x=97,z=40;ad(1.6,4.4,5,'#9ca3af',x,2.2,z,MU);for(let s=0;s<3;s++)for(let k=0;k<3;k++)ad(1.2,.7,1.4,'#dc2626',x-.1,.6+s*1.45,z-1.6+k*1.6,{roughness:.6});T3.solids.push([x-.8,z-2.5,1.6,5])}
};}

/* ---------------- ENTRÉE DE L'IUT (campus) ---------------- */
try{if(typeof BSTYLE!=='undefined'&&BSTYLE['IUT de Nantes · Fleuriaye']){const S=BSTYLE['IUT de Nantes · Fleuriaye'];S[1]='#e6e6e1';S[2]='#5b7d96';S[3]='#8d949a'}}catch(e){}
if(typeof BUILD3D!=='undefined'&&BUILD3D.campus){const OC=BUILD3D.campus;
BUILD3D.campus=function(R){OC.apply(this,arguments);
  const ex=(MAPS.campus.exits||[]).find(e=>e.to==='hall');if(!ex)return;
  /* bordures et auvent bordeaux de l'entrée -> gris anthracite comme sur la photo */
  {const B=new THREE.Box3();R.children.forEach(o=>{B.setFromObject(o);if(B.isEmpty())return;const x=(B.min.x+B.max.x)/2,z=(B.min.z+B.max.z)/2;const near=(Math.abs(x-ex.x)<40&&z>150&&z<200)||(Math.abs(x-ex.x/CS)<24&&z>83&&z<112);if(!near)return;
    o.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)&&m.material.color&&['8a2035','9a2a40','7a1c2f'].includes(m.material.color.getHexString())){m.material=m.material.clone();m.material.color.set('#5f666d')}})})}
  const c1=R.children.length,s1=T3.solids.length;try{addEntrance(R,ex)}catch(e){console.warn('entrée IUT',e)}
  for(let i=c1;i<R.children.length;i++)R.children[i].userData.ws=1;for(let i=s1;i<T3.solids.length;i++)T3.solids[i].ws=1;
};
function addEntrance(R,ex){
  const cx=ex.x,fz=176.4;              /* façade nord du bâtiment IUT */
  const ad=(w,h,d,c,x,y,z,o)=>bx58(R,w,h,d,c,x,y,z,o);
  /* portique : grande casquette sur deux poteaux, mur rideau vitré (photo 5) */
  const G='#7d858c';
  [[cx-5.5,fz-6.5],[cx+5.5,fz-6.5]].forEach(([x,z])=>{cy58(R,.55,21,G,x,10.5,z,MU,18);T3.solids.push([x-.6,z-.6,1.2,1.2])});
  const cap=ad(16,1.6,11,'#9aa3a9',cx,21.6,fz-4.6,{roughness:.5});cap.userData.noSolid=1;
  nos(ad(15.6,.1,10.6,'#5d656b',cx,20.78,fz-4.6));
  {const GM=new THREE.MeshPhysicalMaterial({color:'#2f4a55',roughness:.08,metalness:.3,transparent:true,opacity:.82});const g=new THREE.Mesh(new THREE.PlaneGeometry(13,20),GM);g.position.set(cx,10,fz-.06);g.rotation.y=Math.PI;R.add(nos(g));
    for(let x=-6.5;x<=6.5;x+=2.6)nos(ad(.16,20,.16,'#3a4148',cx+x,10,fz-.12,MU));for(let y=0;y<=20;y+=2.5)nos(ad(13,.14,.16,'#3a4148',cx,y,fz-.12,MU))}
  /* murets gris foncé et garde-corps à main courante bois */
  [[cx-9,fz-20,fz-9],[cx+9,fz-22,fz-9]].forEach(([x,z0,z1])=>{const m=ad(.7,1.8,z1-z0,'#3a3d42',x,.9,(z0+z1)/2,{roughness:.9});T3.solids.push([x-.35,z0,.7,z1-z0])});
  {const x=cx-9;nos(ad(.12,.12,11,'#8a5a32',x,2.9,fz-14.5,{roughness:.6}));for(let z=fz-20;z<=fz-9;z+=2.2)nos(cy58(R,.05,1.2,'#9ca3af',x,2.3,z,MU,6))}
  /* allée claire */
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(17,24),mat('#d7d4cc',{roughness:.95}));m.rotation.x=-Math.PI/2;m.position.set(cx,.03,fz-12);m.receiveShadow=true;R.add(m)}
  /* chênes devant l'entrée */
  const tree=(x,z,s)=>{cy58(R,.45*s,7*s,'#5b4636',x,3.5*s,z,{roughness:.9},10);T3.solids.push([x-.6,z-.6,1.2,1.2]);const r=rnd58(Math.round(x*7+z));const GR=['#3f7d3a','#4d8f3f','#356b30','#5c9a48'];
    for(let i=0;i<16;i++){const b=new THREE.Mesh(geo('oak68',()=>new THREE.SphereGeometry(1,12,9)),mat(GR[i%4],{roughness:.85}));b.position.set(x+(r()-.5)*7*s,(7.5+r()*6)*s,z+(r()-.5)*7*s);b.scale.setScalar((1.8+r()*1.6)*s);b.castShadow=true;R.add(nos(b))}};
  tree(cx+17,fz-12,1.1);tree(cx-18,fz-15,.9);tree(cx+26,fz-6,.95);
}}
try{if(T3&&T3.map==='campus')T3.force=true}catch(e){}
})();

