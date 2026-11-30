/* ================= secrétariat + Novatics ================= */
NPCS_IUT.push({id:'sec1',n:'Anne Becquard · secrétariat',x:33,y:30,coat:'#be185d',seed:'Anne Becquard',hs:3,gl:true,topT:'chemise'},
 {id:'sec2',n:'Karine Bombray · secrétariat',x:39.5,y:31.5,coat:'#0891b2',seed:'Karine Bombray',hs:5,topT:'pull'},
 {id:'sec3',n:'Catherine Ricou · secrétariat',x:46,y:30,coat:'#7c3aed',seed:'Catherine Ricou',hs:11,gl:true,topT:'veste'});
{const r=ROOMS.find(r=>r.id==='dir');if(r)r.n='Direction · secrétariat'}
const SEC_LINES={sec1:["Anne Becquard, secrétariat du département GMP. Conventions, absences, emplois du temps : c’est ici.","Pense à vérifier tes mails universitaires, il y a toujours une info importante dedans."],
 sec2:["Karine Bombray, secrétariat. Les justificatifs d’absence, c’est sous 48 heures, hein.","Et oui, l’emploi du temps a encore changé. Regarde l’ENT."],
 sec3:["Catherine Ricou, secrétariat. Tu viens chercher ton relevé de notes ?","Les jurys, c’est en juin. D’ici là, on révise !"],
 novatics:["Bonjour ! Novatics, bureau d’études en automatisme et robotisation, depuis 1990.","On conçoit des lignes de conditionnement robotisées, en Vendée. Un atelier de 1 500 m², une quarantaine de collaborateurs.","On cherche des stagiaires et des alternants GMP motivés !"]};
{const _ns2=npcScript;npcScript=function(id){if(SEC_LINES[id])return questHook(id)||{lines:SEC_LINES[id]};return _ns2(id)}}
/* le recruteur Novatics dans le hall */
{const H=MAPS.hall;const f=H.npcs;H.npcs=()=>[...f(),{id:'novatics',n:'Recruteur Novatics',x:84,y:62,coat:'#0f766e',seed:'recruteur novatics',hs:0,tie:true,topT:'veste'}]}
/* ================= quartier du Bouffay (bars de Nantes) ================= */
const BARS=[{id:'bar4',n:'Le Prohibition',x:2,w:20,c:'#7f1d1d',top:1},{id:'bar2',n:'Le Tiki Bar',x:24,w:17,c:'#ca8a04',top:1},{n:'La Maison Café',x:43,w:17,c:'#065f46',top:1},{id:'bar3',n:'Le Callaway',x:62,w:19,c:'#1e3a8a',top:1},{n:'Zygobar',x:83,w:18,c:'#6d28d9',top:1},{n:'Le Macadam',x:103,w:18,c:'#334155',top:1},{n:'Le Ferrailleur',x:123,w:20,c:'#9a3412',top:1},
 {id:'bar1',n:'Côté Plage',x:2,w:22,c:'#0ea5e9'},{n:'Les Koloc’s',x:26,w:19,c:'#db2777'},{n:'Australian Café',x:66,w:19,c:'#a16207'},{n:'L’Altercafé',x:87,w:22,c:'#16a34a'}];
const BF={W:290,H:120,nZ:16,sZ:64,sD:16,cZ:92};/* rangée nord z 0..16 · rue de la Juiverie 16..64 · rangée sud 64..80 · cours des 50 Otages 92..112 */
function svgBouffay(){const{W,H,nZ,sZ,sD,cZ}=BF;let s=`<rect width="${W}" height="${H}" fill="#cfc8bd"/>`;
  for(let i=0;i<W/3;i++)for(let j=nZ/3;j<sZ/3;j++)s+=`<rect x="${i*3+.15}" y="${j*3+.15}" width="2.7" height="2.7" rx=".5" fill="${(i*5+j*7)%6?'#d6cdbf':'#bfb4a3'}"/>`;
  s+=`<rect x="46" y="${sZ}" width="18" height="${cZ-sZ}" fill="#d6cdbf"/>`;for(let j=sZ/3;j<cZ/3;j++)for(let i=16;i<21;i++)s+=`<rect x="${i*3+.15}" y="${j*3+.15}" width="2.7" height="2.7" rx=".5" fill="${(i+j)%5?'#d6cdbf':'#bfb4a3'}"/>`;
  s+=`<rect x="0" y="${sZ+sD}" width="${W}" height="${cZ-sZ-sD}" fill="#d4d4d8"/><rect x="0" y="${cZ}" width="${W}" height="20" fill="#3f3f46"/><rect x="0" y="${cZ+20}" width="${W}" height="${H-cZ-20}" fill="#d4d4d8"/>`;
  [cZ+5,cZ+8].forEach(y=>s+=`<path d="M0 ${y} H${W}" stroke="#9ca3af" stroke-width=".5"/>`);[cZ+12,cZ+15].forEach(y=>s+=`<path d="M0 ${y} H${W}" stroke="#9ca3af" stroke-width=".5"/>`);
  s+=`<path d="M0 ${cZ+10} H${W}" stroke="#fff" stroke-width=".5" stroke-dasharray="4 3"/><rect x="146" y="${nZ}" width="22" height="${sZ-nZ}" fill="#cbbfa8"/><circle cx="157" cy="40" r="6" fill="#93c5fd" stroke="#78716c"/>`;
  BARS.forEach(b=>{const y=b.top?0:sZ;s+=`<rect x="${b.x}" y="${y}" width="${b.w}" height="${b.top?nZ:sD}" fill="#efe7da" stroke="${b.c}" stroke-width=".6"/><rect x="${b.x}" y="${b.top?nZ-1.6:sZ}" width="${b.w}" height="1.6" fill="${b.c}"/>`;
    for(let k=0;k<3;k++)s+=`<rect x="${b.x+2+k*(b.w-4)/3}" y="${b.top?nZ+2:sZ-4.4}" width="${(b.w-4)/3-1}" height="2.4" rx=".5" fill="#a16207" opacity=".7"/>`});
  [[111,sZ,26],[140,sZ,28]].forEach(([x,y,w])=>s+=`<rect x="${x}" y="${y}" width="${w}" height="${sD}" fill="#e9e2d6"/>`);s+=`<rect x="145" y="0" width="24" height="${nZ}" fill="#e9e2d6"/>`;return s}
function signTex(t,bg,fg='#fff'){const k='sg:'+t+bg;if(T3.tex[k])return T3.tex[k];const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,96);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.strokeRect(6,6,500,84);
  g.fillStyle=fg;g.font='800 44px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,50);return T3.tex[k]=mkTex(c)}
MAPS.bouffay={name:'Quartier du Bouffay · Nantes',W:BF.W,H:BF.H,svg:()=>svgBouffay(),labels:()=>BARS.map(b=>SAT(b.x+1,b.top?2:BF.sZ+2,b.n,BF.W,BF.H,b.c)).join('')+SAT(60,36,'Rue de la Juiverie',BF.W,BF.H)+SAT(4,BF.cZ+6,'Cours des 50 Otages · tram',BF.W,BF.H)+SAT(148,30,'Place du Bouffay',BF.W,BF.H),
  npcs:()=>[megNPC('bouffay'),{id:'bar4',n:'Barman du Prohibition',x:12,y:21,coat:'#16181d',seed:'barman prohibition',hs:6,tie:true,topT:'chemise'},{id:'bar2',n:'Barmaid du Tiki Bar',x:32,y:21,coat:'#ca8a04',seed:'barmaid tiki',hs:7,topT:'tshirt'},
   {id:'bar3',n:'Barman du Callaway',x:71,y:21,coat:'#1e3a8a',seed:'barman callaway',hs:10,topT:'polo'},...(()=>{const c=STUDENTS.find(c=>c.stu.nom==='GERVAIS'&&c.stu.pre==='Eliot');return c?[{id:c.id,n:SN(c)+' 🍺',x:77,y:27,coat:GRP_COL[c.stu.g],seed:c.n,topT:'chemise'}]:[]})(),{id:'bar1',n:'Barman du Côté Plage',x:13,y:58,coat:'#0ea5e9',seed:'barman cote plage',hs:1,topT:'tshirt'},...(ST&&ST.studs.bouffay?ST.studs.bouffay:[])],
  decor:[],exits:[],start:{x:55,y:50}};
{const f=MAPS.bouffay.npcs;MAPS.bouffay.npcs=()=>[...f(),...giftNPC('bouffay')]}
DEST.bouffay=['le quartier du Bouffay (bars de Nantes)',{x:55,y:84}];MEG_POS.bouffay={x:55,y:86};
BUILD3D.bouffay=function(R){const{W,nZ,sZ,sD,cZ}=BF;const fac=['#e9dcc4','#dfcdb0','#efe4d2','#d8c4a6','#e6d6bd'];
  BARS.forEach(b=>{const z=b.top?0:sZ,front=b.top?nZ:sZ,sg=b.top?1:-1;
    bldg(R,b.x,z,b.w,b.top?nZ:sD,b.top?26:24,fac[b.x%5],'#56708a',b.c,{noHvac:true,st:'stone'});
    const sf=new THREE.Mesh(new THREE.PlaneGeometry(b.w-2,4.2),new THREE.MeshStandardMaterial({color:'#1c1917',emissive:'#f59e0b',emissiveIntensity:.18,roughness:.3}));sf.position.set(b.x+b.w/2,2.4,front+sg*.06);if(!b.top)sf.rotation.y=Math.PI;R.add(sf);
    const aw=new THREE.Mesh(new THREE.BoxGeometry(b.w-1,.25,3.4),mat(b.c,{roughness:.6}));aw.position.set(b.x+b.w/2,5,front+sg*1.6);aw.rotation.x=sg*.28;aw.castShadow=true;R.add(aw);
    const sn=new THREE.Mesh(new THREE.PlaneGeometry(b.w-3,2.2),new THREE.MeshStandardMaterial({map:signTex(b.n,b.c),emissive:'#ffffff',emissiveMap:signTex(b.n,b.c),emissiveIntensity:.4}));sn.position.set(b.x+b.w/2,7.1,front+sg*.08);if(!b.top)sn.rotation.y=Math.PI;R.add(sn);
    for(let k=0;k<3;k++){const tx=b.x+2+k*(b.w-4)/3+((b.w-4)/3-1)/2,tz=front+sg*3.4;rbox(R,tx-1,tz-.7,2,1.4,1.1,'#78350f');stool(R,tx-1.5,tz+sg*1.4,'#1f2937');stool(R,tx+1.5,tz+sg*1.4,'#1f2937')}});
  [[111,26],[140,28]].forEach(([x,w])=>bldg(R,x,sZ,w,sD,30,'#e7dcc7','#56708a','#57534e',{noHvac:true,st:'stone'}));bldg(R,145,0,24,nZ,32,'#ece3d0','#56708a','#57534e',{noHvac:true,st:'stone'});
  /* guirlandes au-dessus de la rue */
  const bulbM=new THREE.MeshStandardMaterial({color:'#fff3c4',emissive:'#ffcf7a',emissiveIntensity:1.5});const bg=geo('gbulb',()=>new THREE.SphereGeometry(.2,8,6));const nb=[];
  for(let x=8;x<140;x+=16)for(let i=0;i<=12;i++){const t=i/12,zz=nZ+.4+t*(sZ-nZ-.8),yy=9.5-Math.sin(Math.PI*t)*2.2;nb.push([x+t*6,yy,zz])}
  const inst=new THREE.InstancedMesh(bg,bulbM,nb.length);const o=new THREE.Object3D();nb.forEach((q,i)=>{o.position.set(...q);o.updateMatrix();inst.setMatrixAt(i,o.matrix)});R.add(inst);
  /* place du Bouffay : fontaine + arbres */
  const fo=new THREE.Mesh(new THREE.CylinderGeometry(6,6.4,1.2,28),mat('#a8a29e'));fo.position.set(157,.6,40);R.add(fo);const wa=new THREE.Mesh(new THREE.CylinderGeometry(5.5,5.5,.2,28),new THREE.MeshStandardMaterial({color:'#60a5fa',roughness:.1,metalness:.3}));wa.position.set(157,1.15,40);R.add(wa);
  const pi=new THREE.Mesh(new THREE.CylinderGeometry(.6,.9,4,12),mat('#d6d3d1'));pi.position.set(157,2.6,40);R.add(pi);T3.solids.push([150.5,33.5,13,13]);[[149,22],[165,22],[149,58],[165,58]].forEach(([x,z])=>tree(R,x,z,.9));
  /* cours des 50 Otages : trottoirs, rails, tram, arrêt */
  for(let x=6;x<W;x+=16){lamp(R,x,sZ+sD+3);lamp(R,x+8,cZ+24);if(x%32===6)tree(R,x+4,cZ+26,.8)}
  const rail=mat('#9ca3af',{metalness:.8,roughness:.3});[cZ+5,cZ+8,cZ+12,cZ+15].forEach(z=>{const r=boxM(W,.12,.25,'#9ca3af',W/2,.06,z);r.material=rail;R.add(r)});
  const tram=new THREE.Group();const body=boxM(34,4.6,4.2,'#f8fafc',0,3.1,0);tram.add(body);tram.add(boxM(34.2,1.4,4.3,'#0f172a',0,3.9,0));tram.add(boxM(34.3,.5,4.35,'#16a34a',0,1.2,0));[-12,0,12].forEach(x=>tram.add(boxM(3,3.2,4.35,'#1e293b',x,2.6,0)));
  tram.position.set(118,0,cZ+6.5);tram.traverse(q=>{if(q.isMesh){q.castShadow=true}});R.add(tram);T3.solids.push([101,cZ+4.3,34,4.4]);
  const sh=new THREE.Group();sh.add(boxM(10,.25,3,'#334155',0,4.2,0));sh.add(boxM(10,3.8,.15,'#93c5fd',0,2.1,-1.4));[-4.8,4.8].forEach(x=>sh.add(boxM(.2,4.2,.2,'#334155',x,2.1,-1.4)));sh.position.set(30,0,cZ-3);R.add(sh);
  const st=new THREE.Mesh(new THREE.PlaneGeometry(6,1.2),new THREE.MeshStandardMaterial({map:signTex('Bouffay · L1','#16a34a'),emissive:'#fff',emissiveMap:signTex('Bouffay · L1','#16a34a'),emissiveIntensity:.4}));st.position.set(30,4.9,cZ-1.4);R.add(st);
  car(R,60,cZ+17,'#f8fafc',0);car(R,140,cZ+17.5,'#dc2626',Math.PI);[[50,40],[100,40],[20,40]].forEach(([x,z])=>tree(R,x,z,.85))};
/* ================= Super U plus réaliste ================= */
BUILD3D.store=function(R){
  const PCOL=['#ef4444','#f59e0b','#3b82f6','#22c55e','#a855f7','#f97316','#eab308','#06b6d4','#e11d48','#84cc16','#f8fafc','#7c2d12'];
  const shelf=(x,z,len,cat)=>{solid(R,x,z,3.2,len,.2,'#cbd5e1');rbox(R,x+1.4,z,.4,len,4.2,'#e2e8f0',0);
    for(let lvl=0;lvl<4;lvl++){const y=.5+lvl*1.05;rbox(R,x,z,3.2,len,.08,'#94a3b8',y);
      const n=Math.floor(len/.9);const im=new THREE.InstancedMesh(geo('prod',()=>new THREE.BoxGeometry(.7,.75,.55)),new THREE.MeshStandardMaterial({roughness:.55}),n*2);const d=new THREE.Object3D();let i=0;
      for(let k=0;k<n;k++)for(const side of [0,1]){const hh=.5+((k*7+lvl*3+side)%5)*.08;d.position.set(x+(side?2.6:.6),y+.08+hh*.5,z+.45+k*.9);d.scale.set(1,hh/.75,1);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,new THREE.Color(PCOL[(k+lvl*5+cat*3+side)%PCOL.length]));i++}
      im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;R.add(im)}
    rbox(R,x-.1,z-.2,3.4,.2,.9,'#2563eb',4.25)};
  for(let i=0;i<5;i++){const x=5+i*11.5;shelf(x,10,30,i)}
  /* frigos lumineux au fond */
  for(let i=0;i<8;i++){rbox(R,2+i*8.5,1,8,2.2,4.6,'#e2e8f0');rbox(R,2.2+i*8.5,3.15,7.6,.1,4.2,'#bfe3f5',.2,{transparent:true,opacity:.45,roughness:.05,metalness:.3,emissive:'#9fd8ff',emissiveIntensity:.25});
    for(let l=0;l<3;l++)rbox(R,2.6+i*8.5,1.6,6.8,1.2,.9,PCOL[(i+l)%PCOL.length],.5+l*1.35)}
  /* fruits et légumes */
  [[64,12],[64,24],[78,12],[78,24]].forEach(([x,z],k)=>{solid(R,x,z,10,7,1.1,'#a16207');const c=['#ef4444','#f97316','#22c55e','#facc15'][k];const im=new THREE.InstancedMesh(geo('fruit',()=>new THREE.SphereGeometry(.3,8,6)),mat(c,{roughness:.5}),60);const d=new THREE.Object3D();
    for(let i=0;i<60;i++){d.position.set(x+.6+(i%12)*.78,1.3+Math.random()*.25,z+.7+Math.floor(i/12)*1.2);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true;R.add(im);rbox(R,x+3,z-.4,4,.15,1,'#16a34a',2.2)});
  /* caisses */
  for(let i=0;i<4;i++){const x=58+i*9;solid(R,x,54,2.2,7,1.1,'#475569');rbox(R,x+.3,54.3,1.6,4.5,.08,'#111827',1.12);rbox(R,x+.2,59.6,1.8,1.2,1.5,'#334155',1.1);
    const pole=rbox(R,x+1,53.4,.18,.18,4.5,'#94a3b8');const sn=rbox(R,x+.2,53.2,1.8,.2,.9,'#dc2626',4.4,{emissive:'#dc2626',emissiveIntensity:.5})}
  /* chariots et paniers à l’entrée */
  for(let i=0;i<5;i++){const g=new THREE.Group();g.add(boxM(1.6,1,2.2,'#94a3b8',0,1.3,0,{metalness:.7,roughness:.3,transparent:true,opacity:.75}));g.add(boxM(1.6,.1,.1,'#dc2626',0,2,-1.2));[[-.6,-.9],[.6,-.9],[-.6,.9],[.6,.9]].forEach(([a,b])=>g.add(boxM(.15,.3,.15,'#1f2937',a,.15,b)));g.position.set(4+i*.5,0,66+i*.4);R.add(g)}
  for(let i=0;i<4;i++)rbox(R,26+i*.1,66,1.6,1.2,.6,'#dc2626',i*.35);
  /* promos et rayons spéciaux */
  rbox(R,0,50,12,4,1,'#fde68a');rbox(R,34,50,12,4,1.4,'#1d4ed8');rbox(R,88,30,10,4,1.2,'#fde047');
  const promo=new THREE.Mesh(new THREE.PlaneGeometry(9,2.2),new THREE.MeshStandardMaterial({map:signTex('PROMO ÉTUDIANT','#dc2626'),emissive:'#fff',emissiveMap:signTex('PROMO ÉTUDIANT','#dc2626'),emissiveIntensity:.4}));promo.position.set(40,6,49.9);R.add(promo);
  const logo=new THREE.Mesh(new THREE.PlaneGeometry(14,3),new THREE.MeshStandardMaterial({map:signTex('Super U · La Fleuriaye','#1d4ed8'),emissive:'#fff',emissiveMap:signTex('Super U · La Fleuriaye','#1d4ed8'),emissiveIntensity:.45}));logo.position.set(50,7.5,.2);R.add(logo);
  /* néons au plafond */
  for(let r=0;r<3;r++)for(let c=0;c<6;c++){const n=new THREE.Mesh(geo('neon',()=>new THREE.BoxGeometry(5,.12,.5)),new THREE.MeshStandardMaterial({color:'#ffffff',emissive:'#ffffff',emissiveIntensity:1.2}));n.position.set(8+c*16,9,12+r*20);R.add(n)}
  rbox(R,14,73.5,12,1,3.5,'#bfe3f5',0,{transparent:true,opacity:.35,roughness:.05})};
{const M=MAPS.store;const f=M.npcs;M.npcs=()=>[...f(),{id:'storeA',n:'Une cliente',x:30,y:36,coat:'#db2777',seed:'cliente super u',hs:3,topT:'veste'},{id:'storeB',n:'Le rayonniste',x:52,y:24,coat:'#dc2626',seed:'rayonniste u',hs:0,topT:'polo'},{id:'storeC',n:'Caissière n°2',x:67,y:62,coat:'#dc2626',seed:'caissiere 2',hs:5,topT:'polo'}];
  M.labels=()=>['Épicerie','Pâtes & riz','Boissons','Petit-déj','Hygiène'].map((t,i)=>SAT(4+i*11.5,7,t)).join('')+SAT(20,1,'Frais · produits laitiers')+SAT(66,9,'Fruits & légumes')+SAT(60,51,'Caisses')+SAT(1,44,'Crêpes Whaou')+SAT(36,44,'Red Bull')+SAT(84,20,'Caresse Antillaise')}
{const _ns3=npcScript;npcScript=function(id){const L={storeA:["Les crêpes Whaou sont en promo, j’en prends trois paquets.","Toi aussi tu viens de l’IUT ? On vous reconnaît à vos chaussures de sécurité."],storeB:["Je remplis le rayon boissons pour la troisième fois aujourd’hui. Les étudiants adorent la Red Bull.","La Caresse Antillaise ? Tout au fond, à droite des fruits."],storeC:["Caisse n°2 ouverte ! Vous avez la carte U ?","Paiement sans contact accepté, même avec un compte en banque d’étudiant."]};return L[id]?{lines:L[id]}:_ns3(id)}}


/* ================= SUPER U taille réelle (1 m ≈ 2,45 unités) · vue à la première personne ================= */
const PROD={
 coq:['box',.42,.62,.22,'Coquillettes','U','#facc15','#1d4ed8'],spag:['box',.3,.78,.12,'Spaghetti','U','#1d4ed8','#fff'],penne:['box',.42,.6,.22,'Penne rigate','U','#16a34a','#fff'],
 riz:['box',.42,.66,.2,'Riz long','U','#f8fafc','#b91c1c'],sem:['box',.4,.56,.2,'Semoule','U','#f59e0b','#7c2d12'],quin:['box',.36,.5,.18,'Quinoa','Bio','#65a30d','#fff'],
 ravi:['cyl',.2,.44,0,'Raviolis','U','#dc2626','#fde68a'],hari:['cyl',.17,.4,0,'Haricots','U','#15803d','#fff'],thon:['cyl',.18,.14,0,'Thon','U','#0ea5e9','#fff'],mais:['cyl',.17,.36,0,'Maïs','U','#eab308','#14532d'],
 tom:['cyl',.15,.36,0,'Sauce tomate','U','#b91c1c','#fff'],mayo:['cyl',.14,.42,0,'Mayonnaise','U','#fef3c7','#ca8a04'],ketc:['cyl',.12,.55,0,'Ketchup','U','#dc2626','#fff'],
 cer:['box',.56,.82,.2,'Céréales choco','U','#7c2d12','#fde68a'],mues:['box',.5,.76,.18,'Muesli','U','#d97706','#fff'],conf:['cyl',.15,.34,0,'Confiture fraise','U','#be123c','#fff'],
 cafe:['box',.4,.56,.22,'Café moulu','U','#3f2a1d','#fbbf24'],the:['box',.34,.24,.2,'Thé vert','U','#166534','#fff'],choc:['cyl',.18,.42,0,'Chocolat en poudre','U','#78350f','#facc15'],
 pbeur:['box',.5,.18,.3,'Petit beurre','U','#fde68a','#b91c1c'],cook:['box',.46,.3,.22,'Cookies','U','#92400e','#fff'],gauf:['box',.48,.22,.2,'Gaufrettes','U','#f472b6','#fff'],
 tab:['box',.38,.42,.06,'Chocolat noir','U','#1c1917','#facc15'],bonb:['box',.4,.5,.12,'Bonbons','U','#a855f7','#fff'],
 chip:['box',.5,.66,.24,'Chips nature','U','#facc15','#dc2626'],caca:['cyl',.18,.34,0,'Cacahuètes','U','#f59e0b','#7c2d12'],olive:['cyl',.14,.3,0,'Olives','U','#3f6212','#fff'],
 sham:['cyl',.15,.6,0,'Shampoing','U','#0ea5e9','#fff'],gel:['cyl',.14,.58,0,'Gel douche','U','#14b8a6','#fff'],dent:['box',.5,.14,.12,'Dentifrice','U','#f8fafc','#2563eb'],deo:['cyl',.1,.48,0,'Déodorant','U','#334155','#e2e8f0'],
 less:['box',.56,.7,.34,'Lessive','U','#2563eb','#facc15'],vais:['cyl',.13,.62,0,'Liquide vaisselle','U','#22c55e','#fff'],epon:['box',.4,.2,.18,'Éponges','U','#facc15','#16a34a'],
 pq:['box',.82,.62,.42,'Papier toilette','U','#f8fafc','#0ea5e9'],essu:['box',.6,.56,.3,'Essuie-tout','U','#f1f5f9','#16a34a'],
 croq:['box',.62,.8,.26,'Croquettes chat','U','#ea580c','#fff'],patee:['cyl',.18,.14,0,'Pâtée chien','U','#a16207','#fff'],
 vis:['box',.3,.24,.16,'Vis à bois','Brico','#64748b','#facc15'],pile:['box',.24,.36,.08,'Piles AA','U','#16181d','#facc15'],scot:['cyl',.16,.12,0,'Scotch','U','#facc15','#16181d'],ampo:['box',.22,.3,.22,'Ampoule LED','U','#f8fafc','#f59e0b'],
 eau:['box',.9,.75,.6,'Eau minérale','U','#bae6fd','#0369a1'],cola:['cyl',.17,.9,0,'Cola','U','#7f1d1d','#fff'],jus:['box',.36,.72,.24,'Jus d’orange','U','#f97316','#fff'],biere:['box',.8,.5,.55,'Bière blonde','U','#ca8a04','#fff'],sirop:['cyl',.15,.78,0,'Sirop grenadine','U','#be123c','#fff'],
 lait:['box',.36,.64,.36,'Lait demi-écrémé','U','#f8fafc','#2563eb'],yaou:['box',.5,.22,.34,'Yaourts nature','U','#f8fafc','#0ea5e9'],from:['cyl',.26,.12,0,'Camembert','U','#fef9c3','#166534'],beur:['box',.36,.18,.2,'Beurre doux','U','#fde68a','#1d4ed8'],jamb:['box',.5,.08,.34,'Jambon blanc','U','#fecdd3','#be123c'],
 redb:['cyl',.12,.42,0,'Energy drink','','#1e3a8a','#e5e7eb'],crep:['box',.5,.34,.24,'Crêpes','Whaou!','#f59e0b','#7c2d12']};
const AISLES=[['Pâtes',['coq','spag','penne']],['Riz & féculents',['riz','sem','quin']],['Conserves',['ravi','hari','thon','mais']],['Sauces',['tom','mayo','ketc']],['Petit-déjeuner',['cer','mues','conf']],['Café · thé · cacao',['cafe','the','choc']],
 ['Biscuits',['pbeur','cook','gauf']],['Confiserie',['tab','bonb']],['Apéritif',['chip','caca','olive']],['Hygiène',['sham','gel','deo']],['Dentaire',['dent','gel','sham']],['Entretien',['less','vais','epon']],
 ['Papier · ménage',['pq','essu']],['Animaux',['croq','patee']],['Bricolage',['vis','pile','scot','ampo']],['Biscuits apéro',['chip','olive','caca']],['Épicerie sucrée',['conf','bonb','pbeur']],['Épicerie',['coq','ravi','tom']]];
function prodTex(k){const key='prod:'+k;if(T3.tex[key])return T3.tex[key];const p=PROD[k];const cv=document.createElement('canvas');cv.width=128;cv.height=160;const g=cv.getContext('2d');
  g.fillStyle=p[6];g.fillRect(0,0,128,160);const gr=g.createLinearGradient(0,0,128,0);gr.addColorStop(0,'rgba(0,0,0,.18)');gr.addColorStop(.35,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=gr;g.fillRect(0,0,128,160);
  g.fillStyle=p[7];g.fillRect(0,96,128,30);if(p[5]){g.fillStyle='#e11d48';g.beginPath();g.arc(104,24,18,0,7);g.fill();g.fillStyle='#fff';g.font='900 22px sans-serif';g.textAlign='center';g.fillText(p[5].slice(0,6),104,32)}
  g.fillStyle=p[6];g.font='800 15px sans-serif';g.textAlign='center';const w=p[4].split(' ');g.fillText(w.slice(0,2).join(' '),64,116);g.fillStyle=p[7];g.font='800 13px sans-serif';if(w.length>2)g.fillText(w.slice(2).join(' '),64,146);
  g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(48,60,30,24,0,0,7);g.fill();return T3.tex[key]=mkTex(cv)}
function storeProducts(R,place){const geoOf=k=>{const p=PROD[k];return p[0]==='box'?geo('pb'+k,()=>new THREE.BoxGeometry(p[1],p[2],p[3])):geo('pc'+k,()=>new THREE.CylinderGeometry(p[1],p[1],p[2],8,1))};const mats={};
  const cells={};Object.entries(place).forEach(([k,list])=>list.forEach(it=>{const key=k+'|'+Math.floor(it[0]/30)+'_'+Math.floor(it[2]/30);(cells[key]||(cells[key]={k,l:[]})).l.push(it)}));
  Object.values(cells).forEach(({k,l})=>{const p=PROD[k];if(!mats[k]){const t=prodTex(k);mats[k]=new THREE.MeshStandardMaterial({map:t,roughness:p[0]==='box'?.6:.35,metalness:['ravi','hari','thon','mais','patee','redb'].includes(k)?.4:0})}
    let cx=0,cy=0,cz=0;l.forEach(([x,y,z])=>{cx+=x;cy+=y;cz+=z});cx/=l.length;cy/=l.length;cz/=l.length;let r=0;l.forEach(([x,y,z])=>{r=Math.max(r,Math.hypot(x-cx,y-cy,z-cz))});
    const g=geoOf(k).clone();g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),r+1);const im=new THREE.InstancedMesh(g,mats[k],l.length);im.userData.own=1;im.position.set(cx,cy,cz);
    const M4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(1,1,1),v=new THREE.Vector3();l.forEach(([x,y,z,ry],i)=>{e.set(0,ry,0);q.setFromEuler(e);M4.compose(v.set(x-cx,y-cy,z-cz),q,s);im.setMatrixAt(i,M4)});R.add(im)})}
function svgStore(){const W=150,H=110;let s=`<rect width="${W}" height="${H}" fill="#eef0f2"/>`;for(let x=0;x<W;x+=3)s+=`<path d="M${x} 0V${H}" stroke="#dde1e5" stroke-width=".12"/>`;for(let y=0;y<H;y+=3)s+=`<path d="M0 ${y}H${W}" stroke="#dde1e5" stroke-width=".12"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${44+i*10}" y="14" width="2.6" height="52" fill="#94a3b8"/>`;s+=`<rect x="40" y="2" width="106" height="3" fill="#bae6fd"/><rect x="138" y="8" width="8" height="66" fill="#bfdbfe"/>`;
  for(let i=0;i<7;i++)s+=`<rect x="${48+i*13}" y="84" width="2.4" height="9" fill="#475569"/>`;s+=`<rect x="6" y="12" width="28" height="44" fill="#bbf7d0" opacity=".6"/><rect x="6" y="64" width="28" height="12" fill="#fde68a"/><rect x="14" y="108" width="20" height="2" fill="#f26b1d"/>`;return s}
BUILD3D.store=function(R){const W=150,H=110,WH=11,HI=gfxHigh();const place={};const put=(k,x,y,z,ry)=>(place[k]||(place[k]=[])).push([x,y,z,ry]);
  const SH=(x,z,w,d,h,c,o)=>{T3.solids.push([x,z,w,d]);return rbox(R,x,z,w,d,h,c,0,o)};
  /* murs, plafond, éclairage */
  const wm={roughness:.9};[[0,-.6,W,.6],[0,H,W,.6],[-.6,0,.6,H],[W,0,.6,H]].forEach(([x,z,w,d])=>{const m=rbox(R,x,z,w,d,WH,'#e7e3dc',0,wm);m.castShadow=false});
  rbox(R,0,-.2,W,.2,2.2,'#1d4ed8',8.6).castShadow=false;
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({color:'#c9c7c1',side:THREE.DoubleSide}));ce.rotation.x=Math.PI/2;ce.position.set(W/2,WH,H/2);R.add(ce);
  for(let z=8;z<H;z+=12)for(let x=10;x<W;x+=20){const n=new THREE.Mesh(geo('neonS',()=>new THREE.BoxGeometry(7,.15,.9)),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#fffdf5',emissiveIntensity:1.1}));n.position.set(x,WH-.1,z);R.add(n)}
  for(let x=4;x<W;x+=8){rbox(R,x,-.2,.15,.2,WH,'#cbd5e1').castShadow=false}
  /* gondoles centrales : 9 × 2 faces, 5 étagères, articles en façade */
  const LV=[.32,1.42,2.52,3.62,4.72];const LVP=HI?LV:LV.slice(0,4);
  for(let i=0;i<9;i++){const x0=44+i*10,z0=14,L=52;SH(x0,z0,2.6,L,.3,'#64748b');rbox(R,x0+1.2,z0,.2,L,5.6,'#e2e8f0').castShadow=true;rbox(R,x0-.05,z0-.05,2.7,.12,5.7,'#1d4ed8');rbox(R,x0-.05,z0+L-.07,2.7,.12,5.7,'#1d4ed8');
    LV.forEach(y=>{rbox(R,x0,z0,2.6,L,.07,'#cbd5e1',y-.07).castShadow=false;[0,2.6].forEach(xx=>rbox(R,x0+xx-(xx?.03:0),z0,.03,L,.12,'#facc15',y-.05).castShadow=false)});
    [[0,-1,x0+.42],[1,1,x0+2.18]].forEach(([s,dir,xf])=>{const cat=AISLES[(i*2+s)%AISLES.length];const types=cat[1];let z=z0+.3,sec=0;
      while(z<z0+L-.4){const secLen=7+((i*3+s*5+sec)%3)*2;const zEnd=Math.min(z0+L-.3,z+secLen);LVP.forEach((y,li)=>{const k=types[(sec+li)%types.length],p=PROD[k];const fw=(p[0]==='box'?p[1]:p[1]*2)+.04,ph=p[2];let zz=z+fw/2;
          while(zz+fw/2<zEnd){const stack=p[0]==='cyl'&&ph<.2?3:(ph<.25?2:1);for(let q=0;q<stack;q++){put(k,xf+(dir>0?-.05:.05),y+ph/2+q*ph,zz,dir>0?Math.PI/2:-Math.PI/2)}zz+=fw}});z=zEnd+.15;sec++}
      const smt=new THREE.MeshStandardMaterial({map:signTex(cat[0],'#1d4ed8'),emissive:'#ffffff',emissiveMap:signTex(cat[0],'#1d4ed8'),emissiveIntensity:.35});[Math.PI/2,-Math.PI/2].forEach(ry=>{const sg=new THREE.Mesh(geo('aisleSg',()=>new THREE.PlaneGeometry(6,1.3)),smt);sg.position.set(x0+1.3+dir*4.9+(ry>0?.02:-.02),8.4,z0+L/2+(s?8:-8));sg.rotation.y=ry;R.add(sg)})});
    /* tête de gondole promo */
    const pk=['crep','redb','chip','cola','cer','cook','less','coq','tab'][i];SH(x0-.4,z0+L,3.4,2.2,.3,'#dc2626');for(let l=0;l<3;l++){const p=PROD[pk];const fw=(p[0]==='box'?p[1]:p[1]*2)+.04;for(let xx=x0-.2+fw/2;xx<x0+3-fw/2;xx+=fw)for(let r=0;r<3;r++)put(pk,xx,.32+l*1.1+p[2]/2,z0+L+.4+r*.6,0);rbox(R,x0-.4,z0+L,3.4,2.2,.06,'#e5e7eb',.3+l*1.1).castShadow=false}
    const pr=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.1),new THREE.MeshStandardMaterial({map:signTex(i%2?'PROMO':'-30 %','#dc2626'),emissive:'#fff',emissiveMap:signTex(i%2?'PROMO':'-30 %','#dc2626'),emissiveIntensity:.35}));pr.position.set(x0+1.3,4.2,z0+L+2.25);R.add(pr)}
  /* mur réfrigéré au fond (frais) */
  for(let x=40;x<146;x+=6){SH(x,1.2,6,2.4,.2,'#e2e8f0');rbox(R,x,1.2,6,.3,6.2,'#cbd5e1');rbox(R,x+.05,3.55,5.9,.08,5.6,'#bae6fd',.3,{transparent:true,opacity:.22,roughness:.05,metalness:.2});rbox(R,x,1.2,.1,2.4,6.2,'#94a3b8');
    const ks=['lait','yaou','from','beur','jamb'];for(let l=0;l<5;l++){const k=ks[(l+((x-40)/6|0))%5],p=PROD[k];const fw=(p[0]==='box'?p[1]:p[1]*2)+.05;rbox(R,x,1.5,6,2,.05,'#f1f5f9',.5+l*1.1).castShadow=false;for(let xx=x+.2+fw/2;xx<x+5.8-fw/2;xx+=fw){const st=p[2]<.2?2:1;for(let q=0;q<st;q++){put(k,xx,.55+l*1.1+p[2]/2+q*p[2],3.1,0)}}}
    const gl=new THREE.Mesh(geo('frgl',()=>new THREE.PlaneGeometry(5.9,.2)),new THREE.MeshBasicMaterial({color:'#e0f2fe'}));gl.position.set(x+3,6.1,3.4);R.add(gl)}
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(26,1.6),new THREE.MeshStandardMaterial({map:signTex('PRODUITS FRAIS · CRÈMERIE','#0369a1'),emissive:'#fff',emissiveMap:signTex('PRODUITS FRAIS · CRÈMERIE','#0369a1'),emissiveIntensity:.4}));fr.position.set(92,8.3,.2);R.add(fr);
  /* mur boissons à droite */
  for(let z=8;z<74;z+=6){SH(138.5,z,7.5,6,.2,'#e2e8f0');rbox(R,145.6,z,.3,6,6.2,'#cbd5e1');const ks=['eau','cola','jus','biere','sirop'];for(let l=0;l<5;l++){const k=ks[(l+(z/6|0))%5],p=PROD[k];const fw=(p[0]==='box'?p[1]:p[1]*2)+.05;rbox(R,138.5,z,7.2,6,.06,'#cbd5e1',.25+l*1.18).castShadow=false;
    for(let zz=z+.1+fw/2;zz<z+5.9-fw/2;zz+=fw){put(k,138.95,.31+l*1.18+p[2]/2,zz,-Math.PI/2)}}}
  const bs=new THREE.Mesh(new THREE.PlaneGeometry(14,1.6),new THREE.MeshStandardMaterial({map:signTex('BOISSONS','#0284c7'),emissive:'#fff',emissiveMap:signTex('BOISSONS','#0284c7'),emissiveIntensity:.4}));bs.position.set(145.7,8.3,40);bs.rotation.y=-Math.PI/2;R.add(bs);
  /* fruits & légumes */
  const FRUIT=[['#dc2626',.2],['#65a30d',.2],['#f97316',.22],['#facc15',.18],['#ef4444',.2],['#15803d',.26],['#ea580c',.12],['#7c3aed',.16]];const fm={};
  for(let r=0;r<4;r++)for(let c=0;c<2;c++){const x=7+c*14,z=12+r*11;SH(x,z,11,7,.3,'#a16207');const tb=rbox(R,x,z,11,7,1.7,'#92400e');tb.position.y=1;tb.rotation.x=-.12;const f=FRUIT[(r*2+c)%FRUIT.length];
    for(let a=0;a<14;a++)for(let b=0;b<9;b++){const k=f[0]+f[1];(fm[k]||(fm[k]={c:f[0],r:f[1],l:[]})).l.push([x+.5+a*.75+(b%2)*.3,1.95+b*.09+Math.random()*.08,z+.5+b*.72])}
    const lb=new THREE.Mesh(new THREE.PlaneGeometry(3,.9),new THREE.MeshStandardMaterial({map:signTex(['Pommes','Poires bio','Oranges','Citrons','Tomates','Salades','Carottes','Aubergines'][(r*2+c)%8]+' · '+(1+((r+c)%3))+',49 €/kg','#16a34a')}));lb.position.set(x+5.5,2.6,z+7.05);R.add(lb)}
  Object.values(fm).forEach(o=>{const im=new THREE.InstancedMesh(geo('fr'+o.r,()=>new THREE.SphereGeometry(o.r,7,5)),mat(o.c,{roughness:.45}),o.l.length);const M4=new THREE.Matrix4();o.l.forEach(([x,y,z],i)=>{M4.makeTranslation(x,y,z);im.setMatrixAt(i,M4)});im.frustumCulled=false;R.add(im)});
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(18,1.6),new THREE.MeshStandardMaterial({map:signTex('FRUITS & LÉGUMES','#15803d'),emissive:'#fff',emissiveMap:signTex('FRUITS & LÉGUMES','#15803d'),emissiveIntensity:.4}));fl.position.set(20,8.3,.2);R.add(fl);
  /* boulangerie */
  SH(5,62,30,3.4,2.6,'#78350f');rbox(R,5,62,30,.2,3.2,'#bae6fd',2.6,{transparent:true,opacity:.3});const bg=new THREE.InstancedMesh(geo('bagu',()=>new THREE.CylinderGeometry(.1,.1,2.2,8)),mat('#d97706',{roughness:.7}),60);{const M4=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.25,0,0));for(let i=0;i<60;i++){M4.compose(new THREE.Vector3(6+i*.48,3.6,64.4),q,new THREE.Vector3(1,1,1));bg.setMatrixAt(i,M4)}}bg.frustumCulled=false;R.add(bg);
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(14,1.6),new THREE.MeshStandardMaterial({map:signTex('BOULANGERIE','#92400e'),emissive:'#fff',emissiveMap:signTex('BOULANGERIE','#92400e'),emissiveIntensity:.4}));bl.position.set(20,7.4,61.9);R.add(bl);
  /* caisses */
  for(let i=0;i<7;i++){const x=48+i*13;SH(x,84,2.4,9,1.9,'#475569');rbox(R,x-.05,84.6,2.5,6.2,.08,'#111827',1.92).castShadow=false;rbox(R,x+.3,92.2,1.8,.6,.9,'#1f2937',2.1);rbox(R,x+3.2,90,1.4,1.4,1.6,'#334155');
    for(let l=0;l<4;l++)for(let b=0;b<6;b++)put(['tab','bonb','redb','tab'][l],x-.55,.5+l*.5+.2,84.4+b*.55,-Math.PI/2);rbox(R,x-.9,84,.7,3.5,2.4,'#e5e7eb');
    rbox(R,x+1.1,84,.15,.15,7,'#94a3b8');const n=new THREE.Mesh(geo('cnum',()=>new THREE.BoxGeometry(1.4,.9,.3)),new THREE.MeshStandardMaterial({color:'#dc2626',emissive:'#dc2626',emissiveIntensity:.6}));n.position.set(x+1.2,7.4,84.1);R.add(n)}
  /* entrée, accueil, chariots */
  SH(118,98,20,4,2.4,'#1d4ed8');rbox(R,118,98,20,.3,.3,'#facc15',2.4);const ac=new THREE.Mesh(new THREE.PlaneGeometry(10,1.4),new THREE.MeshStandardMaterial({map:signTex('ACCUEIL','#1d4ed8'),emissive:'#fff',emissiveMap:signTex('ACCUEIL','#1d4ed8'),emissiveIntensity:.4}));ac.position.set(128,6.8,98);R.add(ac);
  for(let i=0;i<8;i++){const g=new THREE.Group();g.add(boxM(1.7,1.2,2.6,'#94a3b8',0,1.6,0,{metalness:.7,roughness:.3,transparent:true,opacity:.6}));g.add(boxM(1.7,.12,.12,'#dc2626',0,2.4,-1.4));[[-.7,-1.1],[.7,-1.1],[-.7,1.1],[.7,1.1]].forEach(([a,b])=>g.add(boxM(.16,.3,.16,'#1f2937',a,.15,b)));g.position.set(40+i*.5,0,103);g.rotation.y=Math.PI/2;R.add(g)}
  T3.solids.push([38,101.5,7,3]);
  [14,34].forEach(x=>rbox(R,x-.3,109.6,.6,.6,WH,'#94a3b8'));rbox(R,14,109.7,20,.2,7,'#bae6fd',0,{transparent:true,opacity:.25,roughness:.05});
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(18,4),new THREE.MeshStandardMaterial({map:signTex('Super U · La Fleuriaye','#1d4ed8'),emissive:'#fff',emissiveMap:signTex('Super U · La Fleuriaye','#1d4ed8'),emissiveIntensity:.45}));lg.position.set(24,8.6,109.5);lg.rotation.y=Math.PI;R.add(lg);
  /* palettes promo (Crêpes Whaou, Red Bull) */
  [[30,74,'crep'],[36,70,'redb']].forEach(([x,z,k])=>{SH(x,z,3,3,.3,'#a16207');const p=PROD[k];const fw=(p[0]==='box'?p[1]:p[1]*2)+.03;for(let l=0;l<4;l++)for(let a=x+.2+fw/2;a<x+2.9-fw/2;a+=fw)for(let b=z+.25;b<z+2.9;b+=(p[0]==='box'?p[3]:p[1]*2)+.04)put(k,a,.3+p[2]/2+l*p[2],b,0)});
  storeProducts(R,place)};
{const M=MAPS.store;M.W=150;M.H=110;M.npcs=()=>[{id:'cashier',n:'La caisse',x:51.8,y:89,coat:'#dc2626',seed:'caisse'},{id:'brico',n:'Rayon bricolage',x:131,y:42,coat:'#16a34a',seed:'brico'},{id:'storeA',n:'Une cliente',x:21,y:30,coat:'#db2777',seed:'cliente super u',hs:3,topT:'veste'},{id:'storeB',n:'Le rayonniste',x:70.3,y:24,coat:'#dc2626',seed:'rayonniste u',hs:0,topT:'polo'},{id:'storeC',n:'Caissière n°2',x:64.8,y:89,coat:'#dc2626',seed:'caissiere 2',hs:5,topT:'polo'},...(ST?ST.studs.store:[])];
  M.labels=()=>[['Fruits & légumes',8,8],['Frais',80,6],['Boissons',134,6],['Caisses',90,80],['Boulangerie',8,58]].map(([t,x,y])=>SAT(x,y,t,150,110)).join('');M.decor=[{card:'Crêpes Whaou !',x:26,y:76,w:4},{card:'Canette de Red Bull',x:40,y:74,w:3},{card:'Caresse Antillaise',x:128,y:70,w:4}];
  M.exits=[{x:24,y:107.5,r:3.5,to:'campus',spawn:{x:139,y:57},label:'Sortie'}];M.start={x:24,y:100}}
function fpMode(){return !!(T3&&ST&&!T3.menu&&(ST.map==='store'||stS().fp!==0)&&!T3.fight&&!stS().v2d)}


/* ===== matériaux réalistes des intérieurs ===== */
function plasterTex(){return texOf('plaster2',()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#f2f2f2';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.05})`;g.fillRect(Math.random()*256,Math.random()*256,2,2)}g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,250,256,6);return c},4)}
function realFloor(fl,id,W,H){const kind=id==='atelier'?'concrete':id==='mrc'||id==='tournoi'?'sport':id==='cachee'?'concrete':'tile';
  const t=texOf('flr2'+kind,()=>{const S=512,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');let sd=5;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
    if(kind==='tile'){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=190+(r()*16|0);g.fillStyle=`rgb(${v},${v-7},${v-18})`;g.fillRect(i*128,j*128,128,128);for(let k=0;k<500;k++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},.05)`;g.fillRect(i*128+r()*128,j*128+r()*128,2,2)}}
      g.fillStyle='#9a958c';for(let i=0;i<=4;i++){g.fillRect(i*128-1.5,0,3,S);g.fillRect(0,i*128-1.5,S,3)}}
    else if(kind==='concrete'){g.fillStyle='#8d8f91';g.fillRect(0,0,S,S);for(let k=0;k<40;k++){const x=r()*S,y=r()*S,R0=30+r()*90;const G=g.createRadialGradient(x,y,0,x,y,R0);G.addColorStop(0,`rgba(${r()<.5?60:170},${r()<.5?60:170},${r()<.5?60:170},.12)`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}
      for(let k=0;k<12000;k++){g.fillStyle=`rgba(0,0,0,${r()*.08})`;g.fillRect(r()*S,r()*S,1.5,1.5)}g.strokeStyle='rgba(40,40,40,.25)';g.lineWidth=2;g.strokeRect(1,1,S-2,S-2)}
    else{g.fillStyle='#3b4a5c';g.fillRect(0,0,S,S);for(let k=0;k<14000;k++){g.fillStyle=`rgba(255,255,255,${r()*.06})`;g.fillRect(r()*S,r()*S,1.5,1.5)}}
    return c});t.encoding=THREE.sRGBEncoding;const t2=t.clone();t2.needsUpdate=true;const rep=kind==='tile'?6:kind==='concrete'?12:10;t2.repeat.set(W/rep,H/rep);
  fl.userData.real=1;fl.material.map=t2;fl.material.color.set('#ffffff');fl.material.roughness=kind==='tile'?.35:kind==='concrete'?.6:.8;fl.material.metalness=kind==='tile'?.05:0;fl.material.needsUpdate=true}
function grainPass(R,c0){const t=texOf('grain3',()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#f0f0f0';g.fillRect(0,0,128,128);for(let i=0;i<4000;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.09})`;g.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}for(let i=0;i<6;i++){g.fillStyle='rgba(0,0,0,.04)';g.fillRect(0,Math.random()*128,128,2)}return c},2);
  for(let i=c0;i<R.children.length;i++)R.children[i].traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;const M=o.material;if(M.map||M.transparent||!M.isMeshStandardMaterial||(M.emissive&&M.emissive.getHex()))return;if(!M.userData.gr){M.map=t;M.roughness=Math.max(M.roughness,.75);M.userData.gr=1;M.needsUpdate=true}})}
/* présentoirs d'exposition : pièces usinées sur socle (remplacent les panneaux de cartes) */
function standee(R,cid,x,z,w,y0=0){const g=new THREE.Group();const h=hsh(String(cid));const pw=Math.max(1.1,Math.min(1.8,w*.42));
  const pl=new THREE.Mesh(new THREE.BoxGeometry(pw,2.1,pw),new THREE.MeshStandardMaterial({color:'#e7e5e0',roughness:.7}));pl.position.y=1.05;g.add(pl);
  const top=new THREE.Mesh(new THREE.BoxGeometry(pw+.08,.06,pw+.08),new THREE.MeshStandardMaterial({color:'#3f3f46',roughness:.4}));top.position.y=2.13;g.add(top);
  const metal=new THREE.MeshStandardMaterial({color:['#b8bec6','#c9a46a','#9aa3ad','#d4d4d8'][h%4],metalness:.85,roughness:.28});const ty=(h>>>3)%4,o=new THREE.Group();o.position.y=2.16;
  if(ty===0){const d=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.18,28),metal);d.position.y=.12;o.add(d);for(let i=0;i<16;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.1,.18,.12),metal);const a=i/16*6.283;t.position.set(Math.cos(a)*.47,.12,Math.sin(a)*.47);t.rotation.y=-a;o.add(t)}const hb=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.3,16),metal);hb.position.y=.18;o.add(hb)}
  else if(ty===1){[[.16,.5,.25],[.11,.4,.7],[.08,.3,1.05]].forEach(([r0,l,y])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r0,r0,l,20),metal);c.position.y=y;o.add(c)})}
  else if(ty===2){const a=new THREE.Mesh(new THREE.BoxGeometry(.8,.12,.5),metal);a.position.y=.06;o.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.12,.6,.5),metal);b.position.set(-.34,.36,0);o.add(b);const hl=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.14,12),new THREE.MeshStandardMaterial({color:'#18181b'}));hl.position.set(.2,.08,0);o.add(hl)}
  else{const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.1,14,28),metal);t.rotation.x=Math.PI/2;t.position.y=.12;o.add(t);const in2=new THREE.Mesh(new THREE.TorusGeometry(.17,.06,10,24),metal);in2.rotation.x=Math.PI/2;in2.position.y=.12;o.add(in2)}
  o.rotation.y=h%7;g.add(o);const lab=new THREE.Mesh(new THREE.PlaneGeometry(pw*.7,.18),new THREE.MeshStandardMaterial({color:'#1f2937',metalness:.5,roughness:.4}));lab.position.set(0,1.6,pw/2+.005);g.add(lab);
  g.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}});g.position.set(x,y0,z);R.add(g);return g}
/* ===== Nantes centre : château des ducs, tour LU, cours Saint-Pierre ===== */
{const sv=svgBouffay;svgBouffay=function(){let s=sv();s+=`<rect x="172" y="0" width="${BF.W-172}" height="80" fill="#8fb36a"/><rect x="186" y="2" width="96" height="76" rx="4" fill="#5b8db0"/><rect x="194" y="8" width="80" height="62" fill="#d9cfbd"/><rect x="226" y="70" width="12" height="10" fill="#8b6a4a"/>`;
  for(let i=0;i<22;i++)s+=`<circle cx="${176+i*5}" cy="78" r="1.5" fill="#4d7a35"/>`;return s}}
{const lb=MAPS.bouffay.labels;MAPS.bouffay.labels=()=>lb()+SAT(200,4,'Château des ducs de Bretagne',BF.W,BF.H)+SAT(250,BF.cZ+21,'Le Lieu Unique · tour LU',BF.W,BF.H)}
{const fb=BUILD3D.bouffay;BUILD3D.bouffay=function(R,W,H){fb(R,W,H);
  const st=new THREE.MeshStandardMaterial({color:'#e8e0cf',roughness:.9,map:plasterTex()}),sl=new THREE.MeshStandardMaterial({color:'#3f4650',roughness:.6});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(96,76),new THREE.MeshStandardMaterial({color:'#3e6f8c',roughness:.08,metalness:.3}));water.rotation.x=-Math.PI/2;water.position.set(234,.06,40);water.userData.noSolid=1;R.add(water);
  [[186,2,96,4],[186,74,40,4],[238,74,44,4],[186,2,4,76],[278,2,4,76]].forEach(s=>T3.solids.push(s));
  const wall=(x,z,w,d,h)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),st);b.position.set(x+w/2,h/2,z+d/2);b.castShadow=b.receiveShadow=true;R.add(b);T3.solids.push([x,z,w,d]);
    const n=Math.floor(Math.max(w,d)/2.4);for(let i=0;i<n;i++){const c=new THREE.Mesh(geo('crn',()=>new THREE.BoxGeometry(1.2,1.1,1.2)),st);if(w>d)c.position.set(x+1.2+i*2.4,h+.55,z+d/2);else c.position.set(x+w/2,h+.55,z+1.2+i*2.4);R.add(c)}};
  wall(194,8,80,3,14);wall(194,8,3,62,14);wall(271,8,3,62,14);wall(194,67,32,3,14);wall(238,67,36,3,14);
  [[195,9],[273,9],[195,69],[273,69],[226,69],[238,69]].forEach(([x,z],i)=>{const r=i>3?4:6,h=i>3?17:20;const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.08,h,24),st);t.position.set(x,h/2,z);t.castShadow=true;R.add(t);T3.solids.push([x-r,z-r,2*r,2*r]);
    const ro=new THREE.Mesh(new THREE.ConeGeometry(r*1.12,r*1.5,24),sl);ro.position.set(x,h+r*.75,z);ro.castShadow=true;R.add(ro)});
  bldg(R,206,16,44,16,22,'#ece3d0','#56708a','#57534e',{noHvac:true,st:'stone'});
  const br=new THREE.Mesh(new THREE.BoxGeometry(10,.6,12),new THREE.MeshStandardMaterial({color:'#6b4f36',roughness:.85}));br.position.set(232,.3,76);br.userData.noSolid=1;R.add(br);
  for(let x=176;x<284;x+=12){tree(R,x,84,.8)}
  const lu=new THREE.Group();const lb=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.6,30,8),new THREE.MeshStandardMaterial({color:'#d8cdb8',roughness:.8,map:plasterTex()}));lb.position.y=15;lu.add(lb);
  const cu=new THREE.Mesh(new THREE.SphereGeometry(3.4,16,10,0,6.283,0,1.6),new THREE.MeshStandardMaterial({color:'#7a8a6a',metalness:.5,roughness:.4}));cu.position.y=30;lu.add(cu);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(5,1.6),new THREE.MeshStandardMaterial({map:signTex('LU','#1e3a8a'),emissive:'#fff',emissiveMap:signTex('LU','#1e3a8a'),emissiveIntensity:.5}));sg.position.set(0,24,3.6);lu.add(sg);
  lu.position.set(262,0,116);lu.traverse(q=>{if(q.isMesh)q.castShadow=true});R.add(lu);T3.solids.push([258.5,112.5,7,7]);
  const kiosk=new THREE.Group();kiosk.add(boxM(6,3,4,'#7c2d12',0,1.5,0));kiosk.add(boxM(7,.3,5,'#fef3c7',0,3.2,0));const ks=new THREE.Mesh(new THREE.PlaneGeometry(5,1),new THREE.MeshStandardMaterial({map:signTex('CRÊPES · GALETTES','#7c2d12'),emissive:'#fff',emissiveMap:signTex('CRÊPES · GALETTES','#7c2d12'),emissiveIntensity:.4}));ks.position.set(0,2.4,2.02);kiosk.add(ks);kiosk.position.set(186,0,36);R.add(kiosk);T3.solids.push([183,34,6,4])}}
{const fn=MAPS.bouffay.npcs;MAPS.bouffay.npcs=()=>[...fn(),
  {id:'guide',n:'Guide du château',x:232,y:86,coat:'#1e3a8a',seed:'guide chateau ducs',topT:'veste',fem:true,hs:12},
  {id:'crepier',n:'Crêpier',x:186,y:42,coat:'#7c2d12',seed:'crepier nantes',topT:'tshirt',hs:4},
  {id:'luguide',n:'Médiatrice du Lieu Unique',x:262,y:86,coat:'#334155',seed:'mediatrice lieu unique',topT:'chemise',fem:true,hs:7},
  {id:'erasmus',n:'Étudiant Erasmus perdu',x:204,y:86,coat:'#0f766e',seed:'erasmus student',topT:'hoodie',hs:3},
  {id:'rue',n:'Musicien de rue',x:178,y:56,coat:'#3f3f46',seed:'musicien de rue nantes',topT:'veste',hs:9},
  {id:'wattman',n:'Conductrice de tram',x:34,y:88,coat:'#16a34a',seed:'conductrice tram',topT:'polo',fem:true,hs:5}]}
{const NANTES=['crepier','guide','luguide','erasmus','rue','wattman'];const _n3=npcScript;npcScript=function(id){if(!NANTES.includes(id))return _n3(id);const q=questHook(id);if(q)return q;
  if(id==='crepier')return{lines:['Galette-saucisse ou crêpe beurre-sucre ? Ici, c’est fait maison.'],choices:[{t:'Galette-saucisse (5 🎟)',go:()=>{if(S.t<5)return{lines:['Il te manque des tickets, désolé.']};S.t-=5;save();tixAll();return{lines:['Et voilà, bien chaude. *Tu reprends des forces.*']}}},{t:'Non merci',go:()=>({lines:['À la prochaine !']})}]};
  if(id==='guide')return{lines:['Bienvenue au château des ducs de Bretagne. Les remparts se visitent librement, le musée raconte l’histoire de Nantes.']};
  if(id==='luguide')return{lines:['Le Lieu Unique, c’est l’ancienne biscuiterie LU, devenue une scène nationale. La tour, c’est l’emblème de Nantes.']};
  if(id==='erasmus')return{lines:['Hi! Sorry, I’m a bit lost… I’m looking for the castle and a good bar.']};
  if(id==='rue')return{lines:['*joue un air à l’accordéon* Une pièce pour l’artiste ?']};
  if(id==='wattman')return{lines:['Ligne 1, direction François Mitterrand. Attention à la fermeture des portes.']};
  return _n3(id)}}
QS.push(
 {id:'ducs',n:'Le château des ducs',giver:'guide',where:'Nantes · château',ch:'side',intro:["Un groupe scolaire arrive et mon collègue est malade. Tu m’aides à préparer la visite ?"],
  steps:[Q('guide','Réponds à la guide','Le château des ducs de Bretagne est associé surtout à…',['Anne de Bretagne, deux fois reine de France','Napoléon','Louis XIV'],0,'Anne de Bretagne y est née en 1477. Elle a épousé successivement Charles VIII puis Louis XII.'),
   Q('guide','Deuxième question de la guide','La pierre blanche des remparts et du Grand Logis, c’est…',['Du tuffeau, un calcaire tendre de la vallée de la Loire','Du granit rose','Du béton'],0,'Le tuffeau se taille facilement, mais il est poreux et s’altère : il faut le restaurer régulièrement.')],rew:{t:70,free:1}},
 {id:'lu',n:'Le moule à petit-beurre',giver:'luguide',where:'Nantes · Lieu Unique',ch:'side',intro:["Pour l’expo sur l’histoire de la biscuiterie, il nous faudrait un moule de petit-beurre en métal. Toi qui étudies l’usinage…"],
  steps:[Q('luguide','Une question pour commencer','LU, ce sont les initiales de…',['Lefèvre-Utile, les fondateurs de la biscuiterie','Loire Usinage','Les Usines Unies'],0,'Jean-Romain Lefèvre et Pauline-Isabelle Utile ont fondé la biscuiterie à Nantes au XIXᵉ siècle.'),
   {npc:'luguide',t:'Usine le moule au Tour CN (12/20 min), puis rapporte-le au Lieu Unique',need:needMach('needle',12),needLines:["Le moule n’est pas encore prêt ? Les visiteurs arrivent samedi."],lines:["Quatre « oreilles », quarante-huit dents… Il est parfait. Il sera exposé avec ton nom sur le cartel."]}],rew:{t:110}},
 {id:'lost',n:'Lost in Nantes',giver:'erasmus',where:'Nantes · centre',ch:'side',intro:["I just arrived from Valencia for a semester at the IUT. Can you show me around?"],
  steps:[{npc:'guide',t:'Présente l’étudiant Erasmus à la guide du château',lines:["Welcome to Nantes! *lui donne un plan* Le château, puis le Bouffay. Facile."]},{npc:'bar3',t:'Emmène-le au Callaway, dans la rue de la Juiverie',lines:["Un Erasmus ? Première tournée offerte… en sirop, il a cours demain."]},{npc:'erasmus',t:'Reviens voir l’étudiant Erasmus',lines:["Thank you so much! See you at the IUT. ¡Hasta luego!"]}],rew:{t:60}},
 {id:'pupitre',n:'Le pupitre cassé',giver:'rue',where:'Nantes · centre',ch:'side',intro:["Mon pupitre à partitions s’est cassé net. La pièce de serrage, tu saurais la refaire ?"],
  steps:[{npc:'rue',t:'Usine la pièce de serrage à la fraiseuse (10/20 min), puis rapporte-la',need:needMach('cote',10),needLines:["Pas encore la pièce ? Je joue de mémoire en attendant…"],lines:["Ça serre, ça tient, ça ne bouge plus. Ce morceau-là, c’est pour toi."]}],rew:{t:60,free:1}},
 {id:'freinage',n:'Le freinage du tram',giver:'wattman',where:'Nantes · arrêt Bouffay',ch:'side',intro:["Tu fais de la méca ? On a un nouveau stagiaire qui ne comprend rien au freinage. Explique-lui."],
  steps:[Q('wattman','Réponds à la conductrice','Quand un tram freine, il récupère de l’énergie grâce au…',['Freinage électrique : les moteurs deviennent des génératrices','Frottement des patins uniquement','Vent'],0,'En freinage par récupération, le moteur fonctionne en génératrice et renvoie l’énergie sur la ligne.')],rew:{t:50}},
 {id:'soiree',n:'La soirée de la promo',giver:'deleg',req:s=>qDone('audit'),ch:'main',where:'Département GMP',intro:["La halle est sauvée ! Soirée de promo vendredi au Bouffay. Tu t’occupes des invitations ?"],
  steps:[{npc:'lucas',t:'Invite Lucas Morel (halle technologique)',lines:["Moi ? À la soirée de la promo ? … Merci. Vraiment. Je viendrai."]},{npc:'t:Younes El Gazi',t:'Invite Younes El Gazi (département GMP)',lines:["Je passerai en début de soirée. Montre-leur la vidéo de la Bellotti, ça fera rire tout le monde."]},
   {npc:'bar3',t:'Retrouve toute la promo au Callaway, rue de la Juiverie',lines:["*La salle est pleine. Quelqu’un a projeté la vidéo de la Bellotti sur le mur.*","*Lucas trinque avec la promo. Le délégué lève son verre : « À la halle ! »*"]}],rew:{t:150,free:2}}
);
QS.forEach(q=>{if(!q.ch)q.ch='side'});
/* ===== MRC League : les combats continuent sans toi ===== */
function mrcAutoFight(silent){if(typeof STUDENT_IDS==='undefined'||!S)return null;const ids=STUDENT_IDS.filter(id=>CARDS[id]);if(ids.length<2)return null;const rec=S.mrcRec||{};
  const cnt=id=>(rec[id]?rec[id].w+rec[id].l:0);const pool=shuffle([...ids]).sort((a,b)=>cnt(a)-cnt(b)).slice(0,12);const A=pool[Math.random()*pool.length|0];let B=pool[Math.random()*pool.length|0];let g=0;while(B===A&&g++<20)B=pool[Math.random()*pool.length|0];if(A===B)return null;
  const pa=mrcProb(A,B),w=Math.random()<pa?A:B,l=w===A?B:A;const ws=statsOf(w);const meth=['K.O.','soumission','décision','TKO'][ws.style==='Lutteur'?(Math.random()<.6?1:2):ws.style==='Frappeur'?(Math.random()<.6?0:3):Math.random()*4|0];
  const pool2=ws.style==='Lutteur'?['lut','def','phy','lut']:ws.style==='Frappeur'?['fra','tec','vit','fra']:['fra','lut','tec','def','vit','phy'];const dw={};const n=meth==='décision'?1:2;for(let i=0;i<n;i++){const k=pool2[Math.random()*pool2.length|0];dw[k]=(dw[k]||0)+1}adjStats(w,dw);
  const dl={};if(Math.random()<.5){dl[['vit','def','phy','tec'][Math.random()*4|0]]=-1;adjStats(l,dl)}mrcRecord(w,l);
  const nm=id=>{const c=CARDS[id];return c&&c.stu?`${c.stu.pre} ${c.stu.nom}`:(c?c.n:id)};const up=Object.entries(dw).map(([k,v])=>`+${v} ${k.toUpperCase()}`).join(' ');
  const e={w:nm(w),l:nm(l),m:meth,up,surprise:(w===A?pa:1-pa)<.35,t:Date.now()};S.mrcLog=[e,...(S.mrcLog||[])].slice(0,40);S.mrcT=Date.now();save();
  if(!silent&&!(T3&&T3.fight)&&document.querySelector('#story.on'))toast(`🥊 MRC League : ${e.w} bat ${e.l} (${meth})${e.surprise?' · surprise !':''}`,3600);return e}
function mrcCatchUp(){if(!S)return;const now=Date.now();if(!S.mrcT){S.mrcT=now;return}const n=Math.min(12,Math.floor((now-S.mrcT)/(20*60000)));if(n<=0)return;for(let i=0;i<n;i++)mrcAutoFight(true);S.mrcT=now;save();setTimeout(()=>toast(`🥊 Pendant ton absence : ${n} combat${n>1?'s':''} à la MRC League (téléphone → MRC Live)`,4500),2500)}
function openMrcLive(){const L=S.mrcLog||[];modal(`<div class="mbox qlog"><h3>🥊 MRC Live</h3><p class="note">Les combats continuent même quand tu n’es pas à la MRC.</p>${L.length?L.slice(0,25).map(e=>`<div class="qrow"><div><b>${e.w} <span style="color:var(--muted);font-weight:500">bat</span> ${e.l}</b><small>${e.m}${e.surprise?' · surprise':''} · ${new Date(e.t).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</small><p>📈 ${e.up}</p></div></div>`).join(''):'<p class="note">Aucun combat pour l’instant.</p>'}<div class="acts"><button class="btn" data-x>Fermer</button></div></div>`)}
setTimeout(mrcCatchUp,4000);setInterval(()=>{if(document.hidden)return;if(T3&&T3.fight)return;mrcAutoFight(false)},75000);
/* ===== personnages de l'histoire principale ===== */
{const fa=MAPS.atelier.npcs;MAPS.atelier.npcs=()=>{const l=fa();const q=qsS().nuit;if(q&&(q.st>=1||q.done)){const M=MAPS.atelier;l.push({id:'lucas',n:'Lucas Morel · 1re année',x:(M.W||100)*.78,y:(M.H||75)*.72,coat:'#475569',seed:'lucas morel premiere annee',topT:'hoodie',hs:3})}return l};
 const fh=MAPS.hall.npcs;MAPS.hall.npcs=()=>{const l=fh();const q=qsS().audit;if(q&&!q.done){l.push({id:'audit',n:'Hélène Verdier · cabinet Optimax',x:96,y:44,coat:'#1f2937',seed:'helene verdier auditrice',topT:'blouse',fem:true,hs:12})}return l}}
const _ns2=npcScript;npcScript=function(id){if(id==='lucas')return questHook(id)||{lines:['…']};if(id==='audit')return questHook(id)||{lines:['Je vous écoute.']};return _ns2(id)};
/* ===== cinématiques ===== */
function cine(title,lines){return new Promise(res=>{let el=document.getElementById('cine');if(!el){el=document.createElement('div');el.id='cine';document.body.appendChild(el)}
  if(document.pointerLockElement)document.exitPointerLock();if(ST)ST.cine=ST.cine||'story';el.innerHTML=`<div class="cbar"></div><div class="cin"><small>${title[0]}</small><h2>${title[1]}</h2><p id="cineP"></p><button id="cineN">Continuer</button></div><div class="cbar b"></div>`;el.classList.add('on');
  let i=0,tm=null;const P=el.querySelector('#cineP');const show=()=>{clearInterval(tm);const t=lines[i];let k=0;P.textContent='';P.classList.remove('done');tm=setInterval(()=>{k+=2;P.textContent=t.slice(0,k);if(k>=t.length){clearInterval(tm);P.classList.add('done')}},22)};
  const next=e=>{if(e)e.stopPropagation();if(!P.classList.contains('done')){clearInterval(tm);P.textContent=lines[i];P.classList.add('done');return}i++;if(i>=lines.length){el.classList.remove('on');document.removeEventListener('keydown',kd,true);if(ST&&ST.cine==='story')ST.cine=null;setTimeout(res,300);return}show()};
  const kd=e=>{if(['Enter',' ','e','E','Escape'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();next()}};document.addEventListener('keydown',kd,true);el.onclick=next;show()})}
const BEATS=[
 ['prologue',s=>!s.intro,['Carquefou · septembre','Prologue'],["La halle technologique de l’IUT a vingt-cinq ans. Deux mille mètres carrés de machines, de copeaux et d’huile de coupe.","Chaque année, des centaines d’étudiants y apprennent à transformer un dessin en pièce. À tenir une cote au centième. À rater, puis à recommencer.","Cette année, quelqu’un a ouvert un tableur et s’est demandé combien elle coûtait.","Tu fais ta rentrée en BUT Génie Mécanique et Productique. Tu ne le sais pas encore, mais cette année va décider de l’avenir de la halle."]],
 ['mail',s=>piecesFound()>=1,['Mail interne · 8 h 02','Objet : audit de la halle technologique'],["« Chers collègues, chers étudiants. Le rectorat a mandaté le cabinet Optimax pour évaluer le coût de la halle technologique. Décision attendue en décembre. »","« L’Animation Puzzle sera notre vitrine : chaque pièce prouvera ce que vous savez faire. Je compte sur vous. — Pierre Malige, chef de département GMP. »","Dans le couloir, plus personne ne parle de la soirée de jeudi. Tout le monde parle de l’audit."]],
 ['puzzle',s=>piecesFound()>=4,['Département GMP · 17 h 40','Les quatre pièces'],["Les quatre pièces s’emboîtent sur la table du délégué. Il manque encore une chose : convaincre celui qui a lancé le projet.","Pierre Malige t’attend. Il ne fera pas de cadeau : il veut voir si la promo est prête pour l’audit."]],
 ['nuit0',s=>!!s.won.cheffe,['Halle technologique · 22 h 47','La nuit à la halle'],["Le bâtiment est vide. Seuls les néons de secours éclairent les allées.","Un bruit sec, une alarme. Puis plus rien.","Le lendemain matin, la Bellotti affiche un défaut broche. Une pièce à moitié usinée est encore dans l’étau.","À trois semaines de l’audit."]],
 ['audit0',s=>qDone('nuit'),['Hall de l’IUT · 9 h 00','L’audit'],()=>["Elle est arrivée en avance. Tailleur sombre, classeur épais, aucun sourire.","Hélène Verdier ne connaît pas la différence entre une fraise et un foret. Elle connaît la différence entre une dépense et un investissement.",(stS().flags||{}).lucasTruth?"Lucas t’a envoyé un message à 7 h : « Merci d’être venu avec moi chez Malige. Je serai au fond du hall. »":"Lucas t’a envoyé un message à 7 h : « Merci pour l’autre soir. Je ne l’oublierai pas. »"]],
 ['epilogue',s=>qDone('diplome'),['Théâtre de la Fleuriaye · juin','Épilogue'],()=>["La salle est pleine. Les familles, les profs, quelques entreprises au fond. Sur l’écran, une photo de la halle technologique, éclairée, ouverte.","On appelle les noms un par un. Quand vient le tien, tu penses aux cotes ratées, aux duels perdus, à la nuit où la Bellotti s’est tue.",(stS().flags||{}).lucasTruth?"Au troisième rang, Lucas applaudit plus fort que tout le monde. Il a gardé sa place en 1re année, et il présente maintenant la check-list de démarrage aux nouveaux.":"Au troisième rang, Lucas applaudit plus fort que tout le monde. Il ne l’a jamais dit à personne, mais il n’a plus jamais lancé un cycle sans vérifier deux fois.",(qDone('papi')?"Près de la sortie, le papi du bourg, en veste du dimanche. « Tourneur, comme moi », dit-il en te serrant la main.":"Pierre Malige termine son discours par une phrase simple : « Une cote, c’est une promesse. Tenez-les. »"),"TOLÉRANCE — merci d’avoir joué."]]];
function storyBeat(){if(!ST||!document.querySelector('#story.on')||ST.dlg||ST.cine||ST.phone||document.querySelector('#modal.on')||document.querySelector('#cine.on'))return;const s=stS();s.beats=s.beats||{};
  for(const [k,cond,title,lines] of BEATS){if(s.beats[k]||k==='prologue')continue;let ok=false;try{ok=cond(s)}catch(e){}if(!ok)continue;s.beats[k]=1;save();cine(title,typeof lines==='function'?lines():lines).then(()=>{try{trackRender();renderStory()}catch(e){}});return}}
setInterval(storyBeat,1500);
/* ===== campus agrandi : mise à l'échelle des données ===== */
(function(){const M=MAPS.campus;M.W=200*CS;M.H=150*CS;const sv=M.svg;M.svg=()=>`<g transform="scale(${CS})">${sv()}</g>`;
  M.exits.forEach(e=>{e.x*=CS;e.y*=CS;e.r=(e.r||3.5)*1.25});M.start={x:M.start.x*CS,y:M.start.y*CS};(M.decor||[]).forEach(d=>{d.x*=CS;d.y*=CS});
  const np=M.npcs;M.npcs=()=>np().map(n=>{if(n._cs||n.gift)return n;n.x*=CS;n.y*=CS;n._cs=1;return n});
  Object.values(MAPS).forEach(X=>(X.exits||[]).forEach(e=>{if(e.to==='campus'&&e.spawn&&!e.spawn._cs){e.spawn={x:e.spawn.x*CS,y:e.spawn.y*CS,_cs:1}}}));
  if(DEST.campus&&DEST.campus[1])DEST.campus[1]={x:DEST.campus[1].x*CS,y:DEST.campus[1].y*CS}})();
