/* =================== v58 : décors très détaillés, couleurs, grandes machines, références de la promo =================== */
/* ---------- outils de construction ---------- */
function ctex58(k,w,h,draw){const key='v58'+k;if(T3.tex[key])return T3.tex[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=mkTex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return T3.tex[key]=t}
function rnd58(s){let sd=s||7;return()=>(sd=(sd*16807)%2147483647)/2147483647}
function bx58(R,w,h,d,c,x,y,z,o,ry){const m=boxM(w,h,d,c,x,y,z,o);if(ry)m.rotation.y=ry;R.add(m);return m}
function cy58(R,r,h,c,x,y,z,o,seg=16,rx=0,rz=0,r2){const m=new THREE.Mesh(geo('c58_'+r+'_'+(r2??r)+'_'+h+'_'+seg,()=>new THREE.CylinderGeometry(r,r2??r,h,seg)),o&&o.isMaterial?o:mat(c,o));m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=true;m.receiveShadow=true;R.add(m);return m}
function pl58(R,w,h,M,x,y,z,ry=0,rx=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M);m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;R.add(m);return m}
function texM58(t,o){const M=new THREE.MeshStandardMaterial({map:t,roughness:.75,...(o||{})});M.userData.ds=1;return M}
function emM58(t,k=.6){const M=new THREE.MeshStandardMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:k,roughness:.5});M.userData.ds=1;return M}
function sign58(R,t,x,y,z,w,h,ry=0,bg='#1f2937',fg='#ffffff',em=.25,ds=false){const tx=signTex(t,bg,fg,w/h);const M=new THREE.MeshStandardMaterial({map:tx,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:em,roughness:.6,side:ds?THREE.DoubleSide:THREE.FrontSide});M.userData.ds=1;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M);m.position.set(x,y,z);m.rotation.y=ry;R.add(m);return m}
function boxUV58(w,h,d,s){const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv;const F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*F[f][0]/s,uv.getY(k)*F[f][1]/s)}uv.needsUpdate=true;return g}
function shine58(R,c0){for(let i=c0;i<R.children.length;i++)R.children[i].traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&o.material.metalness>=.3)o.material.userData.gr=1})}
/* rot : place des boîtes dans un repère tourné (sans groupe → fusion possible) */
function rot58(R,x,z,ry){const s=Math.sin(ry),c=Math.cos(ry);return(w,h,d,col,lx,y,lz,o)=>{const m=boxM(w,h,d,col,x+lx*c+lz*s,y,z-lx*s+lz*c,o);m.rotation.y=ry;m.userData.noSolid=1;R.add(m);return m}}
function aabb58(x,z,ry,w,d){const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry));const W=w*c+d*s,D=w*s+d*c;return[x-W/2,z-D/2,W,D]}

/* ---------- textures ---------- */
const brickTex58=()=>ctex58('brick',256,256,(g,w,h)=>{g.fillStyle='#7a5244';g.fillRect(0,0,w,h);const rows=14,bh=h/rows,bw=w/4,r=rnd58(3);
  for(let j=0;j<rows;j++)for(let i=-1;i<5;i++){const x=i*bw+(j%2?bw/2:0);const c=[140+r()*45,62+r()*28,46+r()*22].map(Math.round);g.fillStyle=`rgb(${c})`;g.fillRect(x+2,j*bh+2,bw-4,bh-4);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x+2,j*bh+bh-5,bw-4,3)}});
const woodTex58=()=>ctex58('woodclad',256,256,(g,w,h)=>{const r=rnd58(5);g.fillStyle='#2a1d14';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){const c=[150+r()*30,104+r()*22,66+r()*16].map(Math.round);g.fillStyle=`rgb(${c})`;g.fillRect(i*32+2,0,28,h);g.strokeStyle='rgba(60,35,15,.25)';for(let k=0;k<6;k++){g.beginPath();g.moveTo(i*32+4+r()*24,0);g.bezierCurveTo(i*32+r()*28,h*.3,i*32+r()*28,h*.7,i*32+4+r()*24,h);g.stroke()}}});
const corrTex58=()=>ctex58('corr',128,128,(g,w,h)=>{for(let x=0;x<w;x++){const v=Math.sin(x/w*Math.PI*16);const l=Math.round(172+v*34);g.fillStyle=`rgb(${l-10},${l},${l+12})`;g.fillRect(x,0,1,h)}g.fillStyle='rgba(0,0,0,.05)';const r=rnd58(9);for(let i=0;i<50;i++)g.fillRect(r()*w,r()*h,1,8)});
function floorTex58(kind,col){return ctex58('fl'+kind+(col||''),512,512,(g,S)=>{const r=rnd58(kind.length*31+5);
  if(kind==='terr'){for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=(i+j)%2?0:9;g.fillStyle=`rgb(${148+v},${141+v},${131+v})`;g.fillRect(i*256,j*256,256,256)}
    for(let k=0;k<9000;k++){const t=r();g.fillStyle=t<.4?'rgba(255,255,255,.35)':t<.75?'rgba(40,36,32,.35)':t<.9?'rgba(150,80,50,.35)':'rgba(90,110,120,.35)';const s=1+r()*2.6;g.fillRect(r()*S,r()*S,s,s)}g.fillStyle='#6b665e';for(let i=0;i<=2;i++){g.fillRect(i*256-2,0,4,S);g.fillRect(0,i*256-2,S,4)}}
  else if(kind==='lino'){g.fillStyle=col||'#6f8396';g.fillRect(0,0,S,S);for(let k=0;k<70;k++){const x=r()*S,y=r()*S,R0=20+r()*80;const G=g.createRadialGradient(x,y,0,x,y,R0);G.addColorStop(0,`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},.07)`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}
    for(let k=0;k<5000;k++){g.fillStyle=`rgba(255,255,255,${r()*.08})`;g.fillRect(r()*S,r()*S,2,1)}g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,S,2);g.fillRect(0,0,2,S)}
  else if(kind==='epoxy'){g.fillStyle='#66796d';g.fillRect(0,0,S,S);for(let k=0;k<60;k++){const x=r()*S,y=r()*S,R0=30+r()*110;const G=g.createRadialGradient(x,y,0,x,y,R0);G.addColorStop(0,`rgba(${r()<.5?20:220},${r()<.5?30:230},${r()<.5?25:220},.09)`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}
    for(let k=0;k<7000;k++){g.fillStyle=`rgba(0,0,0,${r()*.1})`;g.fillRect(r()*S,r()*S,1.5,1.5)}for(let k=0;k<12;k++){g.strokeStyle='rgba(20,20,20,.12)';g.lineWidth=1+r()*3;g.beginPath();const x=r()*S,y=r()*S;g.moveTo(x,y);g.lineTo(x+(r()-.5)*160,y+(r()-.5)*160);g.stroke()}}
  else if(kind==='terra'){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const c=[158+r()*30,92+r()*20,62+r()*14].map(Math.round);g.fillStyle=`rgb(${c})`;g.fillRect(i*128,j*128,128,128);for(let k=0;k<300;k++){g.fillStyle=`rgba(0,0,0,${r()*.08})`;g.fillRect(i*128+r()*128,j*128+r()*128,2,2)}}g.fillStyle='#8a6a58';for(let i=0;i<=4;i++){g.fillRect(i*128-3,0,6,S);g.fillRect(0,i*128-3,S,6)}}
  else if(kind==='carpet'){g.fillStyle=col;g.fillRect(0,0,S,S);for(let k=0;k<26000;k++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},${r()*.08})`;g.fillRect(r()*S,r()*S,1.5,1.5)}g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,S);g.stroke();g.beginPath();g.moveTo(0,i*128);g.lineTo(S,i*128);g.stroke()}}
  else if(kind==='parquet'){for(let j=0;j<16;j++){let x=-r()*200;while(x<S){const L=120+r()*160,c=[150+r()*30,104+r()*24,64+r()*18].map(Math.round);g.fillStyle=`rgb(${c})`;g.fillRect(x,j*32,L-2,30);g.strokeStyle='rgba(70,40,20,.18)';g.beginPath();g.moveTo(x,j*32+8+r()*14);g.lineTo(x+L,j*32+8+r()*14);g.stroke();x+=L}}}
})}
const pegTex58=()=>ctex58('peg',1024,256,(g,w,h)=>{g.fillStyle='#c9a77a';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,40,20,.5)';for(let y=8;y<h;y+=14)for(let x=8;x<w;x+=14){g.beginPath();g.arc(x,y,2,0,7);g.fill()}
  const r=rnd58(11);const C=['#b91c1c','#1d4ed8','#374151','#f59e0b','#0f766e','#6b7280'];
  const tool=(k,s)=>{g.save();g.scale(s,s);if(k===0){g.fillRect(-4,0,8,92);g.fillRect(-18,-12,36,16)}else if(k===1){g.fillRect(-3,18,6,72);g.fillRect(-8,-6,16,26)}else if(k===2){g.beginPath();g.moveTo(-15,0);g.lineTo(15,0);g.lineTo(5,96);g.lineTo(-5,96);g.fill()}else if(k===3){g.fillRect(-5,0,10,70);g.beginPath();g.arc(0,82,14,0,7);g.fill()}else if(k===4){g.fillRect(-12,0,8,96);g.fillRect(4,0,8,96)}else{g.fillRect(-6,0,12,104)}g.restore()};
  [30,148].forEach(y0=>{for(let x=34;x<w-30;x+=54){const k=Math.floor(r()*6),y=y0+r()*10;g.save();g.translate(x,y);g.fillStyle='rgba(255,255,255,.9)';tool(k,1.14);g.fillStyle=C[k];tool(k,1);g.restore()}})});
const outTex58=()=>{const tk=todKey();return ctex58('out'+tk,2048,210,(g,w,h)=>{const night=tk==='night',dusk=tk==='dusk';const G=g.createLinearGradient(0,0,0,h);
  if(night){G.addColorStop(0,'#0b1230');G.addColorStop(1,'#26324f')}else if(dusk){G.addColorStop(0,'#3b4c7a');G.addColorStop(.7,'#e59a6b');G.addColorStop(1,'#f3c18f')}else{G.addColorStop(0,'#7fb3e0');G.addColorStop(1,'#dcebf5')}g.fillStyle=G;g.fillRect(0,0,w,h);
  const r=rnd58(17);for(let x=0;x<w;){const bw=120+r()*260,bh=50+r()*70,y=h*.8-bh;g.fillStyle=night?'#1b2233':['#cdbb9c','#c5ccd2','#b9a98f','#d6c9ae'][Math.floor(r()*4)];g.fillRect(x,y,bw,bh+30);
    for(let wy=y+8;wy<y+bh-6;wy+=14)for(let wx=x+8;wx<x+bw-10;wx+=18){g.fillStyle=night?(r()<.45?'#ffd98a':'#26304a'):'rgba(70,110,150,.55)';g.fillRect(wx,wy,10,8)}x+=bw+40+r()*120}
  for(let i=0;i<80;i++){const x=r()*w,y=h*.8-r()*18,s=12+r()*24;g.fillStyle=night?'#0e1a14':['#3e6b34','#4b7a3c','#2f5a2c'][i%3];g.beginPath();g.arc(x,y,s,0,7);g.fill();g.beginPath();g.arc(x+s*.6,y+4,s*.8,0,7);g.fill()}
  g.fillStyle=night?'#152418':'#6f9a4e';g.fillRect(0,h*.82,w,h*.18);g.fillStyle=night?'#2b2f36':'#a8a196';g.fillRect(0,h*.9,w,h*.1)})};
const vendTex58=k=>ctex58('vend'+k,128,256,(g,w,h)=>{g.fillStyle=['#b91c1c','#1f2937','#5b3a24'][k];g.fillRect(0,0,w,h);g.fillStyle='#0b1220';g.fillRect(8,20,80,196);
  if(k<2){for(let r=0;r<6;r++)for(let c=0;c<4;c++){g.fillStyle=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#eab308'][(r+c*2+k)%6];g.fillRect(12+c*19,26+r*31,14,21);g.fillStyle='#9ca3af';g.fillRect(12+c*19,49+r*31,14,3)}}
  else{g.fillStyle='#e7d3b5';g.fillRect(14,40,68,120);g.fillStyle='#6b3f1f';g.beginPath();g.arc(48,96,22,0,7);g.fill();g.fillStyle='#fff';g.font='bold 15px Arial';g.fillText('Expresso',18,180);g.fillText('Cappuccino',14,200)}
  g.fillStyle='#111827';g.fillRect(96,44,24,62);g.fillStyle='#22d3ee';g.fillRect(99,50,18,10);g.fillStyle='#4b5563';for(let i=0;i<9;i++)g.fillRect(99+(i%3)*6,66+Math.floor(i/3)*8,4,5);g.fillStyle='#0b1220';g.fillRect(14,224,70,20);g.fillStyle='#fff';g.font='bold 13px Arial';g.fillText(['SNACKS','BOISSONS','CAFÉ'][k],10,14)});
const noteTex58=()=>ctex58('note',256,160,(g,w,h)=>{g.fillStyle='#b88a55';g.fillRect(0,0,w,h);const r=rnd58(23);for(let k=0;k<2500;k++){g.fillStyle=`rgba(80,50,20,${r()*.2})`;g.fillRect(r()*w,r()*h,2,2)}
  for(let i=0;i<9;i++){const x=10+(i%3)*82+r()*8,y=8+Math.floor(i/3)*50+r()*6;g.fillStyle=['#fef9c3','#ffffff','#dbeafe','#fce7f3','#dcfce7'][i%5];g.fillRect(x,y,62,42);g.fillStyle='rgba(30,30,30,.55)';for(let l=0;l<4;l++)g.fillRect(x+6,y+8+l*8,40+r()*14,2);g.fillStyle=['#dc2626','#2563eb','#16a34a'][i%3];g.beginPath();g.arc(x+31,y+4,3,0,7);g.fill()}g.strokeStyle='#6b4a2b';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)});
const infoTex58=(k)=>ctex58('info'+k,512,288,(g,w,h)=>{g.fillStyle='#0f1f3a';g.fillRect(0,0,w,h);g.fillStyle='#f26b1d';g.fillRect(0,0,w,46);g.fillStyle='#fff';g.font='bold 24px Arial';
  if(k===0){g.fillText('IUT de Nantes · infos du jour',16,32);g.font='18px Arial';['08:00  TD Cotation · GMP2 · salle B12','10:15  TP Usinage · halle technologique','13:30  Expo projets GMP · atrium','16:00  Permanence stages · secrétariat','18:00  MRC League · salle de combat'].forEach((t,i)=>{g.fillStyle=i%2?'#cbd5e1':'#ffffff';g.fillText(t,20,84+i*38)})}
  else{g.fillText('EXPO PROJETS · BUT GMP',16,32);g.font='18px Arial';['Course en Cours · voiture de course miniature','Robot marcheur · projet tutoré','Banc d’essai de fatigue · GMP3','Pièces usinées sur Bellotti · 5 axes'].forEach((t,i)=>{g.fillStyle='#e2e8f0';g.fillText('▸ '+t,20,88+i*44)})}
  g.fillStyle='#8a2035';g.fillRect(0,h-26,w,26);g.fillStyle='#fff';g.font='bold 15px Arial';g.fillText('Nantes Université',16,h-8)});
const banTex58=(t1,t2,bg)=>ctex58('ban'+t1,256,640,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<6;i++){g.beginPath();g.arc(w*.8,h*.85,60+i*40,0,7);g.lineWidth=10;g.strokeStyle='rgba(255,255,255,.08)';g.stroke()}
  g.fillStyle='#fff';g.textAlign='center';g.font='900 92px Arial';g.fillText(t1,w/2,180);g.font='bold 28px Arial';t2.split('|').forEach((l,i)=>g.fillText(l,w/2,250+i*36));g.fillRect(40,h-90,w-80,6)});
const wcTex58=()=>ctex58('wc',256,128,(g,w,h)=>{g.fillStyle='#1d4ed8';g.fillRect(0,0,w,h);g.fillStyle='#fff';const man=(x)=>{g.beginPath();g.arc(x,28,11,0,7);g.fill();g.fillRect(x-12,42,24,44);g.fillRect(x-10,86,8,30);g.fillRect(x+2,86,8,30)};const wom=(x)=>{g.beginPath();g.arc(x,28,11,0,7);g.fill();g.beginPath();g.moveTo(x-8,42);g.lineTo(x+8,42);g.lineTo(x+20,92);g.lineTo(x-20,92);g.fill();g.fillRect(x-8,92,6,24);g.fillRect(x+2,92,6,24)};man(40);wom(96);g.fillRect(128,14,3,100);g.font='900 64px Arial';g.fillText('WC',150,88)});
const rugTex58=()=>ctex58('rug',256,256,(g,w,h)=>{g.fillStyle='#d9c7a7';g.fillRect(0,0,w,h);['#8a2035','#f26b1d','#0d9488','#2f5d9b'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,30+i*52,w,16)});const r=rnd58(4);for(let k=0;k<6000;k++){g.fillStyle=`rgba(0,0,0,${r()*.07})`;g.fillRect(r()*w,r()*h,2,2)}g.strokeStyle='#5b4636';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10)});
const fiveSTex58=()=>ctex58('5s',512,256,(g,w,h)=>{g.fillStyle='#f8fafc';g.fillRect(0,0,w,h);g.fillStyle='#1f2937';g.font='bold 26px Arial';g.fillText('5S · Sécurité · Qualité',14,34);const L=['Trier','Ranger','Nettoyer','Standardiser','Respecter'];const r=rnd58(8);
  L.forEach((t,i)=>{const x=10+i*100;g.fillStyle='#e2e8f0';g.fillRect(x,48,94,196);g.fillStyle='#1f2937';g.font='bold 15px Arial';g.fillText(t,x+6,68);for(let k=0;k<3;k++){g.fillStyle=['#fde047','#fda4af','#86efac','#93c5fd'][(i+k)%4];g.fillRect(x+8+r()*14,80+k*52,60,40)}});g.strokeStyle='#9ca3af';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6)});
const novaTex58=k=>ctex58('nova'+k,256,704,(g,w,h)=>{g.fillStyle='#f8fafc';g.fillRect(0,0,w,h);g.fillStyle='#f26b1d';g.fillRect(0,0,w,120);g.fillStyle='#0f172a';g.fillRect(0,h-150,w,150);g.fillStyle='#fff';g.textAlign='center';g.font='900 40px Arial';g.fillText('NOVATICS',w/2,78);
  g.fillStyle='#0f172a';g.font='bold 24px Arial';(k?['On recrute','des alternants !']:['Robotique','& automatisation']).forEach((l,i)=>g.fillText(l,w/2,190+i*32));
  g.fillStyle='#f26b1d';g.fillRect(70,560,116,22);g.save();g.translate(110,560);g.rotate(-.7);g.fillRect(-12,-150,24,150);g.restore();g.save();g.translate(30,445);g.rotate(.4);g.fillRect(0,-12,120,24);g.restore();g.beginPath();g.arc(110,560,22,0,7);g.fill();
  g.fillStyle='#fff';g.font='bold 20px Arial';g.fillText(k?'Boufféré · Vendée':'Industrie 4.0',w/2,h-70)});
const dangTex58=t=>ctex58('dg'+t,256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#facc15';g.strokeStyle='#111827';g.lineWidth=12;g.beginPath();g.moveTo(w/2,18);g.lineTo(w-26,170);g.lineTo(26,170);g.closePath();g.fill();g.stroke();g.fillStyle='#111827';g.font='900 90px Arial';g.textAlign='center';g.fillText('!',w/2,152);g.font='bold 30px Arial';g.fillText(t,w/2,222)});
const epiTex58=()=>ctex58('epi',256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#1d4ed8';g.beginPath();g.arc(w/2,96,84,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(w/2,70,26,Math.PI,0);g.fill();g.fillRect(w/2-34,68,68,10);g.fillRect(w/2-30,96,60,20);g.fillStyle='#1d4ed8';g.fillRect(w/2-2,96,4,20);g.fillStyle='#111827';g.textAlign='center';g.font='bold 26px Arial';g.fillText('EPI obligatoires',w/2,214);g.font='18px Arial';g.fillText('lunettes · chaussures',w/2,240)});
const clockTex58=()=>ctex58('clock',256,256,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#111827';g.lineWidth=10;g.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;g.fillStyle='#111827';g.save();g.translate(128,128);g.rotate(a);g.fillRect(-3,-108,6,i%3?14:24);g.restore()}
  g.save();g.translate(128,128);g.rotate(.35*6.283);g.fillRect(-5,-64,10,70);g.restore();g.save();g.translate(128,128);g.rotate(.82*6.283);g.fillRect(-3,-96,6,100);g.restore();g.fillStyle='#dc2626';g.beginPath();g.arc(128,128,8,0,7);g.fill()});
const wallTxt58=(t,c)=>ctex58('wt'+t,1024,160,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=c;g.font='900 120px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+6)});

/* ---------- meubles ---------- */
function chair58(R,x,z,ry,c='#2b2f36'){const A=rot58(R,x,z,ry);A(1.15,.14,1.1,c,0,1.2,0,{roughness:.6});A(1.15,1.3,.12,c,0,1.95,-.5,{roughness:.6});[[-.48,-.45],[.48,-.45],[-.48,.45],[.48,.45]].forEach(([a,b])=>A(.1,1.15,.1,'#52525b',a,.58,b,{metalness:.5,roughness:.35}));T3.solids.push([x-.55,z-.55,1.1,1.1])}
function rtab58(R,x,z,n=3,col='#ebe5da',chc){const add=(m)=>{m.userData.noSolid=1;return m};
  add(cy58(R,1.75,.14,col,x,2.02,z,{roughness:.45},28));add(cy58(R,1.78,.07,'#3f3f46',x,1.93,z,null,28));add(cy58(R,.12,1.9,'#3f3f46',x,.95,z,{metalness:.5,roughness:.35},10,0,0,.14));add(cy58(R,.78,.1,'#3f3f46',x,.05,z,{metalness:.5,roughness:.35},20));
  T3.solids.push([x-1.5,z-1.5,3,3]);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.4;const cx=x+Math.sin(a)*2.6,cz=z+Math.cos(a)*2.6;chair58(R,cx,cz,Math.atan2(x-cx,z-cz),chc||['#f26b1d','#0d9488','#8a2035','#2f5d9b'][(i+Math.round(x))%4])}}
function sofa58(R,x,z,len,ry,col){const A=rot58(R,x,z,ry);A(len,.8,2.3,'#3f3f46',0,.55,0);const n=Math.max(1,Math.round(len/2.2));for(let i=0;i<n;i++)A(len/n-.08,.4,2,col,-len/2+(i+.5)*len/n,1.15,.1,{roughness:.95});A(len,1.7,.55,col,0,1.9,-.9,{roughness:.95});[-1,1].forEach(s=>A(.45,1.5,2.3,col,s*(len/2-.22),1.2,0,{roughness:.95}));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>A(.15,.2,.15,'#18181b',a*(len/2-.3),.1,b*.95));T3.solids.push(aabb58(x,z,ry,len,2.3))}
function bench58(R,x,z,len,ry,col='#b07a4a'){const A=rot58(R,x,z,ry);A(len,.16,1.4,col,0,1.25,0,{roughness:.7});[-1,1].forEach(s=>A(.14,1.2,1.2,'#3f3f46',s*(len/2-.4),.6,0,{metalness:.5,roughness:.4}));T3.solids.push(aabb58(x,z,ry,len,1.4))}
function bin58(R,x,z,c){cy58(R,.42,1.7,c,x,.85,z,{roughness:.55},16).userData.noSolid=1;cy58(R,.46,.12,'#27272a',x,1.75,z,null,16).userData.noSolid=1;T3.solids.push([x-.45,z-.45,.9,.9])}
function ext58(R,x,y,z){cy58(R,.2,1,'#c81e1e',x,y,z,{roughness:.3},12).userData.noSolid=1;cy58(R,.06,.25,'#111827',x,y+.62,z,null,8).userData.noSolid=1}
function crank58(sc=1){const g=new THREE.Group();const M=mat('#b8c0c8',{metalness:.85,roughness:.25});M.userData.gr=1;const cy=(r,l,x,y)=>{const m=new THREE.Mesh(geo('ck'+r+l,()=>new THREE.CylinderGeometry(r,r,l,14)),M);m.rotation.z=Math.PI/2;m.position.set(x,y,0);g.add(m)};
  [-.4,-.2,0,.2,.4].forEach(x=>cy(.075,.1,x,0));[[-.3,.13],[-.1,-.13],[.1,-.13],[.3,.13]].forEach(([x,y])=>{cy(.065,.08,x,y);[-1,1].forEach(s=>{const w=new THREE.Mesh(geo('ckw',()=>new THREE.BoxGeometry(.035,.34,.2)),M);w.position.set(x+s*.06,y/2,0);g.add(w)})});
  cy(.15,.04,-.48,0);cy(.04,.1,.5,0);g.scale.setScalar(sc);g.traverse(o=>{if(o.isMesh){o.castShadow=true}});return g}
function drill58(R,x,z){const add=(m)=>{m.userData.noSolid=1;return m};const G='#2f6d5a';add(bx58(R,1.8,.3,2.2,'#374151',x,.15,z));add(cy58(R,.2,6.4,'#9ca3af',x,3.3,z-.6,{metalness:.7,roughness:.3},12));add(cy58(R,.85,.22,G,x,3.1,z+.2,null,18));add(bx58(R,1.5,1.5,2.3,G,x,6,z));add(cy58(R,.45,1,'#374151',x,7.2,z-.6,null,14));
  add(cy58(R,.12,.9,'#d1d5db',x,4.9,z+.6,{metalness:.8,roughness:.25},10));[0,2.1,4.2].forEach(a=>{const m=add(bx58(R,.06,.06,1.1,'#111827',x+Math.sin(a)*.55,5.6,z+.3+Math.cos(a)*.55));m.rotation.y=a});T3.solids.push([x-.9,z-1.1,1.8,2.2])}
function bandsaw58(R,x,z){const add=(m)=>{m.userData.noSolid=1;return m};add(bx58(R,2,1.8,1.6,'#3f3f46',x,.9,z));add(bx58(R,1.6,5.2,.9,'#eab308',x-.2,4.4,z-.2));add(bx58(R,2.2,.15,2,'#9ca3af',x,2.6,z+.2,{metalness:.6,roughness:.35}));add(bx58(R,.05,2.4,.05,'#e5e7eb',x+.3,3.8,z+.3,{metalness:.9,roughness:.2}));sign58(R,'Scie à ruban',x,1.2,z+.81,1.6,.35,0,'#111827','#facc15',.2);T3.solids.push([x-1.1,z-1,2.2,2])}
function grinder58(R,x,z){const add=(m)=>{m.userData.noSolid=1;return m};add(cy58(R,.25,2.3,'#374151',x,1.15,z,null,10));add(cy58(R,.6,.1,'#374151',x,.05,z,null,16));add(bx58(R,1.4,.7,.7,'#1d4ed8',x,2.6,z));[-1,1].forEach(s=>{add(cy58(R,.42,.25,'#9ca3af',x+s*.95,2.6,z,null,18,0,Math.PI/2));add(bx58(R,.5,.5,.6,'#1f2937',x+s*.95,2.85,z-.05))});T3.solids.push([x-.8,z-.5,1.6,1])}
function vise58(R,x,y,z,ry=0){const A=rot58(R,x,z,ry);A(.6,.35,.9,'#334155',0,y+.18,0,{metalness:.4,roughness:.4});A(.6,.4,.18,'#475569',0,y+.55,-.3,{metalness:.4,roughness:.4});A(.6,.4,.18,'#475569',0,y+.55,.2,{metalness:.4,roughness:.4});A(.08,.08,1.2,'#9ca3af',0,y+.45,.55,{metalness:.8,roughness:.3})}
function workbench58(R,x0,z0,w,d,two){const top=2.25;bx58(R,w,.18,d,'#b98b5e',x0+w/2,top,z0+d/2,{roughness:.55}).userData.noSolid=1;bx58(R,w-.4,.1,d-.4,'#6b7280',x0+w/2,.55,z0+d/2).userData.noSolid=1;
  [[.2,.2],[w-.2,.2],[.2,d-.2],[w-.2,d-.2],[w/2,.2],[w/2,d-.2]].forEach(([a,b])=>bx58(R,.16,top-.1,.16,'#3f4650',x0+a,(top-.1)/2,z0+b,{metalness:.4,roughness:.45}).userData.noSolid=1);
  [[.2+1.1,'#2f5d9b'],[w-1.3,'#b4592b']].forEach(([a,c])=>{bx58(R,2,1.5,d-.5,c,x0+a,1.35,z0+d/2,{roughness:.5}).userData.noSolid=1;for(let k=0;k<3;k++)bx58(R,1.2,.06,.06,'#d1d5db',x0+a,.8+k*.45,z0+d-.22,{metalness:.7,roughness:.3}).userData.noSolid=1});
  vise58(R,x0+.6,top+.09,z0+d-.5);vise58(R,x0+w-.6,top+.09,z0+d-.5);if(two){vise58(R,x0+.6,top+.09,z0+.5,Math.PI);vise58(R,x0+w-.6,top+.09,z0+.5,Math.PI)}
  if(two){bx58(R,w-.2,3.4,.08,'#c9a77a',x0+w/2,top+1.8,z0+d/2).userData.noSolid=1;const pt=pegTex58();[1,-1].forEach(s=>pl58(R,w-.4,3.2,texM58(pt),x0+w/2,top+1.8,z0+d/2+s*.05,s>0?0:Math.PI).userData.noSolid=1);bx58(R,w,.2,.6,'#27272a',x0+w/2,top+3.6,z0+d/2).userData.noSolid=1;
    const lm=new THREE.Mesh(new THREE.PlaneGeometry(w-.6,.4),new THREE.MeshBasicMaterial({color:'#fff7e0'}));lm.rotation.x=Math.PI/2;lm.position.set(x0+w/2,top+3.49,z0+d/2);R.add(lm)}
  T3.solids.push([x0,z0,w,d])}
function rack58(R,x0,z0,len,ry){/* rayonnage à palettes le long d'un mur, profondeur 3.2 */const bays=Math.floor(len/6);const A=rot58(R,x0,z0,ry);
  for(let i=0;i<=bays;i++){[0,3.2].forEach(d=>A(.25,12,.25,'#1d4ed8',i*6,6,d,{roughness:.5}))}
  for(let i=0;i<bays;i++)[.4,4.4,8.4].forEach((y,l)=>{[0,3.2].forEach(d=>A(5.8,.35,.2,'#f97316',i*6+3,y,d,{roughness:.5}));A(2.6,.35,3,'#c49a6c',i*6+1.6,y+.4,1.6);A(2.6,.35,3,'#c49a6c',i*6+4.4,y+.4,1.6);
    const k=(i*3+l)%4;[1.6,4.4].forEach((px,j)=>{const kk=(k+j)%4;if(kk===0){A(2.4,2.2,2.6,'#b8865b',i*6+px,y+1.7,1.6)}else if(kk===1){for(let q=0;q<3;q++)A(2.4,.9,2.6,'#2563eb',i*6+px,y+1.05+q*.95,1.6)}else if(kk===2){A(2.4,1.2,2.6,'#94a3b8',i*6+px,y+1.2,1.6,{metalness:.5,roughness:.4})}else{A(1.1,1.8,1.2,'#b8865b',i*6+px-.6,y+1.5,1.0);A(1.1,1.4,1.2,'#d6b98c',i*6+px+.6,y+1.3,2.1)}})})}
function tray58(R,x,z){const A=(w,h,d,c,a,y,b)=>bx58(R,w,h,d,c,x+a,y,z+b).userData.noSolid=1;A(2.6,1.3,1.8,'#f59e0b',0,.9,0);A(2.4,.2,1.6,'#9ca3af',0,1.5,0,{metalness:.6,roughness:.4});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>cy58(R,.14,.25,'#111827',x+a*1.1,.13,z+b*.7,null,10,Math.PI/2).userData.noSolid=1);T3.solids.push([x-1.3,z-.9,2.6,1.8])}

/* ---------- sols ---------- */
{const _rf=realFloor;realFloor=function(fl,id,W,H){const F={hall:'terr',iut:'lino',atelier:'epoxy',ru:'terra',food:'terra'};const kind=F[id];if(!kind)return _rf(fl,id,W,H);
  const t=floorTex58(kind).clone();t.needsUpdate=true;const rep={terr:8,lino:10,epoxy:14,terra:6}[kind];t.repeat.set(W/rep,H/rep);
  fl.userData.real=1;fl.material.map=t;fl.material.color.set('#ffffff');fl.material.roughness={terr:.5,lino:.55,epoxy:.42,terra:.72}[kind];fl.material.metalness=0;fl.material.needsUpdate=true}}
/* moins de désaturation à l'intérieur : les couleurs reviennent */
{const _d=desatMap;desatMap=function(R,k){return _d(R,k<.6?.8:k)}}
/* tabourets et plantes plus grands et plus réalistes */
stool=function(R,x,z,c){cy58(R,.66,.26,c,x,1.28,z,{roughness:.55},16,0,0,.6);cy58(R,.08,1.15,'#52525b',x,.6,z,{metalness:.6,roughness:.3},8).userData.noSolid=0;cy58(R,.5,.08,'#3f3f46',x,.04,z,{metalness:.5,roughness:.4},16,0,0,.55)};
plant=function(R,x,z){const h=hsh('pl'+Math.round(x)+'|'+Math.round(z));cy58(R,.85,1.5,['#3f3f46','#9a4a2a','#d6cfc2'][h%3],x,.75,z,{roughness:.7},14,0,0,.65);cy58(R,.78,.05,'#3b2a1e',x,1.5,z,null,14);
  const L=mat(['#3d7a35','#4a8a3c','#2f6b30'][h%3],{roughness:.9});[[0,2.2,0,1],[.5,3,.2,.78],[-.45,3.1,-.3,.72],[.1,3.9,0,.55]].forEach(([a,y,b,s])=>{const m=new THREE.Mesh(geo('pl58l',()=>new THREE.IcosahedronGeometry(1,1)),L);m.position.set(x+a,y,z+b);m.scale.set(s*1.1,s*.95,s*1.1);m.castShadow=true;R.add(m)})};

/* ---------- tables surélevées (2,05 = hauteur réelle d'une table) ---------- */
const TABMAPS58=new Set(['iut','hall','atelier','ru','food','theatre','tournoi','guinguette','cachee']);
function raiseTables58(R){const P=T3.plats||[];const tabs=[];
  R.children.forEach(o=>{if(!o.isMesh||!o.userData.rb||!o.geometry.parameters)return;const h=o.geometry.parameters.height*o.scale.y,[w,d]=o.userData.rb,b=o.position.y-h/2;
    if(h<.98||h>1.32||b>.08||Math.min(w,d)<1.8||Math.max(w,d)>14)return;if(o.material&&o.material.transparent)return;const x0=o.position.x-w/2,z0=o.position.z-d/2;
    if(P.some(p=>Math.abs(p[0]-x0)<.06&&Math.abs(p[1]-z0)<.06))return;tabs.push([o,x0,z0,w,d,h])});
  const T=2.05;tabs.forEach(([o,x0,z0,w,d,h])=>{const dy=T-h;
    R.children.forEach(q=>{if(q===o||!q.isMesh||!q.geometry.parameters||q.geometry.parameters.height==null)return;const qh=q.geometry.parameters.height*q.scale.y,qb=q.position.y-qh/2;if(Math.abs(qb-h)>.08)return;if(q.position.x<x0-.05||q.position.x>x0+w+.05||q.position.z<z0-.05||q.position.z>z0+d+.05)return;q.position.y+=dy});
    const th=.16;o.scale.y=th/o.geometry.parameters.height;o.position.y=T-th/2;o.userData.noSolid=1;
    if(!T3.solids.some(s=>Math.abs(s[0]-x0)<.06&&Math.abs(s[1]-z0)<.06))T3.solids.push([x0,z0,w,d]);
    const col='#'+o.material.color.getHexString();const ins=Math.min(.35,w*.1);[[ins,ins],[w-ins,ins],[ins,d-ins],[w-ins,d-ins]].forEach(([a,b])=>bx58(R,.18,T-th,.18,'#3f3f46',x0+a,(T-th)/2,z0+b,{metalness:.4,roughness:.45}).userData.noSolid=1);
    bx58(R,w-.1,.3,d-.1,col,x0+w/2,T-th-.15,z0+d/2).userData.noSolid=1})}
{const _ad=addDetails;addDetails=function(R,id){const n0=R.children.length;_ad(R,id);try{if(TABMAPS58.has(id))raiseTables58(R);if(id==='iut')lockers58(R,n0)}catch(e){console.warn(e)}}}
function lockers58(R,n0){const pal=['#2f5d9b','#b4592b','#2f7a62','#8a3a5c','#b07a2a','#4f5fa0'];for(let i=n0;i<R.children.length;i++){const o=R.children[i];if(!o.isInstancedMesh||!o.material||!o.material.color||'#'+o.material.color.getHexString()!=='#64748b')continue;
  const M=o.material.clone();M.color.set('#ffffff');M.userData.ds=1;o.material=M;const c=new THREE.Color();for(let k=0;k<o.count;k++){c.set(pal[Math.floor(k/4)%pal.length]);o.setColorAt(k,c)}if(o.instanceColor)o.instanceColor.needsUpdate=true}}

/* =================== ATRIUM (hall de l'IUT) : refait entièrement =================== */
BUILD3D.hall=function(R){const CH=T3.CH||16,c0=R.children.length;
  /* murs latéraux : brique à l'ouest, bardage bois à l'est */
  const bt=brickTex58(),wt=woodTex58();const BM=new THREE.MeshStandardMaterial({map:bt,color:'#ffffff',roughness:.9});BM.userData.ds=1;BM.userData.gr=1;const WM=new THREE.MeshStandardMaterial({map:wt,color:'#ffffff',roughness:.75});WM.userData.ds=1;WM.userData.gr=1;
  const blk=(x,z,w,d,y0,h,M)=>{const m=new THREE.Mesh(boxUV58(w,h,d,2.4),M);m.position.set(x+w/2,y0+h/2,z+d/2);m.castShadow=true;m.receiveShadow=true;R.add(m);return m};
  [[0,0,11,35],[0,45,11,30]].forEach(([x,z,w,d])=>{T3.solids.push([x,z,w,d]);blk(x,z,w,d,0,CH,BM)});blk(0,35,11,10,9.4,CH-9.4,BM);
  [[169,0,11,35],[169,45,11,30]].forEach(([x,z,w,d])=>{T3.solids.push([x,z,w,d]);blk(x,z,w,d,0,CH,WM)});blk(169,35,11,10,9.4,CH-9.4,WM);
  [[11.06,17.5,35],[11.06,60,30],[168.94,17.5,35],[168.94,60,30]].forEach(([x,z,d])=>bx58(R,.12,.5,d,'#3f3f46',x,.25,z).userData.noSolid=1);
  /* grande verrière au nord, avec la vue sur le campus */
  pl58(R,156,CH,new THREE.MeshBasicMaterial({map:outTex58()}),90,CH/2,-.82);
  const GL=new THREE.MeshPhysicalMaterial({color:'#d4e8f3',roughness:.05,metalness:.1,transparent:true,opacity:.22});
  [[11,134],[142,169]].forEach(([a,b])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(b-a,CH,.1),GL);m.position.set((a+b)/2,CH/2,.35);m.userData.noSolid=1;R.add(m)});{const m=new THREE.Mesh(new THREE.BoxGeometry(8.6,CH-9.9,.1),GL);m.position.set(138,9.9+(CH-9.9)/2,.35);R.add(m)}
  const MU={metalness:.6,roughness:.35};for(let x=14;x<=166;x+=6)if(x<133||x>143)bx58(R,.28,CH,.5,'#2f343b',x,CH/2,.35,MU).userData.noSolid=1;
  [5.4,10.8].forEach(y=>{bx58(R,123,.26,.5,'#2f343b',72.5,y,.35,MU).userData.noSolid=1;bx58(R,27,.26,.5,'#2f343b',155.5,y,.35,MU).userData.noSolid=1});
  bx58(R,.5,9.8,.9,'#f26b1d',133.7,4.9,.4);bx58(R,.5,9.8,.9,'#f26b1d',142.3,4.9,.4);bx58(R,9.1,.6,.9,'#f26b1d',138,9.7,.4);
  /* plafond à lattes de bois + poutres + suspensions */
  const SL=mat('#b07a4a',{roughness:.7});for(let z=3.5;z<=72;z+=1.5){const m=new THREE.Mesh(geo('slat58',()=>new THREE.BoxGeometry(156,.45,.32)),SL);m.position.set(90,CH-1.3,z);R.add(m)}
  [40,90,140].forEach(x=>bx58(R,.7,.9,75,'#2f343b',x,CH-2,37.5,MU).userData.noSolid=1);
  for(let x=30;x<=150;x+=30)[24,52].forEach(z=>{cy58(R,.03,4.2,'#111827',x,CH-3.4,z,null,6).userData.noSolid=1;cy58(R,.25,1.1,'#1f2937',x,CH-5.9,z,null,16,0,0,1.05).userData.noSolid=1;const d=new THREE.Mesh(geo('pend58',()=>new THREE.CircleGeometry(.98,20)),new THREE.MeshBasicMaterial({color:'#fff3d6'}));d.rotation.x=Math.PI/2;d.position.set(x,CH-6.46,z);R.add(d)});
  /* bannières suspendues */
  [[50,'IUT','de Nantes|Génie mécanique|et productique','#8a2035'],[90,'GMP','Bachelor|universitaire|de technologie','#c2410c'],[130,'NU','Nantes|Université','#0f766e']].forEach(([x,t1,t2,bg])=>{const M=new THREE.MeshStandardMaterial({map:banTex58(t1,t2,bg),side:THREE.DoubleSide,roughness:.8});M.userData.ds=1;pl58(R,2.6,6.5,M,x,CH-5.9,38);[-1,1].forEach(s=>cy58(R,.02,1.2,'#111827',x+s*1.1,CH-2.1,38,null,4).userData.noSolid=1)});
  /* colonnes */
  [[36,14],[66,14],[114,14],[36,44],[66,44],[114,44]].forEach(([x,z])=>{T3.solids.push([x-.8,z-.8,1.6,1.6]);const c=cy58(R,.75,CH,'#cfc8bc',x,CH/2,z,{roughness:.6},20);c.userData.noSolid=1;cy58(R,.92,.5,'#3f3f46',x,.25,z,null,20).userData.noSolid=1;ext58(R,x,1.3,z+.95)});
  /* gradins en bois (on peut s'y asseoir) */
  for(let i=0;i<6;i++)plat(R,78,8+i*2,24,2,(6-i)*.45,i%2?'#a8784e':'#b8875a');for(let i=1;i<6;i+=2)for(let k=0;k<4;k++)bx58(R,3.4,.25,1.4,['#f26b1d','#0d9488','#8a2035','#d4a017'][(i+k)%4],81.5+k*6,(6-i)*.45+.13,9+i*2,{roughness:.95}).userData.noSolid=1;
  [77.75,102.25].forEach(x=>bx58(R,.5,3.2,12,'#6b4a2b',x,1.6,14));bx58(R,24,1.6,.08,'#d4e8f3',90,3.5,8.05,{transparent:true,opacity:.35}).userData.noSolid=1;bx58(R,24,.1,.16,'#9ca3af',90,4.35,8.05,MU).userData.noSolid=1;
  /* accueil */
  T3.solids.push([98,34,20,5]);bx58(R,20,2.3,4.4,'#7a5a3e',108,1.15,36.6,{roughness:.6}).userData.noSolid=1;bx58(R,20.06,.45,4.46,'#1e3a8a',108,1.75,36.6).userData.noSolid=1;bx58(R,20.5,.15,5,'#e7e2d8',108,2.38,36.4).userData.noSolid=1;
  sign58(R,'ACCUEIL · SCOLARITÉ',108,1.05,38.86,7,.8,0,'#7a5a3e','#ffffff',.2);[103,113].forEach(x=>{bx58(R,1.7,1.05,.1,'#111827',x,3.1,35.3).userData.noSolid=1;pl58(R,1.55,.9,new THREE.MeshStandardMaterial({color:'#0b3a5a',emissive:'#3b82f6',emissiveIntensity:.5}),x,3.1,35.24,Math.PI);chair58(R,x,33.2,0,'#1e3a8a')});
  sign58(R,'Accueil',108,8.4,36.5,5,1.2,0,'#8a2035','#ffffff',.35,true);[-1,1].forEach(s=>cy58(R,.02,CH-9.2,'#111827',108+s*2.2,9+(CH-9)/2,36.5,null,4).userData.noSolid=1);
  /* tables de café (vraie hauteur) */
  [[28,30],[56,34],[86,46],[124,26],[148,30]].forEach(([x,z],i)=>rtab58(R,x,z,i%2?4:3));
  /* espace détente */
  pl58(R,20,15,texM58(rugTex58(),{roughness:.95}),24,.02,62,0,-Math.PI/2);sofa58(R,21,69.4,12,Math.PI,'#0d9488');sofa58(R,33.6,61,10,-Math.PI/2,'#c2410c');bx58(R,6,.9,3,'#6b4a2b',21,.45,61.5,{roughness:.6});bx58(R,6.2,.1,3.2,'#d9c7a7',21,.95,61.5).userData.noSolid=1;
  [[15,56,'#8a2035'],[19,55,'#d4a017']].forEach(([x,z,c])=>{const b=new THREE.Mesh(geo('bean58',()=>new THREE.SphereGeometry(1,14,10)),mat(c,{roughness:.95}));b.scale.set(1.1,.65,1.1);b.position.set(x,.62,z);b.castShadow=true;R.add(b)});
  cy58(R,.06,5.6,'#27272a',13,2.8,70,null,8).userData.noSolid=1;cy58(R,.6,.9,'#f5f0e6',13,5.8,70,{emissive:'#ffe7b0',emissiveIntensity:.5},16,0,0,.8).userData.noSolid=1;
  {const bk=[];const r=rnd58(12);bx58(R,1.2,6,8,'#5b4636',11.6,3,54);for(let s=0;s<4;s++){bx58(R,1.1,.12,7.8,'#3b2a1e',11.6,.4+s*1.6,54).userData.noSolid=1;let z=50.3;while(z<57.6){const w=.18+r()*.2,h=.9+r()*.45;bx58(R,.7,h,w,['#8a2035','#2f5d9b','#d4a017','#0f766e','#e5e7eb','#c2410c'][Math.floor(r()*6)],11.9,.46+s*1.6+h/2,z+w/2).userData.noSolid=1;z+=w+.03}}}
  /* stand Novatics */
  bx58(R,8,2.05,2.2,'#f8fafc',84,1.03,58.3);pl58(R,8,1.6,texM58(signTex('NOVATICS · robotique & automatisation · Boufféré','#f26b1d','#ffffff',5)),84,1.1,59.42);[[78.6,0],[89.4,1]].forEach(([x,k])=>{bx58(R,2.4,.2,.6,'#9ca3af',x,.1,58.3).userData.noSolid=1;cy58(R,.04,6.6,'#9ca3af',x,3.4,58.3,null,6).userData.noSolid=1;pl58(R,2.2,6,texM58(novaTex58(k)),x,3.4,58.36).userData.noSolid=1});
  for(let k=0;k<6;k++)bx58(R,.9,.06,1.2,['#f26b1d','#e5e7eb'][k%2],81+k*1.1,2.12,58.3).userData.noSolid=1;bx58(R,1.4,.9,.08,'#111827',86.5,2.55,57.9).userData.noSolid=1;
  bx58(R,2.4,2.05,1.6,'#d6cfc2',73.4,1.03,58.6);for(let k=0;k<7;k++)bx58(R,1.2,.22,.9,['#2f5d9b','#b91c1c','#0f766e','#d4a017'][k%4],73.4+(k%2)*.12,2.18+k*.23,58.6,null,k*.08).userData.noSolid=1;
  /* distributeurs contre le bardage est */
  [[14,0],[18.2,1],[22.4,2]].forEach(([z,k])=>{bx58(R,2.6,5.4,3.6,['#7f1d1d','#111827','#3b2414'][k],167.5,2.7,z);pl58(R,3.4,5.1,emM58(vendTex58(k),.35),166.18,2.75,z,-Math.PI/2)});
  /* tri sélectif, panneaux, écrans */
  [[42,36],[100,48],[134,40]].forEach(([x,z])=>['#eab308','#16a34a','#2563eb'].forEach((c,i)=>bin58(R,x+i*1,z,c)));
  [[22,1],[64,1]].forEach(([z])=>{bx58(R,.12,3.2,5.4,'#6b4a2b',11.06,5,z+.0).userData.noSolid=1;pl58(R,5,2.9,texM58(noteTex58()),11.14,5,z,Math.PI/2)});pl58(R,5,2.9,texM58(noteTex58()),11.14,5,12,Math.PI/2);
  [[40,0],[120,0],[136,1]].forEach(([x,k])=>{bx58(R,6.4,3.7,.25,'#111827',x,6.6,75.85).userData.noSolid=1;pl58(R,6,3.4,emM58(infoTex58(k),.75),x,6.6,75.71,Math.PI)});
  /* panneaux acoustiques colorés sur le mur sud */
  {const cs=['#f26b1d','#0d9488','#8a2035','#d4a017','#2f5d9b'];let i=0;for(let x=16;x<166;x+=7.6){if(Math.abs(x-90)<6||Math.abs(x-150)<6||Math.abs(x-40)<4.5||Math.abs(x-120)<4.5||Math.abs(x-136)<4.5){i++;continue}bx58(R,6.6,3+(i%3)*.8,.18,cs[i%5],x,11.4+(i%2)*.6,75.88,{roughness:.98}).userData.noSolid=1;i++}}
  /* expo projets */
  plat(R,114,58,44,12,.3,'#3f3f46');bx58(R,44,.06,.1,'#f26b1d',136,.33,58.02,{emissive:'#f26b1d',emissiveIntensity:.8}).userData.noSolid=1;
  [[118,60.5],[128,60.5],[144,60.5],[155,60.5]].forEach(([x,z],k)=>{bx58(R,2,2.4,1.6,'#e7e2d8',x,1.5,z);bx58(R,1.9,1.5,1.5,'#cfe6f2',x,3.45,z,{transparent:true,opacity:.25,roughness:.05}).userData.noSolid=1;const M=mat(['#b8c0c8','#c9a46a','#9aa3ad','#f26b1d'][k],{metalness:.85,roughness:.25});M.userData.gr=1;
    if(k%2){const t=new THREE.Mesh(geo('ex58t',()=>new THREE.TorusGeometry(.42,.14,12,24)),M);t.position.set(x,3.3,z);t.rotation.x=1.1;R.add(t)}else{const g=new THREE.Mesh(geo('ex58g',()=>new THREE.CylinderGeometry(.5,.5,.25,12)),M);g.position.set(x,3.15,z);R.add(g);const s=new THREE.Mesh(geo('ex58s',()=>new THREE.CylinderGeometry(.12,.12,1.1,10)),M);s.position.set(x,3.4,z);R.add(s)}});
  [[116,69],[157,69]].forEach(([x,z],k)=>{cy58(R,.04,6.2,'#9ca3af',x,3.4,z,null,6).userData.noSolid=1;pl58(R,2.4,5.6,texM58(banTex58(k?'GMP':'BUT','Projets|tutorés|2025-2026','#1f2937')),x,3.5,z+.06).userData.noSolid=1});
  /* plantes le long de la verrière */
  [[16,5.5],[46,5.5],[70,5.5],[108,5.5],[126,5.5],[160,5.5],[160,68],[60,70]].forEach(([x,z])=>plant(R,x,z));
  shine58(R,c0)};

/* =================== HALLE TECHNOLOGIQUE (atelier) : refaite entièrement =================== */
BUILD3D.atelier=function(R){const CH=T3.CH||16,c0=R.children.length,MU={metalness:.55,roughness:.38},ST='#3b4652';
  /* bardage métallique + bandeau de fenêtres hautes */
  const ct=corrTex58();const clad=(w,ry,x,z)=>{const t=ct.clone();t.needsUpdate=true;t.repeat.set(w/1.6,1);const M=new THREE.MeshStandardMaterial({map:t,color:'#b4c2cd',roughness:.5,metalness:.25});M.userData.gr=1;M.userData.ds=1;pl58(R,w,CH-3.5,M,x,3.5+(CH-3.5)/2,z,ry)};
  clad(102,0,50,-.9);clad(102,Math.PI,50,75.9);clad(77,Math.PI/2,-.9,37.5);clad(77,-Math.PI/2,100.9,37.5);
  const WIN=new THREE.MeshBasicMaterial({color:'#dcecf6'});for(let i=0;i<8;i++){const x=6.25+i*12.5;pl58(R,10.6,2.3,WIN,x,12.4,-.86);pl58(R,10.6,2.3,WIN,x,12.4,75.86,Math.PI)}
  [-.84,75.84].forEach(z=>[11.2,13.6].forEach(y=>bx58(R,100,.18,.1,'#2f343b',50,y,z).userData.noSolid=1));
  /* structure acier : poteaux, fermes, pannes */
  const xs=[12.5,25,37.5,50,62.5,75,87.5];xs.forEach(x=>{bx58(R,.8,CH,.8,'#2f5d9b',x,CH/2,-.45,{roughness:.5});if(x!==50)bx58(R,.8,CH,.8,'#2f5d9b',x,CH/2,75.45,{roughness:.5});ext58(R,x+.75,1.3,.3);
    bx58(R,.35,.45,76,ST,x,CH-2,37.5,MU);bx58(R,.35,.45,76,ST,x,CH-.4,37.5,MU);for(let z=0;z<75;z+=7.5){bx58(R,.22,1.6,.22,ST,x,CH-1.2,z,MU);const d=bx58(R,.2,.2,7.7,ST,x,CH-1.2,z+3.75,MU);d.rotation.x=(z/7.5)%2?.21:-.21}});
  for(let z=3;z<75;z+=6)bx58(R,100,.28,.28,ST,50,CH-.15,z,MU);
  for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(9,67),new THREE.MeshBasicMaterial({color:'#eef6fb'}));s.rotation.x=Math.PI/2;s.position.set(18.75+i*25,CH-.06,37.5);R.add(s)}
  /* pont roulant (animé) */
  [1.3,73.7].forEach(z=>bx58(R,100,.8,.6,'#4b5563',50,11.7,z,MU));
  {const B=new THREE.Group();const Y='#facc15';B.add(boxM(1,1.2,72.6,Y,0,12.6,37.5));B.add(boxM(1,1.2,72.6,Y,1.6,12.6,37.5));[1.3,73.7].forEach(z=>B.add(boxM(3.2,1,1.6,'#374151',.8,12.25,z)));
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(9,.9),new THREE.MeshStandardMaterial({map:signTex('PONT ROULANT · CMU 5 t','#111827','#facc15',10),side:THREE.DoubleSide}));pl.position.set(-.52,12.6,30);pl.rotation.y=-Math.PI/2;B.add(pl);
    const T=new THREE.Group();T.add(boxM(2.4,1.2,2,'#374151',.8,13.6,0));const rope=new THREE.Mesh(geo('rope58',()=>new THREE.CylinderGeometry(.05,.05,3.2,6)),mat('#9ca3af',MU));rope.position.set(.8,11.4,0);T.add(rope);T.add(boxM(.7,.9,.45,'#facc15',.8,9.5,0));
    const hk=new THREE.Mesh(geo('hook58',()=>new THREE.TorusGeometry(.32,.08,8,14,4.4)),mat('#111827',MU));hk.position.set(.8,8.75,0);T.add(hk);B.add(T);B.position.set(22,0,0);B.traverse(o=>{if(o.isMesh){o.castShadow=true}});R.add(B);T3.crane58={B,T}}
  /* gaines d'aspiration */
  const DM=mat('#b8c0c8',{metalness:.7,roughness:.35});const duct=(x1,z1,x2,z2,y,r)=>{const L=Math.hypot(x2-x1,z2-z1);const m=new THREE.Mesh(geo('duct'+r+'_'+L.toFixed(1),()=>new THREE.CylinderGeometry(r,r,L,16)),DM);m.position.set((x1+x2)/2,y,(z1+z2)/2);m.rotation.z=Math.PI/2;m.rotation.y=-Math.atan2(z2-z1,x2-x1);m.userData.noSolid=1;R.add(m)};
  duct(2,17.6,40,17.6,10.8,.55);duct(2,33.6,40,33.6,10.8,.55);duct(39.5,17,39.5,34.2,10.8,.55);cy58(R,.7,CH-10.8,'',39.5,10.8+(CH-10.8)/2,25.6,DM,16).userData.noSolid=1;
  [[29.2,17.6,7.2],[13,33.6,6.55]].forEach(([x,z,y0])=>{const h=10.4-y0;cy58(R,.3,h,'',x,y0+h/2,z,mat('#1f2937',{roughness:.75}),12).userData.noSolid=1});
  duct(52,47.5,94,47.5,11,.5);[56,61,67,72].forEach(x=>{cy58(R,.16,4.4,'#e5e7eb',x,8.6,47.5,{roughness:.5},10).userData.noSolid=1;cy58(R,.4,.6,'#f26b1d',x,6.2,47.5,null,14,0,0,.3).userData.noSolid=1});
  /* stockage vertical (Kardex) */
  [3,10].forEach(z=>{T3.solids.push([41,z,6,6]);bx58(R,6,13,6,'#e5e7eb',44,6.5,z+3,{roughness:.45});bx58(R,.3,13,.3,'#1d4ed8',47.05,6.5,z+.2);bx58(R,.3,13,.3,'#1d4ed8',47.05,6.5,z+5.8);bx58(R,.12,1.8,4.4,'#111827',47.02,3.4,z+3).userData.noSolid=1;
    pl58(R,4.2,1.6,new THREE.MeshStandardMaterial({color:'#fff7e0',emissive:'#fff1c2',emissiveIntensity:.7}),47.09,3.4,z+3,Math.PI/2);bx58(R,1,.12,4,'#9ca3af',47.4,2.6,z+3,MU).userData.noSolid=1;pl58(R,.9,.6,new THREE.MeshStandardMaterial({color:'#0b3a5a',emissive:'#22d3ee',emissiveIntensity:.6}),47.1,5.2,z+5.1,Math.PI/2);
    sign58(R,'KARDEX · stockage vertical',47.1,11.5,z+3,5,.8,Math.PI/2,'#1d4ed8','#ffffff',.25)});
  /* râtelier cantilever : barres d'acier, d'alu, de laiton */
  T3.solids.push([41,20,7,10]);[21,29].forEach(z=>{bx58(R,.5,6.2,.8,'#c2410c',44.5,3.1,z);bx58(R,6.5,.3,.6,'#c2410c',44.5,.15,z);[1.4,3,4.6].forEach(y=>bx58(R,6.4,.16,.3,'#c2410c',44.5,y,z))});
  {const r=rnd58(19);[1.4,3,4.6].forEach(y=>{for(let i=0;i<9;i++){const rr=.09+r()*.13;const c=['#b8c0c8','#d1d5db','#c9a46a','#6b7280'][Math.floor(r()*4)];const m=cy58(R,rr,9.6,'',41.8+i*.66,y+.08+rr,25,mat(c,{metalness:.8,roughness:.3}),10,Math.PI/2);m.userData.noSolid=1}})}
  sign58(R,'Barres · stock matière',44.5,7,25,6,.8,0,'#c2410c','#ffffff',.2,true);
  /* tour parallèle conventionnel */
  {const x=58,z=9,G='#56685c',A=(w,h,d,c,a,y,b,o)=>bx58(R,w,h,d,c,x+a,y,z+b,o).userData.noSolid=1;T3.solids.push([x-6.6,z-1.8,13.2,3.6]);
    A(2.2,2.5,2.2,G,-4.8,1.25,0);A(2.2,2.5,2.2,G,4.6,1.25,0);A(9.6,.5,2.4,'#4b5563',0,2.2,.1);A(12,.9,1.5,'#6b7280',.4,2.95,-.2,MU);A(2.8,2.6,2.2,G,-4.7,4.6,-.1);A(2.6,1.4,.3,G,-4.7,3.1,1.1);
    cy58(R,.85,.7,'#9ca3af',x-2.95,4.3,z-.1,MU,20,0,Math.PI/2).userData.noSolid=1;A(1.8,1.8,1,G,.6,3.4,1);A(1.1,.5,1.6,'#6b7280',.6,4.1,-.1,MU);A(.5,.6,.5,'#111827',.6,4.6,-.1);A(1.6,1.7,1.3,G,4.6,4.2,-.2);
    cy58(R,.08,11,'#9ca3af',x,2.95,z+.75,MU,8,0,Math.PI/2).userData.noSolid=1;[[.6,3.2,1.6],[5.6,4.2,-.2]].forEach(([a,y,b])=>{const t=new THREE.Mesh(geo('hw58',()=>new THREE.TorusGeometry(.42,.06,8,18)),mat('#d1d5db',MU));t.position.set(x+a,y,z+b);t.rotation.y=a>5?Math.PI/2:0;t.userData.noSolid=1;R.add(t)});
    sign58(R,'Tour parallèle',x-4.7,5.5,z+1.02,2.4,.45,0,'#111827','#ffffff',.15)}
  drill58(R,54,24.5);bandsaw58(R,59.5,24.5);grinder58(R,64.5,24.5);[[68.4,9.5],[68.6,12]].forEach(([x,z])=>{cy58(R,.8,2.6,'#1e40af',x,1.3,z,{roughness:.4},18);cy58(R,.82,.06,'#93c5fd',x,1.9,z,null,18).userData.noSolid=1});
  /* armoire électrique */
  bx58(R,2.4,5.4,3,'#9ca3af',68,2.7,18,MU);bx58(R,.06,4.8,.05,'#6b7280',69.22,2.8,18,MU).userData.noSolid=1;[[16.9,'#22c55e'],[17.4,'#ef4444'],[17.9,'#facc15']].forEach(([z,c])=>cy58(R,.12,.12,c,69.27,4.4,z,{emissive:c,emissiveIntensity:.8},10,0,Math.PI/2).userData.noSolid=1);sign58(R,'Armoire de commande',69.25,5.9,18,2.6,.45,Math.PI/2,'#111827','#facc15',.2);
  /* cellule robotisée : grillage, robot ABB animé, convoyeur, portique orange */
  {const PM=new THREE.MeshStandardMaterial({map:ctex58('mesh',64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#2b2f36';g.lineWidth=3;for(let i=0;i<=w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}}),transparent:true,alphaTest:.3,side:THREE.DoubleSide,roughness:.6});PM.userData.ds=1;
    const fence=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/3));for(let i=0;i<=n;i++){const t=i/n;bx58(R,.22,4.6,.22,'#facc15',x1+(x2-x1)*t,2.3,z1+(z2-z1)*t).userData.noSolid=1}const t=ctex58('mesh',64,64,()=>{}).clone();t.needsUpdate=true;t.repeat.set(L/.9,4/.9);const M=PM.clone();M.map=t;const p=pl58(R,L,4,M,(x1+x2)/2,2.4,(z1+z2)/2,-Math.atan2(z2-z1,x2-x1));p.userData.noSolid=1;
      T3.solids.push([Math.min(x1,x2)-.15,Math.min(z1,z2)-.15,Math.abs(x2-x1)+.3,Math.abs(z2-z1)+.3])};
    fence(70,6,96,6);fence(70,6,70,28);fence(96,6,96,28);fence(70,28,75.6,28);fence(80.4,28,96,28);
    fence(72,50,84,50);fence(72,64,84,64);fence(84,50,84,64);fence(72,50,72,55.6);fence(72,60.4,72,64);
    [[73,28.12,0,'Zone robot'],[90,28.12,0,'Accès réservé'],[78,64.12,0,'Cobot']].forEach(([x,z,ry,t])=>pl58(R,1.6,1.6,texM58(dangTex58(t)),x,3,z,ry).userData.noSolid=1)}
  {const g=new THREE.Group(),O='#f26b1d',M=(w,h,d,c,x,y,z,p)=>{const m=boxM(w,h,d,c,x,y,z,{roughness:.45});(p||g).add(m);return m};g.position.set(82,0,13);M(2.4,1.2,2.4,'#4b5563',0,.6,0);
    const j1=new THREE.Group();j1.position.y=1.2;g.add(j1);const b=new THREE.Mesh(geo('rb58',()=>new THREE.CylinderGeometry(.85,1,1.1,18)),mat(O,{roughness:.45}));b.position.y=.55;j1.add(b);
    const j2=new THREE.Group();j2.position.set(0,1.5,0);j1.add(j2);M(1,1,1.2,'#374151',0,0,0,j2);M(.75,4,.75,O,0,2,0,j2);const j3=new THREE.Group();j3.position.y=4;j2.add(j3);M(.9,.9,1,'#374151',0,0,0,j3);M(.6,3.2,.6,O,0,1.6,0,j3);M(.5,.5,.5,'#374151',0,3.3,0,j3);M(.8,.25,.35,'#9ca3af',0,3.65,0,j3);
    j2.rotation.z=-.5;j3.rotation.z=1.4;R.add(g);g.traverse(o=>{if(o.isMesh)o.castShadow=true});T3.rob58={j1,j2,j3};T3.solids.push([80.8,11.8,2.4,2.4])}
  {const x0=72,x1=95.5,z=23.2;bx58(R,x1-x0,.35,2.4,'#4b5563',(x0+x1)/2,2.7,z,MU).userData.noSolid=1;for(let x=x0+.5;x<x1;x+=3)[-1,1].forEach(s=>bx58(R,.2,2.5,.2,'#374151',x,1.25,z+s*1).userData.noSolid=1);
    const rl=[];for(let x=x0+.3;x<x1;x+=.6)rl.push([x,2.95,z]);{const im=new THREE.InstancedMesh(geo('roll58',()=>new THREE.CylinderGeometry(.1,.1,2.2,8)),mat('#b8c0c8',MU),rl.length);const M4=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0));rl.forEach(([x,y,zz],i)=>{M4.compose(new THREE.Vector3(x,y,zz),q,new THREE.Vector3(1,1,1));im.setMatrixAt(i,M4)});R.add(im)}
    [75,80,84,92].forEach((x,i)=>bx58(R,1.4,1,1.4,i%2?'#b8865b':'#c49a6c',x,3.6,z).userData.noSolid=1);T3.solids.push([x0,z-1.2,x1-x0,2.4]);
    [[86,20],[94,20],[86,26.6],[94,26.6]].forEach(([x,zz])=>bx58(R,.5,7.4,.5,'#f26b1d',x,3.7,zz));bx58(R,8.5,.6,.6,'#f26b1d',90,7.5,20).userData.noSolid=1;bx58(R,8.5,.6,.6,'#f26b1d',90,7.5,26.6).userData.noSolid=1;[86,94].forEach(x=>bx58(R,.6,.6,7.2,'#f26b1d',x,7.9,23.3).userData.noSolid=1);
    const car=new THREE.Group();car.add(boxM(1.2,.8,7,'#374151',0,8.4,0));car.add(boxM(.4,3.4,.4,'#9ca3af',0,6.3,0,MU));car.add(boxM(1,.3,1,'#111827',0,4.5,0));car.position.set(90,0,23.3);R.add(car);T3.port58=car}
  /* cobot sur table */
  {bx58(R,6,.16,3,'#d6d3d1',78,1.97,61);[[75.3,59.7],[80.7,59.7],[75.3,62.3],[80.7,62.3]].forEach(([x,z])=>bx58(R,.16,1.9,.16,'#6b7280',x,.95,z,MU).userData.noSolid=1);T3.solids.push([75,59.5,6,3]);
    const W='#e5e7eb',Bl='#2f6db5';cy58(R,.35,.5,W,79,2.3,61,null,16).userData.noSolid=1;cy58(R,.3,.3,Bl,79,2.7,61,null,16).userData.noSolid=1;const a1=bx58(R,.32,1.6,.32,W,79.3,3.4,61);a1.rotation.z=-.35;a1.userData.noSolid=1;cy58(R,.24,.4,Bl,79.6,4.15,61,null,14,Math.PI/2).userData.noSolid=1;const a2=bx58(R,1.4,.26,.26,W,78.9,4.2,61);a2.rotation.z=-.2;a2.userData.noSolid=1;cy58(R,.14,.5,'#111827',78.2,3.9,61,null,10).userData.noSolid=1;
    for(let k=0;k<6;k++)cy58(R,.14,.2,'#c9a46a',76+(k%3)*.5,2.15,60.4+Math.floor(k/3)*.5,{metalness:.8,roughness:.3},10).userData.noSolid=1}
  /* îlots d'établis avec étaux et panneaux d'outils */
  workbench58(R,53,42.6,10,4,true);workbench58(R,65,42.6,10,4,true);
  {const r=rnd58(31);[[54,44],[60,45.8],[66,44.2],[71,45.6]].forEach(([x,z])=>{bx58(R,.9,.18,.35,'#b91c1c',x,2.44,z).userData.noSolid=1;cy58(R,.05,.7,'#d1d5db',x+.7,2.4,z,{metalness:.8,roughness:.3},8,0,Math.PI/2).userData.noSolid=1})}
  /* mur d'outils + servantes (mur ouest) */
  pl58(R,18,4.4,texM58(pegTex58()),-.85,5.8,63,Math.PI/2);[56.5,60,63.5,67,70.5].forEach((z,i)=>{bx58(R,2,3.2,2.8,i%2?'#b91c1c':'#1d4ed8',.15,1.6,z,{roughness:.4,metalness:.2});for(let k=0;k<5;k++)bx58(R,.05,.08,1.8,'#d1d5db',1.17,.6+k*.55,z,{metalness:.8,roughness:.25}).userData.noSolid=1});
  /* métrologie : MMT, marbre, armoire à instruments */
  {pl58(R,28,10.5,new THREE.MeshStandardMaterial({color:'#9fb0bd',roughness:.5}),16,.01,47.75,0,-Math.PI/2).userData.noSolid=1;
    const x=12,z=45.5;T3.solids.push([x-3.5,z-2.5,7,5]);bx58(R,6.6,1.5,4.6,'#6b7280',x,.75,z,MU).userData.noSolid=1;bx58(R,7,.9,5,'#2d3036',x,1.95,z,{roughness:.25}).userData.noSolid=1;[-3.1,3.1].forEach(s=>bx58(R,.6,4.4,.8,'#e5e7eb',x+s,4.6,z-1,MU).userData.noSolid=1);bx58(R,7,.8,1,'#e5e7eb',x,7.2,z-1,MU).userData.noSolid=1;bx58(R,1,1,1.2,'#d1d5db',x+.8,7.2,z-.6,MU).userData.noSolid=1;bx58(R,.45,3.4,.45,'#c7cbd1',x+.8,5,z-.4,MU).userData.noSolid=1;cy58(R,.12,.12,'#dc2626',x+.8,3.2,z-.4,null,10).userData.noSolid=1;sign58(R,'MMT · machine à mesurer 3D',x,7.2,z-.49,4.4,.55,0,'#1f2937','#ffffff',.2);
    T3.solids.push([21.6,42.4,4.8,3.2]);bx58(R,4.8,.8,3.2,'#2d3036',24,2.4,44,{roughness:.25}).userData.noSolid=1;[[-2,-1.2],[2,-1.2],[-2,1.2],[2,1.2]].forEach(([a,b])=>bx58(R,.18,2,.18,'#3f3f46',24+a,1,44+b).userData.noSolid=1);cy58(R,.35,.15,'#e5e7eb',24.8,2.88,44,null,16).userData.noSolid=1;cy58(R,.08,2.2,'#d1d5db',24.8,4,44,MU,10).userData.noSolid=1;bx58(R,.5,.4,.3,'#111827',24.8,4.4,44.2).userData.noSolid=1;
    bx58(R,1.8,5,6,'#d6d3d1',.2,2.5,46);pl58(R,5.6,4.4,new THREE.MeshPhysicalMaterial({color:'#cfe6f2',transparent:true,opacity:.3,roughness:.05}),1.13,2.6,46,Math.PI/2);for(let k=0;k<3;k++){bx58(R,1.4,.08,5.6,'#9ca3af',.3,1.2+k*1.3,46).userData.noSolid=1;for(let j=0;j<5;j++)bx58(R,.6,.35,.6,['#dc2626','#1d4ed8','#111827','#facc15'][(j+k)%4],.5,1.45+k*1.3,43.8+j*1.05).userData.noSolid=1}
    sign58(R,'MÉTROLOGIE · 20 °C',16,9,46.5,6,1.1,0,'#0f766e','#ffffff',.3,true);[-1,1].forEach(s=>cy58(R,.02,CH-9.6,'#111827',16+s*2.6,9.5+(CH-9.6)/2,46.5,null,4).userData.noSolid=1)}
  /* Créatelier : découpe laser, imprimantes 3D, bobines */
  {bx58(R,5,2.6,3,'#27272a',31,1.3,68.5);bx58(R,5,.6,3,'#f97316',31,2.9,68.5,{transparent:true,opacity:.55,roughness:.1}).userData.noSolid=1;cy58(R,.25,CH-3.2,'#9ca3af',33,3.2+(CH-3.2)/2,69.6,MU,10).userData.noSolid=1;sign58(R,'Découpe laser',31,1.8,70.01,2.6,.5,0,'#111827','#f97316',.25);
    [[41.5,57.5],[41.5,67.5]].forEach(([x,z])=>{bx58(R,7,.16,3,'#d6b98c',x,1.97,z).userData.noSolid=1;[[-3.3,-1.3],[3.3,-1.3],[-3.3,1.3],[3.3,1.3]].forEach(([a,b])=>bx58(R,.16,1.9,.16,'#52525b',x+a,.95,z+b).userData.noSolid=1);T3.solids.push([x-3.5,z-1.5,7,3]);
      [-1.8,1.8].forEach((a,k)=>{const X=x+a;[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([p,q])=>bx58(R,.08,1.4,.08,'#111827',X+p,2.75,z+q).userData.noSolid=1);bx58(R,1.3,.1,1.3,'#111827',X,3.45,z).userData.noSolid=1;bx58(R,1.1,.06,1.1,'#9ca3af',X,2.15,z,MU).userData.noSolid=1;bx58(R,.5,.4-k*.15,.5,['#f26b1d','#0d9488'][k],X,2.4,z).userData.noSolid=1;cy58(R,.3,.2,['#e11d48','#2563eb'][k],X+.9,3.7,z,null,14,Math.PI/2).userData.noSolid=1})});
    bx58(R,10,5,1.4,'#5b4636',31,2.5,74);for(let s=0;s<3;s++){bx58(R,9.8,.1,1.3,'#3b2a1e',31,1+s*1.5,74).userData.noSolid=1;for(let k=0;k<9;k++)cy58(R,.4,.32,['#f26b1d','#0d9488','#8a2035','#d4a017','#e5e7eb','#111827','#2f5d9b','#16a34a','#a855f7'][(k+s*2)%9],27+k*1,1.45+s*1.5,73.6,null,14,Math.PI/2).userData.noSolid=1}
    sign58(R,'CRÉATELIER · fablab',37,9,62,6,1.1,0,'#c2410c','#ffffff',.3,true);[-1,1].forEach(s=>cy58(R,.02,CH-9.6,'#111827',37+s*2.6,9.5+(CH-9.6)/2,62,null,4).userData.noSolid=1)}
  /* rayonnage à palettes (mur est) + transpalette */
  T3.solids.push([96.3,32,3.7,40]);rack58(R,96.6,72,40,Math.PI/2);
  {const x=92,z=70;bx58(R,1.4,.3,4,'#374151',x-.55,.25,z).userData.noSolid=1;bx58(R,1.4,.3,4,'#374151',x+.55,.25,z).userData.noSolid=1;bx58(R,1.6,1.2,.8,'#dc2626',x,.8,z-2.2).userData.noSolid=1;const h=bx58(R,.12,3,.12,'#111827',x,2.4,z-2.6);h.rotation.x=-.3;h.userData.noSolid=1;T3.solids.push([x-1,z-2.6,2,4.6])}
  /* bacs à copeaux, poste FAO, tableau 5S */
  tray58(R,5,25.5);tray58(R,38,38);pcDesk(R,5,8,0);
  {bx58(R,4.4,2.6,.1,'#9ca3af',90,4.6,36.2).userData.noSolid=1;pl58(R,4.2,2.2,texM58(fiveSTex58()),90,4.6,36.26);[-2,2].forEach(s=>bx58(R,.12,5.8,.12,'#6b7280',90+s,2.9,36.2).userData.noSolid=1);T3.solids.push([87.6,35.8,4.8,.8])}
  /* marquage au sol */
  const YL=new THREE.MeshStandardMaterial({color:'#facc15',roughness:.6});YL.userData.ds=1;const line=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1);const m=new THREE.Mesh(new THREE.PlaneGeometry(L,.26),YL);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(z2-z1,x2-x1);m.position.set((x1+x2)/2,.014,(z1+z2)/2);m.userData.noSolid=1;R.add(m)};
  line(46,42,46,74.6);line(54,42,54,74.6);line(2,23,40,23);line(2,29.6,40,29.6);line(2,38.5,96,38.5);line(2,41.6,96,41.6);
  {const t=ctex58('hatch',64,64,(g,w,h)=>{g.fillStyle='#facc15';g.fillRect(0,0,w,h);g.fillStyle='#111827';for(let i=-64;i<64;i+=22){g.beginPath();g.moveTo(i,0);g.lineTo(i+11,0);g.lineTo(i+75,h);g.lineTo(i+64,h);g.fill()}});[[78,30.6,5,3],[50,72.2,8,1.4],[47.9,9.5,1.6,12]].forEach(([x,z,w,d])=>{const tt=t.clone();tt.needsUpdate=true;tt.repeat.set(w/1.5,d/1.5);pl58(R,w,d,new THREE.MeshStandardMaterial({map:tt,roughness:.6}),x,.016,z,0,-Math.PI/2).userData.noSolid=1})}
  pl58(R,6.5,1,new THREE.MeshStandardMaterial({map:wallTxt58('ALLÉE PIÉTONNE','#facc15'),transparent:true,roughness:.6}),50,.018,58,0,-Math.PI/2).userData.noSolid=1;
  /* signalétique murale */
  pl58(R,22,3.4,new THREE.MeshBasicMaterial({map:wallTxt58('USINAGE','#1f4e8c'),transparent:true}),20,9,-.8);pl58(R,22,3.4,new THREE.MeshBasicMaterial({map:wallTxt58('ROBOTIQUE','#c2410c'),transparent:true}),83,9,-.8);
  pl58(R,26,3,new THREE.MeshBasicMaterial({map:wallTxt58('HALLE TECHNOLOGIQUE · GMP','#8a2035'),transparent:true}),24,9,75.8,Math.PI);
  [25,62.5,87.5].forEach(x=>pl58(R,1.4,1.4,texM58(epiTex58()),x,4.2,-.02));[[37.5,75.0],[75,75.0]].forEach(([x,z])=>pl58(R,1.4,1.4,texM58(epiTex58()),x,4.2,z,Math.PI));
  pl58(R,1.8,1.8,new THREE.MeshBasicMaterial({map:clockTex58(),transparent:true}),56,9.5,-.8);
  bx58(R,1.6,1.6,.5,'#16a34a',60,4.4,75.7).userData.noSolid=1;pl58(R,1.2,1.2,texM58(signTex('+','#16a34a','#ffffff',1)),60,4.4,75.44,Math.PI);sign58(R,'Premiers secours',60,3.2,75.44,2.2,.4,Math.PI,'#16a34a','#ffffff',.2);
  shine58(R,c0)};

/* =================== grandes machines détaillées =================== */
const MACH58={};
MACH58.bellotti=B=>{const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};const OR='#f26b1d',MU={metalness:.5,roughness:.35};
  A(12,1.3,7,'#5b6470',0,.65,0,MU);A(11.2,.35,5.6,'#d8c9a3',0,1.48,.2,{roughness:.9});for(let i=-2;i<=2;i++)A(11.2,.03,.12,'#8f7f5c',0,1.67,.2+i*1.05);[-1,1].forEach(s=>A(.5,.5,7,'#2b2f36',s*5.8,1.55,0,MU));
  [-1,1].forEach(s=>{A(1.3,6.6,1.6,OR,s*5.6,4.6,-1.4,{roughness:.45});A(1.7,.7,2.1,'#3f444b',s*5.6,1.65,-1.4,MU)});A(12.6,1.5,1.8,OR,0,8.4,-1.4,{roughness:.45});A(12.6,.2,.3,'#111827',0,7.6,-.45);
  A(2.2,2.2,1.6,'#e5e7eb',-.6,8.2,-.1,MU);A(1,3.4,1,'#d1d5db',-.6,5.6,.3,MU);A(1.4,.9,1.2,'#374151',-.6,3.6,.3);
  const sp=new THREE.Mesh(geo('bsp58',()=>new THREE.CylinderGeometry(.28,.22,1.1,14)),mat('#9ca3af',{metalness:.8,roughness:.25}));sp.position.set(-.6,2.7,.3);B.add(sp);const tl=new THREE.Mesh(geo('btl58',()=>new THREE.CylinderGeometry(.06,.06,.5,8)),mat('#e5e7eb',{metalness:.9,roughness:.2}));tl.position.set(-.6,1.95,.3);B.add(tl);
  A(2.4,.45,1.7,'#f3c9a0',-.6,1.88,.5);A(.16,3.4,.16,'#3f3f46',6.6,3.3,2.8);A(1.7,1.25,.35,'#1f2937',6.6,5.2,2.9);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.9),new THREE.MeshStandardMaterial({color:'#0b3a5a',emissive:'#3b9be0',emissiveIntensity:.8}));sc.position.set(6.6,5.25,3.08);B.add(sc);
  [[-6.4,3.6],[6.4,3.6]].forEach(([x,z])=>{A(.25,4,.25,'#facc15',x,2,z);for(let k=0;k<4;k++)A(.27,.3,.27,'#111827',x,.6+k*1,z)});
  const ho=new THREE.Mesh(geo('bho58',()=>new THREE.CylinderGeometry(.3,.3,1.3,12)),mat('#1f2937',{roughness:.7}));ho.position.set(-.6,9.75,-.4);B.add(ho);
  const T=signTex('BELLOTTI · 5 axes','#f26b1d','#111827',5);const pl=new THREE.Mesh(new THREE.PlaneGeometry(4,.8),new THREE.MeshStandardMaterial({map:T,emissive:'#fff',emissiveMap:T,emissiveIntensity:.15}));pl.position.set(0,8.4,-.49);B.add(pl)};
MACH58['5axes']=B=>{const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};const MU={metalness:.5,roughness:.35};
  A(9,1.2,6.6,'#2f3640',0,.6,0);A(8.6,5.6,6.2,'#dfe3e8',0,4,0,{roughness:.45,metalness:.15});A(8.7,.5,6.3,'#3a4250',0,6.95,0);A(5.2,4.2,.25,'#3a4250',-.9,3.9,3.12);
  const gw=new THREE.Mesh(new THREE.PlaneGeometry(4.4,3.3),new THREE.MeshPhysicalMaterial({color:'#bcd7e6',roughness:.05,transparent:true,opacity:.35}));gw.position.set(-.9,4,3.26);B.add(gw);
  A(4,.3,3,'#4b5563',-.9,1.9,.8);const tb=new THREE.Mesh(geo('5t58',()=>new THREE.CylinderGeometry(1.2,1.2,.4,24)),mat('#6b7280',MU));tb.position.set(-.9,2.25,.8);B.add(tb);
  const tu=new THREE.Mesh(geo('5w58',()=>new THREE.CylinderGeometry(.75,.75,.55,20)),mat('#c9a46a',{metalness:.85,roughness:.25}));tu.position.set(-.9,2.75,.8);B.add(tu);for(let i=0;i<8;i++){const bl=boxM(.08,.5,.5,'#c9a46a',-.9+Math.cos(i*.785)*.8,2.75,.8+Math.sin(i*.785)*.8,{metalness:.85,roughness:.25});bl.rotation.y=-i*.785;B.add(bl)}
  A(1.2,2.4,1.2,'#374151',-.9,5.4,.4);const sp=new THREE.Mesh(geo('5s58',()=>new THREE.CylinderGeometry(.25,.2,.9,12)),mat('#9ca3af',MU));sp.position.set(-.9,3.8,.4);B.add(sp);
  const li=new THREE.Mesh(new THREE.PlaneGeometry(7,5),new THREE.MeshBasicMaterial({color:'#fff7e0'}));li.rotation.x=Math.PI/2;li.position.set(0,6.64,0);B.add(li);
  A(1.8,3,.6,'#1f2937',3.6,4.4,3.35);const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1),new THREE.MeshStandardMaterial({color:'#0b3a5a',emissive:'#22c55e',emissiveIntensity:.55}));sc.position.set(3.6,5.1,3.66);B.add(sc);for(let i=0;i<12;i++)A(.18,.14,.05,i%5?'#9ca3af':'#dc2626',3.1+(i%4)*.33,3.8-Math.floor(i/4)*.3,3.67);
  [['#22c55e',7.45],['#f59e0b',7.8],['#ef4444',8.15]].forEach(([c,y])=>{const l=new THREE.Mesh(geo('lt58',()=>new THREE.CylinderGeometry(.16,.16,.33,12)),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:c==='#22c55e'?.9:.15}));l.position.set(3.8,y,-2.6);B.add(l)});
  A(1.6,1.6,4,'#4b5563',-5.2,.8,-.6);const rp=A(1.4,.3,3.4,'#6b7280',-5.2,2.6,-2.4,MU);rp.rotation.x=.55;A(2.6,1.4,1.6,'#1e40af',-2.5,.7,-3.8);
  const T=signTex('DMU 50 · 5 axes','#1f2937','#e5e7eb',8);const pl=new THREE.Mesh(new THREE.PlaneGeometry(4,.42),new THREE.MeshStandardMaterial({map:T,emissive:'#fff',emissiveMap:T,emissiveIntensity:.2}));pl.position.set(-.9,6.95,3.17);B.add(pl)};
MACH58.tourcn=B=>{const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};const MU={metalness:.55,roughness:.3};
  A(10,1.1,5.6,'#2f3640',0,.55,0);A(9.6,5,5.2,'#e7eaee',0,3.6,0,{roughness:.45,metalness:.15});A(9.7,.5,5.3,'#3a4250',0,6.3,0);A(4.8,3.3,.22,'#3a4250',-1.2,3.7,2.66);
  const gw=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.7),new THREE.MeshPhysicalMaterial({color:'#bcd7e6',roughness:.05,transparent:true,opacity:.35}));gw.position.set(-1.2,3.75,2.79);B.add(gw);
  const ch=new THREE.Mesh(geo('tc58',()=>new THREE.CylinderGeometry(.9,.9,.8,24)),mat('#9ca3af',MU));ch.rotation.z=Math.PI/2;ch.position.set(-3.1,3.6,.9);B.add(ch);[0,2.09,4.19].forEach(a=>A(.4,.3,.3,'#4b5563',-2.6,3.6+Math.sin(a)*.6,.9+Math.cos(a)*.6));
  const sh=new THREE.Mesh(geo('ts58',()=>new THREE.CylinderGeometry(.25,.25,2.6,14)),mat('#d1d5db',MU));sh.rotation.z=Math.PI/2;sh.position.set(-1.3,3.6,.9);B.add(sh);const tu=new THREE.Mesh(geo('tt58',()=>new THREE.CylinderGeometry(.7,.7,.6,8)),mat('#4b5563',MU));tu.position.set(.6,4.6,.3);B.add(tu);
  const li=new THREE.Mesh(new THREE.PlaneGeometry(8,4),new THREE.MeshBasicMaterial({color:'#fff7e0'}));li.rotation.x=Math.PI/2;li.position.set(0,6.04,0);B.add(li);
  A(1.8,3.2,.6,'#1f2937',3.8,4,2.95);const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1),new THREE.MeshStandardMaterial({color:'#0b3a5a',emissive:'#38bdf8',emissiveIntensity:.6}));sc.position.set(3.8,4.8,3.26);B.add(sc);
  [['#22c55e',6.9],['#f59e0b',7.25],['#ef4444',7.6]].forEach(([c,y])=>{const l=new THREE.Mesh(geo('lt58',()=>new THREE.CylinderGeometry(.16,.16,.33,12)),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:c==='#22c55e'?.9:.15}));l.position.set(4.3,y,-2.1);B.add(l)});
  A(1.6,1.8,3,'#4b5563',5.6,.9,-.8);const rp=A(1.4,.3,2.6,'#6b7280',5.6,2.4,-2,MU);rp.rotation.x=.5;
  const T=signTex('TOUR CN · 2 axes','#1f2937','#e5e7eb',8);const pl=new THREE.Mesh(new THREE.PlaneGeometry(4,.42),new THREE.MeshStandardMaterial({map:T,emissive:'#fff',emissiveMap:T,emissiveIntensity:.2}));pl.position.set(-1.2,6.3,2.67);B.add(pl)};
MACH58.fraiseuse=B=>{const A=(w,h,d,c,x,y,z,o)=>{const m=boxM(w,h,d,c,x,y,z,o);B.add(m);return m};const C='#4f6b7a',C2='#3e5563',MU={metalness:.55,roughness:.35};
  A(3.6,.8,4.8,C2,0,.4,-.4);A(2.6,6,2.6,C,0,3.8,-1.2,{roughness:.5});A(2.8,2.2,2.2,C,0,2.4,1);A(2.4,.6,2,C2,0,3.8,1.1);A(6.6,.45,1.4,'#6b7b86',0,4.35,1.2,MU);for(let k=-1;k<=1;k++)A(6.6,.03,.1,'#2b2f36',0,4.59,1.2+k*.4);
  A(1.4,.45,.9,'#1f2937',.9,4.8,1.2);A(1.1,.3,.6,'#f3c9a0',.9,5.1,1.2);
  [-1,1].forEach(s=>{const t=new THREE.Mesh(geo('hw58f',()=>new THREE.TorusGeometry(.45,.06,8,18)),mat('#d1d5db',MU));t.position.set(s*3.55,4.35,1.2);t.rotation.y=Math.PI/2;B.add(t);A(.08,.08,.9,'#9ca3af',s*3.5,4.35,1.2,MU)});
  {const t=new THREE.Mesh(geo('hw58f',()=>new THREE.TorusGeometry(.45,.06,8,18)),mat('#d1d5db',MU));t.position.set(0,2.6,2.2);B.add(t)}
  A(1.8,1.2,4.2,C,0,7.4,-.2);A(1.4,2.2,1.4,C,.9-.9,6.6,1.6);const q=new THREE.Mesh(geo('fq58',()=>new THREE.CylinderGeometry(.22,.22,.4,12)),mat('#d1d5db',MU));q.position.set(0,5.3,1.6);B.add(q);const tl=new THREE.Mesh(geo('ft58',()=>new THREE.CylinderGeometry(.09,.09,.25,10)),mat('#e5e7eb',{metalness:.9,roughness:.2}));tl.position.set(0,5.0,1.6);B.add(tl);
  const mo=new THREE.Mesh(geo('fm58',()=>new THREE.CylinderGeometry(.55,.55,1.2,16)),mat('#2f3e48'));mo.position.set(0,8.6,-1.4);B.add(mo);A(1,.8,1,C2,0,8.1,1.6);
  A(.1,1.4,.1,'#374151',2,6.4,1.8);A(1.3,.8,.2,'#111827',2,7.2,1.9);const dr=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.6),new THREE.MeshStandardMaterial({color:'#052e16',emissive:'#22c55e',emissiveIntensity:.7}));dr.position.set(2,7.2,2.01);B.add(dr);
  const T=signTex('HURON · fraiseuse','#3e5563','#e5e7eb',4);const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.45),new THREE.MeshStandardMaterial({map:T}));pl.position.set(0,5.6,.11);B.add(pl)};
{const _m3=machine3D;machine3D=function(B,id){const f=MACH58[id];if(f){f(B);B.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;if(m.material&&m.material.metalness>=.3)m.material.userData.gr=1}});return}_m3(B,id);if(id==='imp3d')B.scale.setScalar(1.35)}}

/* =================== département GMP : sols, murs colorés, toilettes, atelier =================== */
{const _bi=BUILD3D.iut;BUILD3D.iut=function(R){_bi(R);const CH=T3.CH||10.5;
  const RF={cao:['carpet','#55657a'],dir:['parquet'],lean:['lino','#c4c8cc'],amphi:['carpet','#6b3a48'],atelier:['epoxy'],hall:['terr'],rdm:['lino','#9aa0a6'],cafet:['terra']};
  ROOMS.forEach(r=>{const f=RF[r.id];if(f){const t=floorTex58(f[0],f[1]).clone();t.needsUpdate=true;const rep=f[0]==='terr'?8:f[0]==='terra'?6:f[0]==='parquet'?7:10;t.repeat.set(r.w/rep,r.h/rep);
      const M=new THREE.MeshStandardMaterial({map:t,roughness:f[0]==='carpet'?.95:.55});M.userData.ds=1;M.userData.gr=1;pl58(R,r.w-.6,r.h-.6,M,r.x+r.w/2,.012,r.y+r.h/2,0,-Math.PI/2).userData.noSolid=1}
    const top=r.y<40;const col=new THREE.Color(r.c).lerp(new THREE.Color('#efe7da'),.42).getStyle();const AM=new THREE.MeshStandardMaterial({color:col,map:plasterTex(),roughness:.92});AM.userData.ds=1;
    pl58(R,r.w-1.3,CH-3.65,AM,r.x+r.w/2,3.45+(CH-3.65)/2,top?r.y+.6:r.y+r.h-.6,top?0:Math.PI).userData.noSolid=1;
    const dx=r.x+r.w/2,z=top?r.y+r.h+.07:r.y-.07,BM=mat(r.c,{roughness:.6});[[r.x+.3,dx-3.4],[dx+3.4,r.x+r.w-.3]].forEach(([a,b])=>{if(b-a>.5){const m=bx58(R,b-a,.6,.04,r.c,(a+b)/2,6.3,z);m.userData.noSolid=1}})});
  /* toilettes au bout du couloir */
  {const x=99.84;[42.4,47.6].forEach(z=>bx58(R,.3,7.8,.4,'#3f444b',x,3.9,z).userData.noSolid=1);bx58(R,.3,.4,5.6,'#3f444b',x,7.9,45).userData.noSolid=1;bx58(R,.14,7.4,4.8,'#5b7c99',x+.06,3.7,45,{roughness:.55}).userData.noSolid=1;bx58(R,.3,.12,.8,'#d4d4d8',x-.15,3.6,43.2,{metalness:.7,roughness:.3}).userData.noSolid=1;
    pl58(R,2.4,1.2,texM58(wcTex58()),x-.12,9.3,45,-Math.PI/2);const L=new THREE.MeshStandardMaterial({color:'#16a34a',emissive:'#22c55e',emissiveIntensity:.9});L.userData.ds=1;const lm=bx58(R,.1,.35,.9,'#16a34a',x-.1,6.2,46.6);lm.material=L;lm.userData.noSolid=1;T3.wc58=L;
    sign58(R,'Toilettes →',92,8.6,45,3.2,.7,0,'#1d4ed8','#ffffff',.3,true)}
  /* atelier du département : établi, vilebrequin de Timothée, perceuse, panneau d'outils */
  workbench58(R,21.5,62.6,8,3,false);{const ck=crank58(1.6);ck.position.set(25.4,2.62,63.9);ck.rotation.y=.25;R.add(ck);bx58(R,.35,.3,.4,'#374151',24.6,2.5,63.9).userData.noSolid=1;bx58(R,.35,.3,.4,'#374151',26.2,2.5,64.1).userData.noSolid=1;
    sign58(R,'Vilebrequin de Timothée · NE PAS JETER',25.4,2.55,65.62,3.2,.32,0,'#facc15','#111827',.15)}
  drill58(R,5.5,67.5);pl58(R,11,4,texM58(pegTex58()),10,5.6,72.3,Math.PI);
  /* cafét' : machine à café, micro-ondes */
  bx58(R,2.2,5,2.4,'#3b2414',96.6,2.5,62);pl58(R,2,4.6,emM58(vendTex58(2),.35),95.46,2.6,62,-Math.PI/2);bx58(R,1.4,.9,1,'#e5e7eb',86,2.65,60.4).userData.noSolid=1;bx58(R,.9,.6,.05,'#111827',85.9,2.65,60.92).userData.noSolid=1};}

/* =================== références de la promo =================== */
const FIX58={s49:{map:'iut',x:80,y:45},s66:{map:'iut',x:25.5,y:59.5},s61:{map:'hall',x:76,y:61},s62:{map:'guinguette',x:76,y:55}};
['s49','s61','s62','s66','maelan'].forEach(k=>NOWANDER.add(k));
const MAEL58={id:'maelan',n:'Maelan « Dark Bethus »',x:57,y:58,coat:'#18181b',seed:'maelan dark bethus',pants:'#111827'};
function fixNpc58(id,p){const c=CARDS[id];if(!c||!c.stu)return null;return{id,n:SN(c),x:p.x,y:p.y,coat:GRP_COL[c.stu.g],seed:c.n}}
Object.keys(MAPS).forEach(k=>{const M=MAPS[k];if(typeof M.npcs!=='function')return;const f=M.npcs;M.npcs=function(){let L=f.apply(this,arguments)||[];L=L.filter(n=>!FIX58[n.id]&&n.id!=='maelan');
  Object.entries(FIX58).forEach(([id,p])=>{if(p.map===k){const n=fixNpc58(id,p);if(n)L.push(n)}});if(k==='iut')L.push(MAEL58);return L}});
QS.push(
 {id:'desinvolte',n:'Pas si désinvolte',giver:'maelan',where:'Département GMP · hall',ch:'side',
  intro:["Salut ! Maelan. Enfin… ici tout le monde m’appelle Dark Bethus.","Mon maître de stage vient d’écrire dans mon évaluation : « un peu désinvolte ». Désinvolte ! Moi j’appelle ça être zen sous pression.","Tu m’aides à lui répondre ? Demande d’abord conseil à Eliott, le délégué : il sait parler aux tuteurs."],
  steps:[{npc:'deleg',t:'Demande conseil à Eliott Bureau, le délégué (département GMP)',lines:["Maelan s’est encore fait traiter de désinvolte ? Classique.","Dis-lui de remercier pour le retour et de proposer un point d’avancement chaque vendredi. Les tuteurs adorent les points d’avancement."]},
   {npc:'maelan',t:'Aide Maelan à écrire son mail (hall du département GMP)',lines:["Alors, Eliott a dit quoi ? On écrit quoi ?"],choice:[
     {t:'« Merci pour votre retour. Je vous propose un point d’avancement chaque vendredi. »',k:'mael_pro',lines:["Poli, carré, constructif. Envoyé ! 📧","*deux minutes plus tard* Il a répondu : « Très bonne initiative. » Dark Bethus remonte dans son estime."]},
     {t:'« Désinvolte ? Je préfère « détendu ». Cordialement. »',k:'mael_fun',lines:["Ha ! Ça me tente… mais non, on reste pro.","*efface, réécrit la version polie, envoie* Merci quand même, ça m’a fait rire."]}]}],
  rew:{t:60,cards:['Dark Bethus']}},
 {id:'alternant',n:'L’alternant de Novatics',giver:'s61',where:'Hall de l’IUT · stand Novatics',ch:'side',
  intro:["Salut… Marius, alternant chez Novatics. Mon tuteur, c’est Charius Malline, le monsieur du stand juste là.","Cette semaine, il m’a confié la cotation de toute la ligne, trois gammes d’usinage, l’inventaire du magasin… et le café de l’équipe.","Tu peux aller lui demander s’il y a vraiment TOUT ça pour vendredi ?"],
  steps:[{npc:'novatics',t:'Demande à Charius Malline (stand Novatics, hall de l’IUT) si Marius a vraiment tout ça à rendre',lines:["Marius ? Un alternant en or ! Il fait tout, et il le fait bien.","Pour vendredi ? Oui. Et lundi je comptais lui confier l’audit 5S. Mais dis-lui qu’il a droit à une pause café… de quatre minutes."]},
   {npc:'s61',t:'Rapporte la réponse à Marius (stand Novatics)',lines:["Quatre minutes ? C’est une augmentation de cent pour cent !","Merci. Je vais lui proposer qu’on priorise ensemble mes tâches… c’est du lean, ça, non ? Il ne pourra pas dire non."]}],
  rew:{t:60,free:1}},
 {id:'vilebrequin',n:'Le vilebrequin de Timothée',giver:'s66',where:'Atelier du département GMP',ch:'side',
  intro:["Salut ! Timothée. J’ai encore ramené mon vilebrequin pour que Grégoire le contrôle. Troisième fois cette semaine…","Les manetons, je les veux au centième. Tu peux demander à Grégoire s’il a cinq minutes pour moi ?"],
  steps:[{npc:'tech',t:'Demande à Grégoire Beau (atelier du département) de contrôler le vilebrequin',lines:["Encore le vilebrequin de Timothée ?! Il me le ramène plus souvent que ses comptes rendus de TP.","Bon. *pose la pièce sur les vés, sort le comparateur* … Faux-rond : 0,01 mm. Parfait. Comme les deux dernières fois."]},
   Q('tech','Réponds à la question de Grégoire','Sur un vilebrequin, les manetons servent à…',['Recevoir les têtes de bielles','Fixer le volant moteur','Graisser les cylindres'],0,'Les manetons sont les portées excentrées où s’articulent les têtes de bielles ; les tourillons, eux, tournent dans les paliers du bloc moteur.'),
   {npc:'s66',t:'Annonce le verdict à Timothée (atelier du département)',lines:["0,01 mm de faux-rond ? Je le savais !","Bon… je le ramènerai quand même la semaine prochaine, au cas où. Merci, tiens, prends ça."]}],
  rew:{t:70,cards:['Vilebrequin']}});
{const _ns58=npcScript;const L58={
  s49:['Salut ! Attends, je reviens… je vais aux toilettes.','Encore moi ? Oui, j’en reviens. Et j’y retourne dans dix minutes : c’est le café du distributeur.','Si on te demande où je suis : aux toilettes. C’est toujours la bonne réponse.','Les toilettes du fond du couloir, c’est mon deuxième bureau.'],
  s61:['Charius m’a envoyé un mail à 23 h 47 : « petite tâche rapide pour demain ». Elle fait quarante pages.','L’alternance : deux semaines à l’IUT, deux semaines chez Novatics, zéro semaine de repos.','Tu veux un dossier ? J’en ai sept. Prends celui du dessus, c’est le plus léger.'],
  s66:['Mon vilebrequin ? Je le ramène à Grégoire pour un dernier contrôle. Le dernier, promis.','Tourillons, manetons, contrepoids… c’est beau, un vilebrequin. Je ne me lasse pas.','Grégoire dit que je viens plus à l’atelier pour mon vilebrequin que pour les TP. Il n’a pas tort.'],
  s62:['Soirée d’intégration à Port-Jean ! Les policiers m’ont pris comme volontaire pour leur démo d’éthylotest : 0,00. Je suis le Sam de la soirée 🚗','Après la démo, le BDE m’a traîné sur la piste de danse. Je n’en suis toujours pas ressorti.','Si tu veux rentrer à Carquefou ce soir, je ramène tout le monde. Ceinture pour tout le monde, hein.'],
  maelan:['Désinvolte, moi ? Je suis juste… économe en énergie.','Dark Bethus, c’est un surnom de l’IUT. Le côté obscur de la cotation, paraît-il.','Mon maître de stage dit que je suis désinvolte. Je dis que je suis serein. On a le même tableau Excel, mais pas la même lecture.']};
  const DONE58={maelan:'Mon tuteur m’a félicité pour mon point du vendredi. Désinvolte, mais organisé !',s61:'Depuis qu’on priorise ensemble, j’ai même eu une pause de six minutes hier. Record battu.',s66:'Faux-rond 0,01. Je dors beaucoup mieux depuis.'};
  const QOF={maelan:'desinvolte',s61:'alternant',s66:'vilebrequin'};
  npcScript=function(id){
    if(L58[id]){const q=questHook(id);if(q)return q;if(id==='s49'&&T3&&T3.hugo&&T3.hugo.st==='in')return{lines:['(à travers la porte) Occupé !','… J’arrive, j’en ai pour deux minutes. Trois maximum.']};
      S.talk=S.talk||{};const k=S.talk['v58'+id]||0;S.talk['v58'+id]=k+1;const Ls=L58[id];const out=[Ls[k%Ls.length]];if(QOF[id]&&qDone(QOF[id])&&k%2)out.push(DONE58[id]);return{lines:out}}
    const r=_ns58(id);if(!r||!r.lines||r.choices||r.duel||r.end)return r;S.talk=S.talk||{};const k=S.talk['w58'+id]||0;
    const add=(t,every=2)=>{S.talk['w58'+id]=k+1;return k%every===0?{...r,lines:[...r.lines,t]}:r};
    if(id==='flic2'&&ST&&ST.map==='guinguette')return add('Merci encore à Corentin pour la démo d’éthylotest : zéro pile. Un exemple pour toute la promo !',1);
    if(id==='deleg')return add('Tu cherches Hugo Collier ? Va voir vers les toilettes, au bout du couloir. Il y est toujours… ou il en revient.',3);
    if(id==='novatics')return add('Marius ? Notre meilleur alternant. Il a juste… un tout petit peu beaucoup de travail cette semaine.',2);
    if(id==='tech')return add('Timothée m’a encore ramené son vilebrequin. Je commence à le connaître mieux que le mien.',3);
    return r}}

/* ---------- animation : Hugo et les toilettes, robot, pont roulant, accessoires ---------- */
function props58(){const C=T3.chars||{};let n=0;const sc=c=>1/((c.g&&c.g.scale.x)||1);
  const tim=C.s66;if(tim&&tim.g&&!tim._p58){tim._p58=1;const k=sc(tim);const ck=crank58(1.45*k);ck.position.set(0,2.9*k,.95*k);tim.g.add(ck);n++}
  const mar=C.s61;if(mar&&mar.g&&!mar._p58){mar._p58=1;const k=sc(mar);const g=new THREE.Group();['#2f5d9b','#b91c1c','#0f766e','#d4a017','#2f5d9b','#7c3aed'].forEach((c,i)=>{const b=new THREE.Mesh(geo('fold58',()=>new THREE.BoxGeometry(.85,.17,.7)),mat(c));b.position.set(0,i*.18,0);b.rotation.y=(i%2-.5)*.14;b.castShadow=true;g.add(b)});g.scale.setScalar(k);g.position.set(0,2.55*k,.72*k);mar.g.add(g);n++}
  const ma=C.maelan;if(ma&&ma.hands&&!ma._p58){ma._p58=1;const p=new THREE.Group();p.add(new THREE.Mesh(geo('ph58',()=>new THREE.BoxGeometry(.2,.4,.035)),mat('#111827')));const s=new THREE.Mesh(geo('ph58s',()=>new THREE.PlaneGeometry(.17,.35)),new THREE.MeshBasicMaterial({color:'#93c5fd'}));s.position.z=.019;p.add(s);p.position.set(0,-.24,.1);p.rotation.x=-.5;ma.hands[1].add(p);n++}
  return n}
function pose58(c,k){if(!c||!c.arms)return;if(k==='hold1'){c.arms[1].rotation.x=-.55;if(c.elbows)c.elbows[1].rotation.x=-1.0}else if(k==='hold2'){c.arms[0].rotation.x=-.5;c.arms[1].rotation.x=-.5;if(c.elbows){c.elbows[0].rotation.x=-1.25;c.elbows[1].rotation.x=-1.25}}
  else if(k==='phone'){c.arms[1].rotation.set(-1.2,0,-.3);if(c.elbows)c.elbows[1].rotation.x=-1.75;if(c.head&&!(ST.dlg&&ST.dlg.n&&ST.dlg.n.id==='maelan'))c.head.rotation.x=.3}}
function hugoTick58(dt){const c=T3.chars&&T3.chars.s49;if(!c||!c.legs||c.g.parent!==T3.root)return;const p=c.g.position;let H=T3.hugo;if(!H)H=T3.hugo={st:'stand',t:3+Math.random()*4,hx:p.x,hz:p.z,ph:0,mv:0};
  const talking=ST.dlg&&ST.dlg.n&&ST.dlg.n.id==='s49';const near=Math.hypot(ST.x-p.x,ST.y-p.z)<3.2;
  const stop=()=>{if(H.mv){H.mv=0;swing(c,0,0)}};
  const walkTo=(tx,tz)=>{const dx=tx-p.x,dz=tz-p.z,L=Math.hypot(dx,dz);if(L<.3){stop();return true}const sp=Math.min(L,dt*3.4);p.x+=dx/L*sp;p.z+=dz/L*sp;c.g.rotation.y=lerpAng(c.g.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*8));H.ph+=dt*9.5;H.mv=1;swing(c,H.ph,.6);return false};
  const wc=v=>{if(T3.wc58){T3.wc58.color.set(v?'#b91c1c':'#16a34a');T3.wc58.emissive.set(v?'#ef4444':'#22c55e')}};
  if(H.st!=='in'&&(talking||near)){stop();return}
  if(H.st==='stand'){H.t-=dt;if(H.t<=0)H.st='go'}
  else if(H.st==='go'){if(walkTo(96.8,45)){H.st='in';H.t=7+Math.random()*5;p.x=103.5;wc(1)}}
  else if(H.st==='in'){H.t-=dt;if(H.t<=0){p.x=96.8;H.st='back';wc(0)}}
  else if(H.st==='back'){if(walkTo(H.hx,H.hz)){H.st='stand';H.t=8+Math.random()*8}}}
function tick58(dt){if(!T3||!ST)return;if(!T3._p58t||T3._p58t<T3.t){T3._p58t=T3.t+.5;props58()}const C=T3.chars||{};
  if(C.s66)pose58(C.s66,'hold2');if(C.s61)pose58(C.s61,'hold2');if(C.maelan)pose58(C.maelan,'phone');
  if(ST.map==='iut')hugoTick58(dt);
  if(T3.crane58&&ST.map==='atelier'){T3.crane58.B.position.x=24+Math.sin(T3.t*.07)*9;T3.crane58.T.position.z=30+Math.sin(T3.t*.11)*22}
  if(T3.rob58&&ST.map==='atelier'){const r=T3.rob58,t=T3.t;r.j1.rotation.y=Math.sin(t*.5)*1.3;r.j2.rotation.z=-.5+Math.sin(t*.7)*.3;r.j3.rotation.z=1.3+Math.sin(t*.7+1.2)*.35}
  if(T3.port58&&ST.map==='atelier')T3.port58.position.x=90+Math.sin(T3.t*.4)*3.2}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{tick58(dt)}catch(e){}}}
{const _b=build3D;build3D=function(){if(T3){T3._p58t=0;T3.hugo=null;T3.crane58=null;T3.rob58=null;T3.port58=null;T3.wc58=null}return _b.apply(this,arguments)}}

/* guinguette de Port-Jean : soirée d'intégration */
{const g0=BUILD3D.guinguette;BUILD3D.guinguette=function(R,W,H){g0(R,W,H);const t=signTex('SOIRÉE D’INTÉGRATION · GMP','#be185d','#ffffff',9);const M=new THREE.MeshStandardMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.3,side:THREE.DoubleSide});M.userData.ds=1;
  const b=new THREE.Mesh(new THREE.PlaneGeometry(14.4,1.6),M);b.position.set(56,7.3,29.6);R.add(b);[48.6,63.4].forEach(x=>{cy58(R,.12,8.3,'#3f3f46',x,4.15,29.6,{metalness:.5,roughness:.4},10)});
  const r=rnd58(5);for(let i=0;i<12;i++){const s=new THREE.Mesh(geo('bal58',()=>new THREE.SphereGeometry(.42,10,8)),mat(['#ef4444','#facc15','#3b82f6','#22c55e','#f97316'][i%5],{roughness:.4}));s.scale.y=1.2;s.position.set(49+i*1.3,8.4+r()*.4,29.6+(r()-.5)*.4);R.add(s)}}}

