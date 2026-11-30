/* ---------- personnages ---------- */
/* ---------- apparence des élèves (2ᵉ tableau Excel) ---------- */
const STU_LOOK=STUDENTS_DB;
const LK={Taille:{'Petit·e':.88,'Moyen·ne':1,'Grand·e':1.11},Corpulence:{'Mince':.78,'Normale':1,'Costaud':1.3},
 Teint:{'Très clair':'#ffe0c7','Clair':'#f6d3b3','Clair rosé':'#f1c7a1','Beige':'#eabf98','Mat':'#d29a6c','Hâlé':'#c68863','Caramel':'#a8704a','Brun':'#8d5a3b','Foncé':'#7b4b30','Très foncé':'#5c3a24'},
 Coupe:{'Mi-longs ébouriffés':12,'Rasé':6,'Dégradé':10,'Courte':0,'En pics':1,'Mèche':2,'Carré':11,'Longue':3,'Queue de cheval':7,'Chignon':5,'Tresses':9,'Bouclée':4,'Afro':8},
 Cheveux:{'Noir':'#141414','Brun foncé':'#2a1c13','Brun':'#4b2e1a','Châtain':'#7a4a26','Châtain clair':'#9a6a3a','Roux':'#b5501e','Blond':'#d8b25a','Blond platine':'#f1e3b1','Gris':'#9ca3af','Blanc':'#f1f5f9','Bleu':'#2563eb','Rose':'#db2777','Violet':'#7c3aed','Vert':'#059669'},
 Yeux:{'Marron':'#4b3621','Noisette':'#6b4423','Ambre':'#a16207','Vert':'#2f6b3a','Bleu':'#3b6fb6','Gris':'#64748b','Noir':'#16181d'},
 Pilosité:{'Aucune':0,'Barbe de 3 jours':1,'Moustache':2,'Bouc':3,'Barbe':4},
 Lunettes:{'Aucune':'none','Rondes':'round','Carrées':'square','De protection':'goggles','De soleil':'sun'},
 'Couvre-chef':{'Rien':'none','Casquette':'cap','Casquette à l’envers':'capr','Bonnet':'beanie','Bob':'bob','Casque de chantier':'helmet','Casque audio':'phones','Fanchon':'fanchon','Headtube':'headtube'},
 Haut:{'Veste teddy':'teddy','Doudoune':'doudoune','T-shirt':'tshirt','Polo':'polo','Chemise':'chemise','Pull':'pull','Sweat à capuche':'hoodie','Veste ouverte':'veste','Blouse d’atelier':'blouse'},
 Couleur:{'Orange':'#f26b1d','Rouge':'#dc2626','Rose':'#db2777','Violet':'#7c3aed','Bleu':'#2563eb','Bleu ciel':'#38bdf8','Turquoise':'#0d9488','Vert':'#16a34a','Vert kaki':'#65733a','Jaune':'#facc15','Marron':'#7c4a21','Beige':'#d6c3a0','Gris':'#6b7280','Noir':'#16181d','Blanc':'#f8fafc','Bordeaux':'#8a2035','Bleu marine':'#172042','Crème':'#e6dfcc','Gris anthracite':'#2f3134','Vert olive':'#5b5e3e','Gris clair':'#cbd5e1','Jean brut':'#2b3a55'},
 Bas:{'Jean':'jean','Jogging':'jogging','Cargo':'cargo','Short':'short','Jupe':'jupe'},Chaussures:{'Baskets':'baskets','Montantes':'montantes','Boots':'boots','De sécurité':'securite'},
 Sac:{'Aucun':'none','Sac à dos':'backpack','Sacoche':'sacoche'},Détail:{'Aucun':'none','Montre':'watch','Chaîne':'chain','Badge IUT':'badge'}};
const FEM_STU=new Set(['ROUX|Anaée','DANIEL|Bleuenn','DUBUSSE ALLAIS|Jade']);
function sheetLook(id){const c=CARDS[id];if(!c||!c.stu)return null;const r=STU_LOOK[c.stu.nom+'|'+c.stu.pre];if(!r)return null;const o={};if(FEM_STU.has(c.stu.nom+'|'+c.stu.pre)){o.fem=1;o.beard=0}const g=(col,map,key)=>{const v=r[col];if(v!=null&&LK[map][v]!==undefined)o[key]=LK[map][v]};
  g('Taille','Taille','height');g('Corpulence','Corpulence','build');g('Teint','Teint','skin');g('Coupe de cheveux','Coupe','hs');g('Couleur des cheveux','Cheveux','hc');g('Yeux','Yeux','eye');g('Pilosité','Pilosité','beard');
  g('Lunettes','Lunettes','eyewear');g('Couvre-chef','Couvre-chef','hat');g('Haut','Haut','topT');g('Couleur du haut','Couleur','coat');g('Bas','Bas','pantsT');g('Couleur du bas','Couleur','pants');
  g('Chaussures','Chaussures','shoesT');g('Couleur des chaussures','Couleur','shoes');g('Sac','Sac','bag');g('Détail','Détail','extra');
  g('Couleur secondaire','Couleur','coat2');g('Sous-couche','Couleur','under');g('Couleur 2 des chaussures','Couleur','shoes2');g('Couleur du sac','Couleur','bagC');g('Couleur du couvre-chef','Couleur','hatc');if(r.Motif)o.print=r.Motif==='GMP'?'gmp':'none';
  if(r.skinTone)o.skin=r.skinTone;if(r.eyeColor)o.eye=r.eyeColor;if(r.eyebrowStyle)o.eyebrowStyle=r.eyebrowStyle;if(r.lipTone)o.lipTone=r.lipTone;if(r.facialHair)o.facialHair=o.fem?'none':r.facialHair;if(r.freckles!=null)o.freckles=!!r.freckles;if(r.expression)o.expression=r.expression;
  if(r.glasses===true&&(!o.eyewear||o.eyewear==='none')){o.eyewear='round';o.glasses=true}if(r.glasses===false&&o.eyewear!=='goggles'){o.eyewear='none';o.glasses=false}
  if(o.hat){o.helmet=o.hat==='helmet';o.phones=o.hat==='phones';o.cap=o.hat==='cap'||o.hat==='capr'}if(o.eyewear){o.goggles=o.eyewear==='goggles';o.glasses=o.eyewear==='round'}return o}
const TOPT=['tshirt','hoodie','pull','chemise','polo','veste','teddy','doudoune'];
function npcOpts(n){const h=hsh(n.seed||n.n);const stu=!!(CARDS[n.id]&&CARDS[n.id].stu);
  const work=n.extra===TOQUE||n.extra===CHARL;
  let topT=n.topT||(n.tie?'chemise':work?'blouse':stu?['tshirt','hoodie','pull','hoodie','polo','tshirt','veste'][(h>>>5)%7]:['chemise','veste','pull','polo','chemise'][(h>>>5)%5]);
  return{seed:n.seed||n.n,bag:stu||n.bag?'backpack':'none',bagC:['#1f2937','#dc2626','#2563eb','#16a34a','#7c3aed'][h%5],pcap:n.pcap,phones:n.phones,gloves:n.gloves,coat:n.coat||'#64748b',
    coat2:['#f8fafc','#e5e7eb','#1f2937','#fde68a','#bfdbfe'][(h>>>9)%5],topT,print:stu&&(h>>>11)%3===0?'gmp':'none',
    helmet:n.helmet,goggles:n.goggles??false,hc:n.hc,hs:n.hs,glasses:n.gl,tie:n.tie,toque:n.extra===TOQUE,charl:n.extra===CHARL,bottle:n.bottle||(CARDS[n.id]&&CARDS[n.id].stu&&CARDS[n.id].stu.nom.startsWith('HENRY')?'vodka':null),
    pantsT:n.pantsT||(stu?['jean','jogging','jean','cargo'][(h>>>13)%4]:'jean'),pants:n.pants||['#1e3a8a','#334155','#3f3f46','#1f2937','#78716c','#0f172a'][h%6],
    shoesT:n.shoesT||(stu?['baskets','baskets','montantes'][(h>>>15)%3]:'baskets'),shoes:['#111827','#f8fafc','#7c2d12','#334155'][(h>>>4)%4],
    height:.95+((h>>>17)%10)/100,build:n.build||.92+((h>>>21)%16)/100,eye:['#4b3621','#6b4423','#3b5f8a','#2f6b3a','#5b6470'][(h>>>23)%5],brows:1,...stuSheet(n)}}
function stuSheet(n){const o=sheetLook(n.id||'')||(n.sid?sheetLook(n.sid):null);if(!o)return{};if(n.fight){delete o.topT;delete o.pantsT;delete o.pants;delete o.shoesT;delete o.coat;delete o.hat;delete o.cap;delete o.helmet;delete o.phones;delete o.bag;delete o.eyewear;delete o.goggles;delete o.glasses}return o}
const LOOK_DEF0={skin:1,height:1,build:1,eye:'#4b3621',brows:1,beard:0,hs:1,hc:'#2a1c13',topT:'hoodie',top:'#f26b1d',top2:'#f8fafc',print:'gmp',pantsT:'jean',pants:'#1e3a8a',shoesT:'baskets',shoes:'#f8fafc',hat:'none',hatc:'#16181d',eyewear:'goggles',bag:'backpack',bagc:'#16181d',extra:'watch'};
const SKINS=['#f6d3b3','#eabf98','#d29a6c','#a8704a','#7b4b30','#f1c7a1','#ffe0c7','#c68863','#8d5a3b','#5c3a24'];
const LOOK_DEF=ficheToLook(JOUEUR_DEF,LOOK_DEF0);
function ficheToLook(f,b){const L={...b},v=(map,k)=>f[k]!=null&&LK[map][f[k]]!==undefined?LK[map][f[k]]:undefined,set=(key,val)=>{if(val!==undefined)L[key]=val};
  const sk=v('Teint','Teint');if(sk){const i=SKINS.indexOf(sk);if(i>=0)L.skin=i}set('height',{'Petit·e':0,'Moyen·ne':1,'Grand·e':2}[f.Taille]);set('build',{'Mince':0,'Normale':1,'Costaud':2}[f.Corpulence]);
  set('hs',v('Coupe','Coupe de cheveux'));set('hc',v('Cheveux','Couleur des cheveux'));set('eye',v('Yeux','Yeux'));set('beard',v('Pilosité','Pilosité'));set('eyewear',v('Lunettes','Lunettes'));set('hat',v('Couvre-chef','Couvre-chef'));
  set('topT',v('Haut','Haut'));set('top',v('Couleur','Couleur du haut'));set('top2',v('Couleur','Couleur secondaire'));set('under',v('Couleur','Sous-couche'));set('pantsT',v('Bas','Bas'));set('pants',v('Couleur','Couleur du bas'));
  set('shoesT',v('Chaussures','Chaussures'));set('shoes',v('Couleur','Couleur des chaussures'));set('shoes2',v('Couleur','Couleur 2 des chaussures'));set('bag',v('Sac','Sac'));set('bagc',v('Couleur','Couleur du sac'));set('extra',v('Détail','Détail'));if(f.Motif==='Uni')L.print='none';return L}
function lookNow(){if(S.look&&!S.look._v59){S.look={...LOOK_DEF,_v2:1,_v59:1}}const L={...LOOK_DEF,...(S.look||{})};
  if(S.look&&S.look.acc&&!S.look._v2){const a=S.look.acc;L.eyewear=a==='goggles'?'goggles':a==='glasses'?'round':'none';L.hat=a==='helmet'?'helmet':a==='cap'?'cap':a==='phones'?'phones':'none';L.hatc=L.top}
  return L}
function playerOpts(L){L=L||lookNow();const HT=[.92,1,1.07],BD=[.88,1,1.14];
  return{seed:'Joueur GMP',skin:SKINS[L.skin]||SKINS[0],height:HT[L.height]??1,build:BD[L.build]??1,eye:L.eye,brows:L.brows,beard:L.beard,hs:L.hs,hc:L.hc,
    topT:L.topT,coat:L.top,coat2:L.top2,under:L.under,print:L.print,pantsT:L.pantsT,pants:L.pants,shoesT:L.shoesT,shoes:L.shoes,shoes2:L.shoes2,
    hat:L.hat,hatc:L.hatc,helmet:L.hat==='helmet',phones:L.hat==='phones',cap:L.hat==='cap'||L.hat==='capr',eyewear:L.eyewear,goggles:L.eyewear==='goggles',glasses:L.eyewear==='round',
    bag:L.bag,bagC:L.bagc,extra:L.extra}}
let BLOBM=null;
function blobMat(){if(BLOBM)return BLOBM;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(0,0,0,.45)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
  return BLOBM=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false})}
const PRINTC={};
function printTex(kind,col){const k=kind+col;if(PRINTC[k])return PRINTC[k];const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
  const light=new THREE.Color(col).getHSL({}).l>.6;const fg=light?'#16181d':'#ffffff';
  if(kind==='stripe'){g.fillStyle=fg;g.globalAlpha=.85;g.fillRect(0,40,256,16);g.fillRect(0,72,256,16)}
  else{g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
    if(kind==='gmp'){g.font='900 72px Arial';g.fillText('GMP',128,58);g.font='700 22px Arial';g.fillText('IUT NANTES',128,108)}
    else if(kind==='iut'){g.font='900 44px Arial';g.fillText('IUT',128,46);g.font='800 30px Arial';g.fillText('FLEURIAYE',128,94)}
    else if(kind==='num'){g.font='900 92px Arial';g.fillText('44',128,68)}
    else if(kind==='mrc'){g.font='900 66px Arial';g.fillStyle='#dc2626';g.fillText('MRC',128,64)}}
  const t=new THREE.CanvasTexture(c);return PRINTC[k]=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}
const TORSO_F=[[.43,0],[.47,.16],[.45,.38],[.41,.6],[.46,.84],[.5,1.0],[.5,1.14],[.43,1.3],[.27,1.43],[.12,1.47]];
function femTorso(part){return geo('torsoF'+(part||''),()=>{const y0=part==='bra'?.74:0,y1=part==='bra'?1.2:1.47,N=part==='bra'?14:44;const pts=[];if(part==='bra')pts.push(new THREE.Vector2(0,y0));
  for(let i=0;i<=N;i++){const y=y0+(y1-y0)*i/N;let k=0;while(k<TORSO_F.length-2&&y>TORSO_F[k+1][1])k++;const a=TORSO_F[k],b=TORSO_F[k+1],t=Math.min(1,(y-a[1])/(b[1]-a[1]));const s=t*t*(3-2*t);pts.push(new THREE.Vector2(a[0]+(b[0]-a[0])*s+(part==='bra'?.014:0),y))}if(part==='bra')pts.push(new THREE.Vector2(0,y1));
  const G=new THREE.LatheGeometry(part==='bra'?pts.slice(1,-1):pts,64);const P=G.attributes.position,v=new THREE.Vector3();const gs=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const r=Math.hypot(v.x,v.z);if(r<.01)continue;const th=Math.atan2(v.x,v.z),at=Math.abs(th);let d=.11*gs(at,.42,.3)*(v.y<.9?gs(v.y,.9,.1):gs(v.y,.9,.15))-.02*gs(at,0,.07)*gs(v.y,.88,.1);d-=.02*gs(at,1.45,.5)*gs(v.y,.55,.15);
    const k2=(r+d)/r;P.setXYZ(i,v.x*k2,v.y,v.z*k2)}G.computeVertexNormals();return G})}
function muscleTorso(){return geo('torsoM',()=>{const pts=[];for(let i=0;i<=44;i++){const y=i/44*1.47;let k=0;while(k<TORSO.length-2&&y>TORSO[k+1][1])k++;const a=TORSO[k],b=TORSO[k+1],t=Math.min(1,(y-a[1])/(b[1]-a[1]));const s=t*t*(3-2*t);pts.push(new THREE.Vector2(a[0]+(b[0]-a[0])*s,y))}
  const G=new THREE.LatheGeometry(pts,72);const P=G.attributes.position,v=new THREE.Vector3();const gs=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const y=v.y,th=Math.atan2(v.x,v.z),at=Math.abs(th),r=Math.hypot(v.x,v.z);if(r<.01)continue;let d=0;
    d+=.075*gs(at,.48,.3)*(y<.98?gs(y,.98,.085):gs(y,.98,.16));d-=.022*gs(at,0,.06)*gs(y,.95,.15);
    if(at<.5&&y>.28&&y<.86){const row=Math.cos((y-.31)/.165*Math.PI*2);d+=.02+.012*row*gs(at,.2,.14)-.018*gs(at,0,.045)}
    d+=.05*gs(at,1.95,.42)*gs(y,.92,.2);d+=.035*gs(at,1.2,.2)*gs(y,.68,.16);d-=.03*gs(at,1.45,.5)*gs(y,.35,.15);
    d+=.03*gs(at,Math.PI,.5)*gs(y,1.22,.14);d-=.015*gs(at,Math.PI,.08)*gs(y,.7,.4);
    const k=(r+d)/r;P.setXYZ(i,v.x*k,y,v.z*k)}G.computeVertexNormals();return G})}
function latheG(k,pts,ps=0,pl=Math.PI*2){return geo(k,()=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),28,ps,pl))}
const TORSO=[[.42,0],[.46,.18],[.48,.4],[.52,.7],[.58,.98],[.62,1.16],[.56,1.32],[.32,1.44],[.12,1.47]];
const COATP=[[.62,-.95],[.56,-.5],[.5,0],[.5,.4],[.53,.7],[.59,.98],[.62,1.16],[.56,1.32],[.34,1.45],[.16,1.5]];
/* ===== personnages v3 : anatomie lissée, peau physique, visage peint, doigts ===== */
const TEXC={};
function noiseCv(n,f){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');const id=g.createImageData(n,n);f(id.data,n);g.putImageData(id,0,0);return c}
function normFromHeight(n,hf){return noiseCv(n,(d,N)=>{const H=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)H[y*N+x]=hf(x,y);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const l=H[y*N+(x+N-1)%N],r=H[y*N+(x+1)%N],u=H[((y+N-1)%N)*N+x],dn=H[((y+1)%N)*N+x];let nx=(l-r)*2,ny=(u-dn)*2,nz=1;const L=Math.hypot(nx,ny,nz);const i=(y*N+x)*4;d[i]=(nx/L*.5+.5)*255;d[i+1]=(ny/L*.5+.5)*255;d[i+2]=(nz/L*.5+.5)*255;d[i+3]=255}})}
function texOf(k,mk,rep=1){if(TEXC[k])return TEXC[k];const t=new THREE.CanvasTexture(mk());t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return TEXC[k]=t}
const poreN=()=>texOf('pore',()=>{const R=[];for(let i=0;i<4096;i++)R.push(Math.random());return normFromHeight(128,(x,y)=>R[(x*31+y*17)%4096]*.35)},6);
const weaveN=k=>texOf('weave'+k,()=>normFromHeight(128,(x,y)=>k==='jean'?((x+y)%6<3?.6:0)+Math.random()*.25:k==='knit'?Math.abs(Math.sin(x*.8))*.5+((y%4)<2?.2:0):Math.sin(x*1.6)*Math.sin(y*1.6)*.3+Math.random()*.15),k==='jean'?6:5);
const hairMap=()=>texOf('hairS2',()=>{const N=512,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');g.fillStyle='#8a8a8a';g.fillRect(0,0,N,N);
  for(let i=0;i<5200;i++){const x=Math.random()*N,y=Math.random()*N,l=20+Math.random()*70,v=Math.random();g.strokeStyle=v<.45?`rgba(20,20,20,${.25+Math.random()*.35})`:`rgba(255,255,255,${.12+Math.random()*.3})`;g.lineWidth=.6+Math.random()*1.3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(Math.random()-.5)*10,y+l/2,x+(Math.random()-.5)*8,y+l);g.stroke()}
  const gr=g.createLinearGradient(0,0,0,N);gr.addColorStop(0,'rgba(0,0,0,.25)');gr.addColorStop(.35,'rgba(255,255,255,.12)');gr.addColorStop(.5,'rgba(255,255,255,.05)');gr.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=gr;g.fillRect(0,0,N,N);return cv},1);
function buzzTexOf(c){return texOf('buzz2'+c,()=>{const cv=document.createElement('canvas');cv.width=512;cv.height=256;const g=cv.getContext('2d');const col=new THREE.Color(c);const r=col.r*255|0,gg=col.g*255|0,b=col.b*255|0;
  g.fillStyle=`rgba(${r},${gg},${b},.55)`;g.fillRect(0,0,512,256);for(let i=0;i<42000;i++){const x=Math.random()*512,y=Math.random()*256;const dk=.55+Math.random()*.45;g.fillStyle=`rgba(${r*dk|0},${gg*dk|0},${b*dk|0},${.5+Math.random()*.5})`;g.fillRect(x,y,1,1+Math.random()*1.6)}
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.86,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=gr;g.fillRect(0,0,512,256);return cv})}
function buzzMat(c){const k='bz2'+c;if(MATX[k])return MATX[k];const t=buzzTexOf(c);t.encoding=THREE.sRGBEncoding;return MATX[k]=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})}
const hairMapOld=()=>texOf('hairS',()=>noiseCv(256,(d,N)=>{const col=[];for(let x=0;x<N;x++)col.push(.55+Math.random()*.45);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=col[x]*(.85+.15*Math.sin(y*.15+x));const i=(y*N+x)*4;d[i]=d[i+1]=d[i+2]=v*255;d[i+3]=255}}),1);
const MATX={};
function skinMat(c){const k='sk'+c;if(MATX[k])return MATX[k];const col=new THREE.Color(c);
  col.lerp(new THREE.Color(col.r*.3+col.g*.59+col.b*.11,col.r*.3+col.g*.59+col.b*.11,col.r*.3+col.g*.59+col.b*.11),.12);const m=new THREE.MeshPhysicalMaterial({color:col,roughness:.66,metalness:0,clearcoat:.04,clearcoatRoughness:.7,normalMap:poreN(),normalScale:new THREE.Vector2(.12,.12),emissive:'#000000'});
  try{m.sheen=col.clone().lerp(new THREE.Color('#ff8f80'),.55).multiplyScalar(.5)}catch(e){}return MATX[k]=m}
/* ---- tissus façon Source/Garry's Mod : grain, trame, plis ---- */
function fabricTex(kind){return texOf('fab3'+kind,()=>{const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  g.fillStyle='#f4f4f4';g.fillRect(0,0,S,S);
  if(kind==='jean'){for(let y=-S;y<S*2;y+=3){g.strokeStyle=`rgba(40,50,80,${.1+r()*.07})`;g.lineWidth=1.2;g.beginPath();g.moveTo(0,y);g.lineTo(S,y+S*.55);g.stroke()}
    for(let i=0;i<5000;i++){g.fillStyle=`rgba(255,255,255,${.25+r()*.3})`;g.fillRect(r()*S,r()*S,1+r()*2,.8)}
    for(let i=0;i<6;i++){const x=r()*S,y=r()*S;const G=g.createRadialGradient(x,y,0,x,y,40+r()*40);G.addColorStop(0,'rgba(255,255,255,.18)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}
    g.fillStyle='rgba(120,70,20,.35)';for(let y=0;y<S;y+=5)g.fillRect(S*.5-1,y,2,2.5)}
  else if(kind==='nylon'){for(let y=0;y<S;y+=32){const G=g.createLinearGradient(0,y,0,y+32);G.addColorStop(0,'rgba(0,0,0,.28)');G.addColorStop(.18,'rgba(255,255,255,.22)');G.addColorStop(.55,'rgba(255,255,255,.05)');G.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=G;g.fillRect(0,y,S,32);
      g.fillStyle='rgba(0,0,0,.35)';for(let x=0;x<S;x+=4)g.fillRect(x,y,2,1)}
    for(let i=0;i<1800;i++){g.fillStyle=`rgba(255,255,255,${r()*.08})`;g.fillRect(r()*S,r()*S,2,1)}}
  else if(kind==='knit'){for(let y=0;y<S;y+=4)for(let x=0;x<S;x+=4){g.fillStyle=`rgba(0,0,0,${.06+r()*.07})`;g.beginPath();g.ellipse(x+2,y+2,1.3,2.1,(x/4)%2?.5:-.5,0,7);g.fill()}}
  else if(kind==='leather'){for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${r()*.09})`;g.fillRect(r()*S,r()*S,1.5,1.5)}for(let i=0;i<40;i++){g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=1;g.beginPath();const x=r()*S,y=r()*S;g.moveTo(x,y);g.lineTo(x+r()*30-15,y+r()*10);g.stroke()}}
  else{for(let y=0;y<S;y+=2){g.fillStyle=`rgba(0,0,0,${.025+r()*.03})`;g.fillRect(0,y,S,1)}for(let x=0;x<S;x+=2){g.fillStyle=`rgba(0,0,0,${.02+r()*.025})`;g.fillRect(x,0,1,S)}}
  if(kind!=='nylon')for(let i=0;i<14;i++){g.strokeStyle=`rgba(0,0,0,${.05+r()*.06})`;g.lineWidth=4+r()*7;g.lineCap='round';g.beginPath();const x=r()*S,y=r()*S;g.moveTo(x,y);g.quadraticCurveTo(x+r()*60-30,y+30,x+r()*40-20,y+70+r()*40);g.stroke()}
  return cv})}
function realCol(c){try{const C=new THREE.Color(c);const l=C.r*.3+C.g*.59+C.b*.11;C.lerp(new THREE.Color(l,l,l),.42);C.multiplyScalar(.9);return '#'+C.getHexString()}catch(e){return c}}
function clothMat(c,kind='cotton'){const k='cl'+c+kind;if(MATX[k])return MATX[k];c=realCol(c);const t=fabricTex(kind).clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;const rp=kind==='jean'?3:kind==='nylon'?2:kind==='leather'?2:4;t.repeat.set(rp,rp);
  return MATX[k]=new THREE.MeshStandardMaterial({color:c,map:t,roughness:kind==='leather'?.42:kind==='nylon'?.55:.95,metalness:0})}
function fadeTexOf(c){return texOf('fadeT3'+c,()=>{const cv=document.createElement('canvas');cv.width=256;cv.height=256;const g=cv.getContext('2d');const col=new THREE.Color(c);const r=col.r*255|0,gg=col.g*255|0,b=col.b*255|0;
  const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,`rgba(${r},${gg},${b},.97)`);gr.addColorStop(.3,`rgba(${r},${gg},${b},.88)`);gr.addColorStop(.62,`rgba(${r},${gg},${b},.45)`);gr.addColorStop(.86,`rgba(${r},${gg},${b},.12)`);gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);g.fillStyle=gr;g.fillRect(0,0,256,256);
  for(let i=0;i<14000;i++){const y=Math.random()*256,x=Math.random()*256;const d=1-y/256;if(Math.random()>d*.9+.08)continue;g.fillStyle=`rgba(${r*.7|0},${gg*.7|0},${b*.7|0},${(.25+Math.random()*.5)*d})`;g.fillRect(x,y,1,1.5+Math.random()*2)}
  for(let i=0;i<2500;i++){const y=Math.random()*256,x=Math.random()*256;g.fillStyle=`rgba(255,255,255,${(.05+Math.random()*.08)*(1-y/256)})`;g.fillRect(x,y,1,1.4)}return cv})}
function fadeMat(c){const k='fd3'+c;if(MATX[k])return MATX[k];const t=fadeTexOf(c);t.encoding=THREE.sRGBEncoding;return MATX[k]=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})}
function hairMatV(c){const k='hrv'+c;if(MATX[k])return MATX[k];const m=hairMat(c).clone();m.vertexColors=true;return MATX[k]=m}
function hairMat(c){const k='hr'+c;if(MATX[k])return MATX[k];const m=new THREE.MeshPhysicalMaterial({color:new THREE.Color(c).multiplyScalar(1.35),map:hairMap(),roughness:.5,metalness:.04,clearcoat:.35,clearcoatRoughness:.35,side:THREE.DoubleSide});return MATX[k]=m}
function faceTex(skin,hair,beard,lip){const k='face6'+skin+hair+beard;if(TEXC[k])return TEXC[k];const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');let sd=29;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const S=new THREE.Color(skin);const rgb=(dl,a)=>{const C=S.clone();C.offsetHSL(0,0,dl);return `rgba(${C.r*255|0},${C.g*255|0},${C.b*255|0},${a})`};
  g.fillStyle=skin;g.fillRect(0,0,512,256);const vg=g.createLinearGradient(0,0,0,256);vg.addColorStop(0,'rgba(255,245,235,.10)');vg.addColorStop(.5,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(60,30,20,.16)');g.fillStyle=vg;g.fillRect(0,0,512,256);
  const rg=(x,y,rx,ry,col)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const G=g.createRadialGradient(0,0,0,0,0,rx);G.addColorStop(0,col);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()};
  for(let i=0;i<14000;i++){const v=r();g.fillStyle=v<.5?rgb(-.04,.03+r()*.03):rgb(.04,.025+r()*.03);g.fillRect(r()*512,r()*256,1,1)}
  for(let i=0;i<30;i++)rg(r()*512,r()*256,10+r()*16,10+r()*16,`rgba(170,80,70,${.008+r()*.014})`);
  rg(128,92,70,26,'rgba(255,240,225,.12)');
  [98,158].forEach((x,i)=>{const s=i?1:-1;rg(x,120,34,22,'rgba(70,35,30,.30)');rg(x,136,24,9,'rgba(90,50,80,.18)');rg(x+s*22,152,26,18,'rgba(255,235,220,.10)');rg(x+s*16,160,30,24,'rgba(210,90,80,.12)');rg(x+s*44,118,22,40,'rgba(60,30,25,.14)')});
  [98,158].forEach(x=>rg(x,104,30,8,'rgba(60,30,25,.12)'));rg(128,128,9,34,'rgba(255,240,230,.14)');rg(128,160,18,10,'rgba(200,90,80,.16)');rg(116,158,7,6,'rgba(50,25,20,.28)');rg(140,158,7,6,'rgba(50,25,20,.28)');
  g.save();g.filter='blur(2px)';g.strokeStyle='rgba(70,35,30,.11)';g.lineWidth=3;[[1,112],[-1,144]].forEach(([s,x])=>{g.beginPath();g.moveTo(x,150);g.quadraticCurveTo(x-s*8,172,x-s*4,188);g.stroke()});g.restore();
  rg(128,176,30,12,'rgba(80,40,40,.14)');rg(128,198,18,8,'rgba(70,35,30,.16)');rg(128,214,26,14,'rgba(255,240,230,.10)');
  rg(60,190,40,70,'rgba(50,25,20,.22)');rg(196,190,40,70,'rgba(50,25,20,.22)');rg(128,250,90,26,'rgba(40,20,15,.26)');
  if(beard>=1){g.fillStyle=hair;for(let i=0;i<4200;i++){const a=r()*Math.PI,rr=40+r()*50;const x=128+Math.cos(a)*rr*1.05,y=150+Math.sin(a)*rr*.9;if(y<162&&Math.abs(x-128)<34)continue;g.globalAlpha=beard===1?.25:.55;g.fillRect(x,y,1.4,1.4)}g.globalAlpha=1}
  else if(beard===0){g.fillStyle=hair;g.globalAlpha=.07;for(let i=0;i<2600;i++){const a=r()*Math.PI,rr=44+r()*44;const x=128+Math.cos(a)*rr,y=158+Math.sin(a)*rr*.85;if(y<170&&Math.abs(x-128)<30)continue;g.fillRect(x,y,1.2,1.2)}g.globalAlpha=1}
  g.fillStyle=hair;g.globalAlpha=.85;g.fillRect(0,0,512,14);g.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);return TEXC[k]=t}
const HZC={};let _hzM=null;
function headZ(x,y){const k=x.toFixed(3)+','+y.toFixed(3);if(HZC[k]!==undefined)return HZC[k];if(!_hzM){_hzM=new THREE.Mesh(headGeo(),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));_hzM.scale.set(.98,1,1.04);_hzM.position.set(0,.32,0);_hzM.updateMatrixWorld(true)}
  const rc=new THREE.Raycaster(new THREE.Vector3(x,y,2),new THREE.Vector3(0,0,-1));const hh=rc.intersectObject(_hzM);return HZC[k]=hh.length?hh[0].point.z:.3}
function taperTube(key,pts,r0,r1,flat=1,mid=0){return geo(key,()=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const TS=18,RS=7;const G=new THREE.TubeGeometry(cv,TS,1,RS,false);const P=G.attributes.position;const v=new THREE.Vector3();
  for(let i=0;i<=TS;i++){const t=i/TS,c=cv.getPointAt(t);let r=r0+(r1-r0)*t;if(mid)r*=1+mid*Math.sin(t*Math.PI);r*=Math.min(1,.12+Math.min(t,1-t)*6);for(let j=0;j<=RS;j++){const idx=i*(RS+1)+j;v.fromBufferAttribute(P,idx).sub(c);v.multiplyScalar(r);v.z*=flat;v.add(c);P.setXYZ(idx,v.x,v.y,v.z)}}
  P.needsUpdate=true;G.computeVertexNormals();return G})}
function noseGeo(){return geo('nose6',()=>{const G=new THREE.SphereGeometry(1,28,22);const P=G.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const t=(1-y)/2;
  let X=x*(.024+.03*Math.pow(t,1.6));if(t>.72)X*=1+(t-.72)*1.1;const pr=.014+.06*Math.pow(t,1.5)*(t>.86?1-(t-.86)*2.6:1);const Z=z>0?z*pr:z*.014;const Y=y*.078-(z>0&&t>.8?(t-.8)*.03*z:0);P.setXYZ(i,X,Y,Z)}G.computeVertexNormals();return G})}
function headGeo(){return geo('head4',()=>{const G=new THREE.SphereGeometry(.4,48,36);const p=G.attributes.position;const v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();let {x,y,z}=v;y*=1.15;
    if(n.y<0){const f=1-.27*Math.pow(-n.y,1.25);x*=f;z*=n.z>0?1-.04*(-n.y):f}
    if(n.y<-.55&&n.z>.25)z+=.035*(n.z);if(n.z<-.2)z*=1.07;if(n.y>.25&&n.z>.55)z*=.97;
    if(Math.abs(n.x)>.75&&n.y>-.2&&n.y<.35)x*=.96;
    if(n.z>.6&&n.y>-.15&&n.y<.15&&Math.abs(n.x)>.22&&Math.abs(n.x)<.5)z-=.018;
    /* sculpture façon têtes Source : arcade, orbites, pommettes, mâchoire, menton */
    let d=0;const B=(cx,cy,cz,s,a)=>{const dx=Math.abs(n.x)-cx,dy=n.y-cy,dz=n.z-cz;d+=a*Math.exp(-(dx*dx+dy*dy+dz*dz)/(2*s*s))};
    B(.3,.24,.92,.16,.024);B(0,.2,.98,.14,.012);B(.32,.07,.94,.1,-.026);B(.55,-.1,.8,.16,.026);B(.6,-.36,.7,.14,-.018);
    B(.74,-.56,.36,.17,.017);B(0,-.78,.62,.15,.022);B(.93,.24,.28,.2,-.022);B(0,-.42,.9,.13,.012);B(.2,-.62,.75,.12,.01);
    x+=n.x*d;y+=n.y*d;z+=n.z*d;
    p.setXYZ(i,x,y,z)}G.computeVertexNormals();return G})}
const _arc=(cy,r,a0,a1,n=7)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[Math.max(0,r*Math.cos(a)),cy+r*Math.sin(a)]});
const LIMB={thigh:[[0,.06],[.21,.05],[.27,0],[.262,-.22],[.235,-.55],[.198,-.86],[.178,-.98],..._arc(-1.05,.165,0,-Math.PI/2)],
 shin:[..._arc(0,.165,Math.PI/2,0),[.188,-.2],[.19,-.3],[.175,-.48],[.135,-.75],[.108,-.93],..._arc(-1.02,.1,0,-Math.PI/2)],
 uarm:[[0,.06],[.15,.05],[.168,-.06],[.16,-.28],[.142,-.52],[.124,-.7],..._arc(-.78,.11,0,-Math.PI/2)],
 farm:[..._arc(0,.118,Math.PI/2,0),[.135,-.12],[.128,-.28],[.104,-.5],[.088,-.66],..._arc(-.71,.084,0,-Math.PI/2)],
 neck:[[0,-.06],[.2,-.06],[.155,.05],[.13,.14],[.132,.28],[.11,.34],[0,.36]]};
const pantsP=(P,add)=>P.map(([r,y])=>[r?r+add:0,y]);
/* membres sculptés : biceps / triceps / avant-bras galbés, section légèrement ovale */
function sculptG(k,P,bumps,sx=.93){return geo('sc'+k,()=>{const G=new THREE.LatheGeometry(P.map(([r,y])=>new THREE.Vector2(r,y)),28);const A=G.attributes.position,v=new THREE.Vector3();const gs=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i);const r=Math.hypot(v.x,v.z);if(r<.01)continue;const th=Math.atan2(v.x,v.z);let d=0;bumps.forEach(([amp,thc,ths,yc,ys])=>{const dth=Math.atan2(Math.sin(th-thc),Math.cos(th-thc));d+=amp*gs(dth,0,ths)*gs(v.y,yc,ys)});const k2=(r+d)/r;A.setXYZ(i,v.x*k2*sx,v.y,v.z*k2)}
  G.computeVertexNormals();return G})}
const ARMB=[[.04,0,.62,-.38,.12],[.034,Math.PI,.75,-.3,.14],[.012,Math.PI/2,.5,-.1,.12],[.012,-Math.PI/2,.5,-.1,.12]],FARMB=[[.03,-Math.PI/2,.7,-.14,.11],[.02,.4,.6,-.12,.1],[-.012,Math.PI,.5,-.55,.12]];
/* membres d'une seule pièce, déformés par 2 os (peau continue au genou / au coude) */
function skinLimbG(key,A,lenA,B,bumps,add,joint){return geo('skl'+key,()=>{const ca=A.filter(([r,y])=>y>-(lenA-.07)),cb=B.filter(([r,y])=>y<-.07).map(([r,y])=>[r,y-lenA]);
  const P=[...ca,...joint.map(([r,y])=>[r,y-lenA]),...cb].map(([r,y])=>new THREE.Vector2(r?r+add:0,y));const G=new THREE.LatheGeometry(P,20);const A2=G.attributes.position,v=new THREE.Vector3();const gs=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  const si=[],sw=[];for(let i=0;i<A2.count;i++){v.fromBufferAttribute(A2,i);const r=Math.hypot(v.x,v.z);if(r>.01){const th=Math.atan2(v.x,v.z);let d=0;bumps.forEach(([amp,thc,ths,yc,ys])=>{const dth=Math.atan2(Math.sin(th-thc),Math.cos(th-thc));d+=amp*gs(dth,0,ths)*gs(v.y,yc,ys)});const k2=(r+d)/r;A2.setXYZ(i,v.x*k2*.95,v.y,v.z*k2)}
    const y1=-lenA+.13,y2=-lenA-.15;let w=(v.y-y2)/(y1-y2);w=Math.max(0,Math.min(1,w));w=w*w*(3-2*w);si.push(0,1,0,0);sw.push(w,1-w,0,0)}
  G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));G.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));G.computeVertexNormals();G.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,-.6,0),2.7);return G})}
function skMat(mt){const k='skn'+mt.uuid;if(MATX[k])return MATX[k];const q=mt.clone();q.skinning=true;return MATX[k]=q}
const LEGB=[[.034,0,.42,-2.08+1.05,.06],[.02,.6,.4,-1.0,.08],[.02,-.6,.4,-1.0,.08],[.03,Math.PI,.9,-1.42,.16],[.025,0,.9,-.5,.2]];
const ARMB2=[...ARMB,[.018,Math.PI,.35,-.8,.05],...FARMB.map(([a,t,s,y,ys])=>[a,t,s,y-.78,ys])];
function limbG(k,P){return geo('limb'+k,()=>new THREE.LatheGeometry(P.map(([r,y])=>new THREE.Vector2(r,y)),24))}
function mergeG(parts){let n=0;const allUV=parts.every(([g])=>g.attributes.uv);const hasC=parts.some(p=>p[2]!=null||p[0].attributes.color);const gs=parts.map(([g0,mx])=>{const g=(g0.index?g0.toNonIndexed():g0.clone());g.applyMatrix4(mx);n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=allUV?new Float32Array(n*2):null,CC=hasC?new Float32Array(n*3):null;let o=0;gs.forEach((g,gi)=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(U)U.set(g.attributes.uv.array,o*2);if(CC){if(g.attributes.color)CC.set(g.attributes.color.array,o*3);else{const sh=parts[gi][2]??1;for(let q=0;q<c;q++){CC[(o+q)*3]=sh;CC[(o+q)*3+1]=sh;CC[(o+q)*3+2]=sh}}}o+=c;g.dispose()});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(CC)G.setAttribute('color',new THREE.BufferAttribute(CC,3));G.computeBoundingSphere();return G}
/* fusionne les meshes frères qui partagent le même matériau : beaucoup moins d'appels de dessin */
function disposeOwn(o){o.traverse(x=>{if(x.isMesh&&x.userData.own&&x.geometry)x.geometry.dispose()})}
function desatMap(R,k){const h={h:0,s:0,l:0};R.traverse(o=>{if(!o.isMesh)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(mt=>{if(!mt||!mt.color||mt.userData.ds)return;mt.userData.ds=1;mt.color.getHSL(h);mt.color.setHSL(h.h,h.s*k,h.l*.97)})})}
function mapCompact(R){const keep=new Set([...(T3.occ||[]),...(T3.fol||[]),...(T3.lampHeads||[]),T3.floor,T3.ground,T3.dome,...(T3.clouds||[])]);const by=new Map();
  R.children.forEach(ch=>{if(!ch.isMesh||ch.isInstancedMesh||ch.isSkinnedMesh||ch.children.length||keep.has(ch)||ch.userData.keep||ch.userData.occ)return;const mt=ch.material;if(Array.isArray(mt)||mt.transparent||!ch.geometry.attributes.normal)return;const k=mt.uuid+(ch.castShadow?'s':'');if(!by.has(k))by.set(k,[]);by.get(k).push(ch)});
  let n0=0,n1=0;by.forEach(list=>{if(list.length<2)return;n0+=list.length;n1++;list.forEach(c=>c.updateMatrix());const G=mergeG(list.map(c=>[c.geometry,c.matrix]));const me=new THREE.Mesh(G,list[0].material);me.userData.own=1;me.castShadow=list[0].castShadow;me.receiveShadow=list.some(c=>c.receiveShadow);list.forEach(c=>R.remove(c));R.add(me)});T3.compactInfo=[n0,n1]}
function compactChar(root){const nodes=[];root.traverse(n=>{if(!n.isMesh)nodes.push(n)});nodes.forEach(n=>{const by=new Map();n.children.forEach(ch=>{if(!ch.isMesh||ch.isSkinnedMesh||ch.children.length||ch.userData.keep||!ch.geometry.attributes.normal)return;const k=ch.material.uuid;if(!by.has(k))by.set(k,[]);by.get(k).push(ch)});
  by.forEach(list=>{if(list.length<2)return;list.forEach(c=>c.updateMatrix());const G=mergeG(list.map(c=>[c.geometry,c.matrix]));const me=new THREE.Mesh(G,list[0].material);me.userData.own=1;me.castShadow=list.some(c=>c.castShadow);list.forEach(c=>n.remove(c));n.add(me)})})}
function hairGv(k,HY){return hairG(k,HY)}
function hairG(kind,HY){return geo('hairG_'+kind+HY,()=>{const parts=[],C=new THREE.Vector3(0,HY+.03,-.02);let seed=7;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const sp=(th,ph,r)=>{const n=new THREE.Vector3(Math.sin(ph)*Math.sin(th),Math.cos(ph),Math.sin(ph)*Math.cos(th));return[C.clone().add(new THREE.Vector3(n.x*r,n.y*r*1.17,n.z*r*1.1)),n]};
  const tuft=(p,n,flow,sx,sy,sz)=>{const f=flow.clone().sub(n.clone().multiplyScalar(flow.dot(n))).normalize();const m4=new THREE.Matrix4().lookAt(p.clone().add(f),p,n);const q=new THREE.Quaternion().setFromRotationMatrix(m4);
    const mx=new THREE.Matrix4().compose(p,q,new THREE.Vector3(sx,sy,sz));parts.push([new THREE.SphereGeometry(.1,9,6),mx,.74+rn()*.42])};
  const ball=(p,r)=>parts.push([new THREE.SphereGeometry(r,8,6),new THREE.Matrix4().makeTranslation(p.x,p.y,p.z),.72+rn()*.45]);
  if(kind==='crop'||kind==='sweep'){const rings=[[.12,4],[.36,9],[.6,13],[.84,16],[1.04,18]];
    rings.forEach(([ph,nn],ri)=>{for(let i=0;i<nn;i++){const th=i/nn*Math.PI*2+ri*.37+rn()*.2;const front=Math.cos(th);if(ph>.9&&front>.45)continue;if(ph>1.0&&front>.1&&Math.abs(Math.sin(th))<.95)continue;
      const [p,n]=sp(th,ph,.425+rn()*.02);let fl;if(kind==='sweep')fl=front>-.3?new THREE.Vector3(.9,-.25,.6):new THREE.Vector3(Math.sin(th)*.3,-1,-.2);else fl=front>-.35?new THREE.Vector3(Math.sin(th)*.25,-.2,1):new THREE.Vector3(Math.sin(th)*.25,-1,-.15);
      const L=kind==='sweep'&&front>0?2.8:2.1;tuft(p,n,fl,1.35+rn()*.3,.34,L+rn()*.4)}});
    if(kind==='sweep')for(let i=0;i<6;i++){const th=-.55+i*.22,ph=.78+i*.03;const [p,n]=sp(th,ph,.445);tuft(p,n,new THREE.Vector3(1,-.45,.35),1.3,.32,2.6)}}
  if(kind==='cropS'){const rings=[[.06,5],[.2,10],[.34,14],[.48,18],[.6,20]];rings.forEach(([ph,nn],ri)=>{for(let i=0;i<nn;i++){const th=i/nn*Math.PI*2+ri*.4+rn()*.2;const front=Math.cos(th);const [p,n]=sp(th,ph,.452+rn()*.012);tuft(p,n,front>-.3?new THREE.Vector3(Math.sin(th)*.3,-.1,1):new THREE.Vector3(Math.sin(th)*.3,-.5,-1),.95+rn()*.3,.3,1.15+rn()*.4)}})}
  if(kind==='casq'){const rings=[[.06,5],[.18,10],[.3,14],[.42,18],[.54,21],[.66,24]];
    rings.forEach(([ph,nn],ri)=>{for(let i=0;i<nn;i++){const th=i/nn*Math.PI*2+ri*.45+rn()*.25;const front=Math.cos(th);if(ph>.6&&front<-.2)continue;const [p,n]=sp(th,ph,.455+rn()*.03);
      const fl=front>-.4?new THREE.Vector3(Math.sin(th)*.25+(rn()-.5)*.4,-.1,1):new THREE.Vector3(Math.sin(th)*.4,-.4,-1);tuft(p,n,fl,1.25+rn()*.5,.38+rn()*.08,1.7+rn()*.7)}});
    for(let i=0;i<15;i++){const th=-1.05+i*.15+(rn()-.5)*.05,ph=.74+(rn()-.5)*.03;const [p,n]=sp(th,ph,.47);tuft(p,n,new THREE.Vector3(Math.sin(th)*.1,-.85,.55),1.05+rn()*.3,.36,1.45+rn()*.3)}
    for(let i=0;i<10;i++){const th=Math.PI*.55+i*(Math.PI*.9/9),ph=.62;const [p,n]=sp(th,ph,.45);tuft(p,n,new THREE.Vector3(0,-.5,-.6),1.2,.34,1.4)}}
  if(kind==='long'||kind==='sweepL'||kind==='pony'){const rings=[[.12,5],[.36,10],[.6,14],[.84,17],[1.04,19]];
    rings.forEach(([ph,nn],ri)=>{for(let i=0;i<nn;i++){const th=i/nn*Math.PI*2+ri*.31+rn()*.15;const front=Math.cos(th);if(ph>.9&&front>.45)continue;if(ph>1.0&&front>.1&&Math.abs(Math.sin(th))<.95)continue;const [p,n]=sp(th,ph,.43+rn()*.015);
      let fl;if(kind==='pony')fl=new THREE.Vector3(-Math.sin(th)*.2,.1,-1);else if(kind==='sweepL'&&front>-.3)fl=new THREE.Vector3(.9,-.25,-.2);else fl=new THREE.Vector3(Math.sin(th)*.6,-1,Math.cos(th)*.15-.2);tuft(p,n,fl,1.45,.34,2.6+rn()*.5)}});
    if(kind!=='pony')for(let row=0;row<9;row++){const y=HY-.02-row*.12,nn=16;for(let i=0;i<nn;i++){const th=.72+i/(nn-1)*(Math.PI*2-1.44)+rn()*.08;const rr=.44+row*.006+rn()*.02;const p=new THREE.Vector3(Math.sin(th)*rr,y,Math.cos(th)*rr*1.08-.04);const n=new THREE.Vector3(Math.sin(th),0,Math.cos(th));tuft(p,n,new THREE.Vector3(0,-1,0),1.7,.38,2.8+rn()*.6)}}
    if(kind==='sweepL')for(let i=0;i<6;i++){const th=-.6+i*.2,ph=.62+i*.04;const [p,n]=sp(th,ph,.445);tuft(p,n,new THREE.Vector3(1,-.12,-.05),1.3,.32,2.2)}
    if(kind==='pony'){const tie=new THREE.Vector3(0,HY+.08,-.5);for(let j=0;j<11;j++){const t=j/10;const c=tie.clone().add(new THREE.Vector3(0,-t*1.0,-.14*Math.sin(Math.PI*t)-.04*t));for(let q=0;q<4;q++){const a=q/4*Math.PI*2+j;const p=c.clone().add(new THREE.Vector3(Math.cos(a)*.05*(1-t*.5),0,Math.sin(a)*.05*(1-t*.5)));tuft(p,new THREE.Vector3(Math.cos(a),0,Math.sin(a)),new THREE.Vector3(0,-1,-.15),1.1*(1-t*.4),.4,2.2)}}}}
  if(kind==='curls'||kind==='afro'){const N=kind==='afro'?120:80,R=kind==='afro'?.5:.44;for(let i=0;i<N;i++){const y=1-i/(N-1)*1.25;const ph=Math.acos(Math.max(-1,Math.min(1,y)));const th=i*2.39996;const front=Math.cos(th);if(ph>.95&&front>.35)continue;if(ph>1.75)continue;
      const [p]=sp(th,ph,R+rn()*.03);if(kind==='afro'){p.y+=.21;p.z-=.12;p.x*=1.08}ball(p,(kind==='afro'?.085:.075)+rn()*.02)}}
  return mergeG(parts)})}
function lite(c,k){return '#'+new THREE.Color(c).lerp(new THREE.Color('#ffffff'),k).getHexString()}
function detailTex(key,W,H,draw){const t=texOf('dt'+key,()=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');draw(g,W,H);return cv});t.encoding=THREE.sRGBEncoding;t.anisotropy=2;return t}
/* tissus détaillés : coutures, poches, bandes, ourlets dessinés dans la texture (plus de boîtes qui flottent) */
function pantsMat(c,kind,part,side){kind=kind||'jean';const key=`pm${c}${kind}${part}${side}`;if(MATX[key])return MATX[key];
  const drawPart=(g,W,H,part)=>{
    g.fillStyle=c;g.fillRect(0,0,W,H);const out=side<0?.75:.25,inn=side<0?.25:.75;
    if(kind==='jean'||kind==='cargo'){for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.06})`;g.fillRect(Math.random()*W,Math.random()*H,1,2+Math.random()*3)}
      const gr=g.createLinearGradient(0,0,0,H);if(part==='thigh'){gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.75,'rgba(255,255,255,.05)');gr.addColorStop(1,'rgba(255,255,255,.12)')}else{gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(.3,'rgba(255,255,255,.03)');gr.addColorStop(1,'rgba(0,0,0,.08)')}g.fillStyle=gr;g.fillRect(0,0,W,H)}
    const seam=(u,col,w=1.4,dbl)=>{g.fillStyle=col;g.fillRect(u*W-w/2,0,w,H);if(dbl)g.fillRect(u*W+3-w/2,0,w,H)};
    if(kind==='jean'||kind==='cargo'){seam(out,'rgba(214,150,70,.75)',1.2,1);seam(out+.006,'rgba(0,0,0,.25)',1);seam(inn,'rgba(214,150,70,.55)',1.1)}
    if(kind==='jogging'){g.fillStyle='#f8fafc';g.fillRect(out*W-5,0,3,H);g.fillRect(out*W+2,0,3,H)}
    if(kind==='short'){g.fillStyle='rgba(255,255,255,.75)';g.fillRect(out*W-3,0,6,H)}
    if(part==='thigh'&&(kind==='jean'||kind==='cargo')){g.strokeStyle='rgba(214,150,70,.7)';g.lineWidth=1.2;const fx=(side<0?.88:.12)*W;g.beginPath();g.moveTo(fx-12*side,0);g.quadraticCurveTo(fx+2*side,H*.04,fx+10*side,H*.12);g.stroke();g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(fx-12*side,1);g.quadraticCurveTo(fx+2*side,H*.04+1,fx+10*side,H*.12+1);g.stroke()}
    if(part==='thigh'&&kind==='cargo'){const x=out*W-13,y=H*.36;g.fillStyle=shade(c,.12);g.fillRect(x,y,26,H*.24);g.fillStyle=shade(c,.22);g.fillRect(x-1,y-3,28,H*.06);g.strokeStyle='rgba(0,0,0,.35)';g.strokeRect(x,y,26,H*.24)}
    if(part==='shin'){g.fillStyle=kind==='jogging'?shade(c,.18):'rgba(0,0,0,.18)';g.fillRect(0,H*.9,W,H*.1);if(kind==='jogging')for(let x=0;x<W;x+=3){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,H*.9,1,H*.1)}}
    if(part==='thigh'&&kind==='jean'){g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++)g.fillRect(((side<0?.95:.05)*W)+(i-2)*2,H*.8+i*3,10,1)}};
  const full=part==='full';const tex=detailTex(key,128,full?512:256,(g,W,H)=>{g.translate(0,H);g.scale(1,-1);if(full){g.save();g.beginPath();g.rect(0,0,W,H*.46);g.clip();drawPart(g,W,H*.46,'thigh');g.restore();g.save();g.translate(0,H*.46);g.beginPath();g.rect(0,0,W,H*.54);g.clip();drawPart(g,W,H*.54,'shin');g.restore()}else drawPart(g,W,H,part)});
  
  return MATX[key]=new THREE.MeshStandardMaterial({map:tex,roughness:.92,metalness:0})}
function topMat(c,kind,c2){const key=`tm${c}${kind}${c2||''}`;if(MATX[key])return MATX[key];c=realCol(c);if(c2)c2=realCol(c2);
  const tex=detailTex(key,256,256,(g,W,H)=>{/* bas du canvas = taille, haut = col ; u=0 et u=1 = devant */
    g.fillStyle=c;g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,.06)');gr.addColorStop(.55,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=gr;g.fillRect(0,0,W,H);
    for(let i=0;i<6;i++){g.strokeStyle='rgba(0,0,0,.05)';g.lineWidth=3;g.beginPath();const x=W*(.3+i*.08);g.moveTo(x,H*.6);g.quadraticCurveTo(x+8,H*.8,x-4,H);g.stroke()}
    [.25,.75].forEach(u=>{g.fillStyle='rgba(0,0,0,.18)';g.fillRect(u*W-1,0,2,H)});
    const front=(f)=>{f(0);f(W)};
    if(kind==='hoodie'||kind==='pull'){g.fillStyle=shade(c,.12);g.fillRect(0,H-16,W,16);for(let x=0;x<W;x+=3){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x,H-16,1,16)}}
    else{g.fillStyle='rgba(0,0,0,.14)';g.fillRect(0,H-6,W,1.5)}
    if(kind==='hoodie')front(x0=>{g.fillStyle=shade(c,.08);g.beginPath();g.moveTo(x0-34,H-18);g.lineTo(x0+34,H-18);g.lineTo(x0+26,H*.62);g.lineTo(x0-26,H*.62);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1.5;g.stroke();
      g.strokeStyle='rgba(0,0,0,.35)';g.beginPath();g.moveTo(x0-34,H-40);g.lineTo(x0-26,H*.62);g.moveTo(x0+34,H-40);g.lineTo(x0+26,H*.62);g.stroke()});
    if(kind==='chemise'||kind==='polo'){front(x0=>{g.fillStyle=shade(c,.06);g.fillRect(x0-6,kind==='polo'?0:0,12,kind==='polo'?H*.3:H);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x0-6,0,1,kind==='polo'?H*.3:H);g.fillRect(x0+5,0,1,kind==='polo'?H*.3:H);
      for(let y=10;y<(kind==='polo'?H*.3:H-10);y+=kind==='polo'?24:32){g.fillStyle='#e5e7eb';g.beginPath();g.arc(x0,y,2.6,0,7);g.fill();g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x0-1,y-.5,2,1)}});
      if(kind==='chemise'){const px=W*.1;g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1.2;g.strokeRect(px-12,H*.18,24,26);g.fillStyle=shade(c,.05);g.fillRect(px-12,H*.18,24,6)}}
    if(kind==='veste'){front(x0=>{g.fillStyle=c2||'#f8fafc';g.fillRect(x0-22,0,44,H)})}
    if(kind==='tshirt'){g.fillStyle='rgba(0,0,0,.1)';g.fillRect(0,4,W,2)}});
  return MATX[key]=new THREE.MeshStandardMaterial({map:tex,roughness:.93,metalness:0})}
/* =====================================================================
   MOTEUR DE PERSONNAGES v59 — reconstruit de zéro
   Un seul moteur pour tout le monde : mêmes proportions (~7,5 têtes), mêmes matières mates,
   même éclairage. Chaque étudiant ne change que ses réglages (voir STUDENTS_DB en haut du fichier).
   ===================================================================== */
const TX59={},MT59={};
/* textures procédurales en niveaux de gris (la couleur du vêtement les teinte) */
function tex59(kind){if(TX59[kind])return TX59[kind];const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');let sd=kind.length*977+13;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const base=v=>{g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,0,S,S)};const dot=(a,b,n,w=1,h=1)=>{for(let i=0;i<n;i++){const v=a+r()*(b-a)|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(r()*S,r()*S,w,h)}};
  if(kind==='cotton'){base(236);for(let y=0;y<S;y+=2){g.fillStyle=`rgba(0,0,0,${.03+r()*.03})`;g.fillRect(0,y,S,1)}for(let x=0;x<S;x+=2){g.fillStyle=`rgba(255,255,255,${.03+r()*.03})`;g.fillRect(x,0,1,S)}dot(200,255,2500)}
  else if(kind==='denim'){base(225);for(let i=-S;i<S*2;i+=3){g.strokeStyle=`rgba(255,255,255,${.12+r()*.1})`;g.lineWidth=1;g.beginPath();g.moveTo(i,0);g.lineTo(i+S*.5,S);g.stroke();g.strokeStyle=`rgba(0,0,0,${.1+r()*.08})`;g.beginPath();g.moveTo(i+1.5,0);g.lineTo(i+1.5+S*.5,S);g.stroke()}
    for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${r()*.12})`;g.fillRect(r()*S,r()*S,1+r()*2,20+r()*60)}}
  else if(kind==='knit'){base(230);for(let x=0;x<S;x+=6){const G=g.createLinearGradient(x,0,x+6,0);G.addColorStop(0,'rgba(0,0,0,.16)');G.addColorStop(.5,'rgba(255,255,255,.08)');G.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=G;g.fillRect(x,0,6,S)}for(let y=0;y<S;y+=4){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,S,1)}dot(180,255,1500)}
  else if(kind==='canvas'){base(226);for(let y=0;y<S;y+=4)for(let x=0;x<S;x+=4){const v=(x/4+y/4)%2?.09:.0;g.fillStyle=`rgba(0,0,0,${v+r()*.05})`;g.fillRect(x,y,4,4)}dot(150,250,3000)}
  else if(kind==='nylon'){base(238);for(let y=0;y<S;y+=16){const G=g.createLinearGradient(0,y,0,y+16);G.addColorStop(0,'rgba(0,0,0,.12)');G.addColorStop(.5,'rgba(255,255,255,.1)');G.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=G;g.fillRect(0,y,S,16)}dot(200,255,800)}
  else if(kind==='leather'){base(222);for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${r()*.12})`;g.beginPath();g.arc(r()*S,r()*S,.6+r()*1.6,0,7);g.fill()}dot(240,255,600)}
  else if(kind==='sole'){base(240);for(let i=0;i<4000;i++){g.fillStyle=`rgba(0,0,0,${r()*.06})`;g.fillRect(r()*S,r()*S,1,1)}for(let y=0;y<S;y+=12){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,S,2)}}
  else if(kind==='skin'){base(244);for(let i=0;i<220;i++){const x=r()*S,y=r()*S,R=8+r()*30,G=g.createRadialGradient(x,y,0,x,y,R);G.addColorStop(0,`rgba(${r()<.5?150:255},${r()<.5?90:230},${r()<.5?90:220},.06)`);G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${r()*.05})`;g.fillRect(r()*S,r()*S,1,1)}}
  else if(kind==='hair'){base(205);for(let i=0;i<900;i++){const x=r()*S,v=150+r()*105|0;g.strokeStyle=`rgba(${v},${v},${v},.55)`;g.lineWidth=.6+r()*1.4;g.beginPath();g.moveTo(x,-10);g.bezierCurveTo(x+(r()-.5)*14,S*.3,x+(r()-.5)*14,S*.7,x+(r()-.5)*10,S+10);g.stroke()}}
  else if(kind==='buzz'){base(220);for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${.15+r()*.3})`;g.fillRect(r()*S,r()*S,1,1.6)}}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return TX59[kind]=t}
function col59(c,k=.86){const C=new THREE.Color(c);const hsl={};C.getHSL(hsl);C.setHSL(hsl.h,hsl.s*k,Math.min(.92,hsl.l));return C}
/* tissu mat : roughness 0.75 – 0.95, metalness 0 */
function fab59(c,kind='cotton',rep=3){const k=c+kind+rep;if(MT59[k])return MT59[k];const t=tex59(kind).clone();t.needsUpdate=true;t.repeat.set(rep,rep);
  const R={cotton:.9,denim:.92,knit:.95,canvas:.9,nylon:.76,leather:.72,sole:.86}[kind]||.9;return MT59[k]=new THREE.MeshStandardMaterial({color:col59(c),map:t,roughness:R,metalness:kind==='nylon'?.04:0})}
function skin59(c){const k='sk62'+c;if(MT59[k])return MT59[k];const C=new THREE.Color(c).offsetHSL(0,.13,.015);const L=C.clone();if(L.convertSRGBToLinear)L.convertSRGBToLinear();return MT59[k]=new THREE.MeshStandardMaterial({color:L,roughness:.65,metalness:0,emissive:L.clone().multiplyScalar(.07)})}
function hair59(c,kind='hair'){const k='hr'+c+kind;if(MT59[k])return MT59[k];const t=tex59(kind).clone();t.needsUpdate=true;t.repeat.set(kind==='buzz'?3:5,1);return MT59[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).multiplyScalar(kind==='buzz'?1:1.25),map:t,roughness:kind==='buzz'?.9:.68,metalness:0,side:THREE.DoubleSide})}
function lath59(k,pts,seg=30,ps=0,pl=Math.PI*2){return geo('l59'+k,()=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg,ps,pl))}
/* calotte de cheveux qui épouse le crâne : sous la ligne d'implantation les sommets rentrent dans la tête (invisibles) */
function capG59(key,front,side,back,r=.43,bump=0){return geo('hc59'+key,()=>{const G=new THREE.SphereGeometry(r,44,26,0,Math.PI*2,0,Math.PI*.86);const P=G.attributes.position,v=new THREE.Vector3();let sd=key.length*31+7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const a=Math.atan2(v.x,v.z),ca=Math.cos(a);const lim=ca>0?side+(front-side)*Math.pow(ca,1.6):side+(back-side)*Math.pow(-ca,1.2);const yn=v.y/r;
    if(yn<lim-.02){v.multiplyScalar(.9);v.y=Math.max(v.y,(lim-.02)*r*.9)}else if(bump){const k=1+bump*(.55+.45*Math.sin(a*6+yn*8)*Math.cos(a*3-yn*5))*Math.min(1,(yn-lim)*3);v.multiplyScalar(k)}P.setXYZ(i,v.x,v.y,v.z)}G.computeVertexNormals();return G})}
/* basket : semelle extrudée au bout arrondi, empeigne, languette, lacets, contrefort */
function shoeSoleG59(){return geo('sole59',()=>{const s=new THREE.Shape();const L=.33,B=-.2,W=.13;s.moveTo(-W*.85,B);s.quadraticCurveTo(-W*1.05,B-.04,-W*.95,B+.12);s.lineTo(-W*1.05,L-.14);s.quadraticCurveTo(-W*1.05,L+.02,0,L+.04);s.quadraticCurveTo(W*1.05,L+.02,W*1.05,L-.14);s.lineTo(W*.95,B+.12);s.quadraticCurveTo(W*1.05,B-.04,W*.85,B);s.quadraticCurveTo(0,B-.07,-W*.85,B);
  const G=new THREE.ExtrudeGeometry(s,{depth:.075,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:2,curveSegments:10});G.rotateX(Math.PI/2);G.translate(0,-.135,0);G.computeVertexNormals();return G})}
function shoe59(ft,st,c,c2,o){const MM=(G,m,x,y,z,sx=1,sy=1,sz=1)=>{const me=new THREE.Mesh(G,m);me.position.set(x,y,z);me.scale.set(sx,sy,sz);me.castShadow=true;ft.add(me);return me};
  if(st==='nus'){const SK=skin59(o.skin||'#e0ac82');MM(geo('foot59',()=>new THREE.SphereGeometry(.2,16,10)),SK,0,-.1,.1,.62,.38,1.45);return}
  const boot=st==='boots',secu=st==='securite',high=st==='montantes';const UP=fab59(secu?'#1f2937':c,boot||secu?'leather':'canvas',2),SO=fab59(boot?'#3b2a1e':secu?'#111827':'#f1f1ec','sole',2);
  MM(shoeSoleG59(),SO,0,0,0);
  /* empeigne : demi-ellipsoïde qui se pose sur la semelle */
  MM(geo('upper59',()=>new THREE.SphereGeometry(.2,22,14,0,Math.PI*2,0,Math.PI*.55)),UP,0,-.14,.07,.68,.62,1.62);
  MM(geo('toe59',()=>new THREE.SphereGeometry(.13,16,10,0,Math.PI*2,0,Math.PI*.5)),UP,0,-.14,.27,.98,.62,.95);
  MM(geo('heel59',()=>new THREE.CylinderGeometry(.13,.135,.16,18,1,true)),UP,0,-.06,-.06,1,1,1.05);
  MM(geo('collar59',()=>new THREE.TorusGeometry(.115,.03,8,20)),fab59(shade(secu?'#1f2937':c,.25),'leather',1),0,.03,-.05,1,1.08,1).rotation.x=Math.PI/2;
  const tg=MM(geo('tongue59',()=>new THREE.BoxGeometry(.13,.03,.2)),UP,0,.0,.1);tg.rotation.x=-.75;
  if(!boot&&!secu){for(let i=0;i<4;i++)MM(geo('lace59',()=>new THREE.BoxGeometry(.11,.012,.016)),fab59('#f4f4f0','cotton',1),0,-.035-i*.023,.06+i*.055);
    if(c2){[-1,1].forEach(s=>{const a=MM(geo('acc59',()=>new THREE.BoxGeometry(.012,.05,.24)),fab59(c2,'leather',1),s*.137,-.1,.06);a.rotation.x=.18});MM(geo('tab59',()=>new THREE.BoxGeometry(.07,.09,.02)),fab59(c2,'leather',1),0,.0,-.17)}}
  if(high||boot)MM(geo('shaft59',()=>new THREE.CylinderGeometry(.13,.125,.3,18,1,true)),UP,0,.12,-.03);if(boot)MM(geo('shaftb59',()=>new THREE.CylinderGeometry(.128,.13,.22,18,1,true)),UP,0,.36,-.03);
  if(secu)MM(geo('cap59',()=>new THREE.SphereGeometry(.13,14,8,0,Math.PI*2,0,Math.PI*.5)),new THREE.MeshStandardMaterial({color:'#9ca3af',roughness:.45,metalness:.05}),0,-.135,.27,1.0,.66,.97)}
/* bretelle courbée qui suit le corps */
function strap59(key,pts,w=.035,c='#1f2937'){const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const G=geo('st59'+key,()=>new THREE.TubeGeometry(cv,40,w,6,false));return new THREE.Mesh(G,fab59(c,'nylon',4))}
function bagG59(){return geo('bag59',()=>{const s=new THREE.Shape();const w=.34,h=.44,r=.14;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r*1.6);s.quadraticCurveTo(w,h,0,h+.02);s.quadraticCurveTo(-w,h,-w,h-r*1.6);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
  const G=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelThickness:.07,bevelSize:.06,bevelSegments:4,curveSegments:12});G.translate(0,0,-.08);G.computeVertexNormals();return G})}

/* =====================================================================
   VISAGES v60 : tête ovale douce + visage peint en haute résolution
   La tête est une sphère déformée doucement ; ses coordonnées de texture (UV) placent
   l'avant du visage au quart gauche de l'image (u = 0,25) et la ligne des yeux au milieu.
   1 radian sur la tête = 163 pixels sur l'image 1024 × 512, horizontalement comme verticalement.
   ===================================================================== */
const FACE60={};
function headGeo60(fem){return geo('head60'+(fem?'f':''),()=>{const G=new THREE.SphereGeometry(.4,56,40);const P=G.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);let x=v.x/.4,y=v.y/.4,z=v.z/.4;
    if(y<0){const t=-y;x*=1-(fem?.2:.15)*t*t*(1+.25*t);z*=1-.05*t*t}            /* mâchoire douce, menton arrondi */
    if(z<0)z*=1.07;                                                                     /* arrière du crâne plus plein */
    if(z>.55)z=.55+(z-.55)*.82;                                                         /* face légèrement aplatie */
    const nx=x/.075,ny=(y+.17)/.13;if(z>0)z+=.075*Math.exp(-(nx*nx+ny*ny)/2)*Math.max(0,1+ (y+.17)*2.2); /* nez fondu dans le visage */
    P.setXYZ(i,x*.4*.94,y*.4*1.14,z*.4*1.04)}
  G.computeVertexNormals();return G})}
function createFaceTexture(p){const key=[p.skin,p.hair,p.eye,p.brows,p.lip,p.facialHair,p.freckles,p.expression,p.fem?1:0,p.seed%97,p.hl||0].join('|');if(FACE60[key])return FACE60[key];
  const W=1024,Hh=512,cv=document.createElement('canvas');cv.width=W;cv.height=1024;const g=cv.getContext('2d');g.scale(1,2);let sd=(p.seed||7)%2147483646+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const X0=256,EY=250,S=new THREE.Color(p.skin);const sh=(dl,ds=0,a=1)=>{const C=S.clone();C.offsetHSL(0,ds,dl);return `rgba(${C.r*255|0},${C.g*255|0},${C.b*255|0},${a})`};
  const rad=(x,y,R,c0,c1='rgba(0,0,0,0)')=>{const G=g.createRadialGradient(x,y,0,x,y,R);G.addColorStop(0,c0);G.addColorStop(1,c1);g.fillStyle=G;g.fillRect(x-R,y-R,R*2,R*2)};
  /* teint chaud et vivant */
  g.fillStyle=sh(.015,.13);g.fillRect(0,0,W,Hh);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${r()<.5?120:255},${r()<.5?60:200},${r()<.5?50:180},${r()*.035})`;const s=2+r()*5;g.fillRect(r()*W,r()*Hh,s,s)}
  rad(X0,EY-40,150,sh(.035,0,.5));                                   /* front plus lumineux */
  [X0-80,X0+80].forEach(x=>rad(x,EY+55,58,'rgba(230,100,90,.22)')); /* joues rosées */
  rad(X0,EY+50,20,'rgba(220,100,90,.13)');                           /* bout du nez */
  [512,0,1024].forEach(x=>rad(x,EY+10,60,'rgba(215,100,90,.16)'));  /* oreilles */
  {const G=g.createLinearGradient(0,EY+150,0,EY+230);G.addColorStop(0,'rgba(80,40,30,0)');G.addColorStop(1,'rgba(80,40,30,.22)');g.fillStyle=G;g.fillRect(0,EY+150,W,120)} /* ombre sous la mâchoire */
  rad(X0,EY+168,44,'rgba(70,35,25,.12)');[-1,1].forEach(s=>rad(X0+s*14,EY+56,12,'rgba(80,38,30,.2)'));
  /* yeux en amande, à mi-hauteur, écartés d'une largeur d'œil */
  const EX=72,EW=30,EH=12.5;const brow=['thin','normal','thick'].indexOf(p.brows);const bw=[1,1.35,1.8][brow<0?1:brow]*(p.fem?.8:1);
  const exp=p.expression||'neutral';const smile=exp==='friendly'?1:exp==='serious'?-0.4:0.2;
  [-1,1].forEach(s=>{const x=X0+s*EX,y=EY;
    rad(x,y-2,34,'rgba(90,45,35,.10)');                                         /* ombre douce de l'orbite */
    g.save();g.beginPath();g.moveTo(x-EW,y+1);g.quadraticCurveTo(x-s*2,y-EH*1.55,x+EW,y-1);g.quadraticCurveTo(x+s*2,y+EH*1.25,x-EW,y+1);g.closePath();
    g.fillStyle='#e6dcd2';g.fill();g.clip();
    const IR=12.2;const ig=g.createRadialGradient(x,y,1,x,y,IR);const E=new THREE.Color(p.eye||'#4b3621');const e2=E.clone().offsetHSL(0,0,.12),e3=E.clone().offsetHSL(0,0,-.12);
    ig.addColorStop(0,'#'+e2.getHexString());ig.addColorStop(.7,'#'+E.getHexString());ig.addColorStop(1,'#'+e3.getHexString());g.fillStyle=ig;g.beginPath();g.arc(x,y-.5,IR,0,7);g.fill();
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();for(let k=0;k<14;k++){const a=k/14*6.283;g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(x+Math.cos(a)*3.5,y-.5+Math.sin(a)*3.5);g.lineTo(x+Math.cos(a)*7.5,y-.5+Math.sin(a)*7.5);g.stroke()}
    g.fillStyle='#0b0908';g.beginPath();g.arc(x,y-.5,4.8,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x+3.2,y-4,2.1,0,7);g.fill();
    const lg=g.createLinearGradient(0,y-EH*1.4,0,y);lg.addColorStop(0,'rgba(60,30,25,.35)');lg.addColorStop(1,'rgba(60,30,25,0)');g.fillStyle=lg;g.fillRect(x-EW,y-EH*1.6,EW*2,EH*1.5);g.restore();
    g.strokeStyle='rgba(35,22,18,.85)';g.lineWidth=p.fem?3.6:2.8;g.beginPath();g.moveTo(x-EW-1,y+1);g.quadraticCurveTo(x-s*2,y-EH*1.6,x+EW+1,y-1);g.stroke();   /* paupière supérieure */
    g.strokeStyle=sh(-.08,0,.55);g.lineWidth=1.6;g.beginPath();g.moveTo(x-EW*1.05,y-EH*1.2);g.quadraticCurveTo(x,y-EH*2.4,x+EW*1.05,y-EH*1.0);g.stroke();             /* pli de la paupière */
    g.strokeStyle='rgba(120,70,60,.25)';g.lineWidth=1.2;g.beginPath();g.moveTo(x-EW*.8,y+EH*.9);g.quadraticCurveTo(x,y+EH*1.7,x+EW*.8,y+EH*.7);g.stroke();
    /* sourcils naturels */
    const HC=new THREE.Color(p.hair||'#2a1c13').lerp(new THREE.Color('#000'),.1);const by=y-34;g.fillStyle=`rgba(${HC.r*255|0},${HC.g*255|0},${HC.b*255|0},.88)`;
    const ix=x-s*24,ox=x+s*32,th=3.6*bw;const hcs=a=>`rgba(${HC.r*255|0},${HC.g*255|0},${HC.b*255|0},${a})`;const yAt=t=>by+4-Math.sin(Math.min(1,t*1.2)*Math.PI*.8)*3.6;const wAt=t=>th*(t<.2?.8+t:t>.6?1-(t-.6)*1.7:1);
    g.save();g.filter='blur(1.2px)';g.fillStyle=hcs(.72);g.beginPath();for(let k=0;k<=24;k++){const t=k/24;g.lineTo(ix+(ox-ix)*t,yAt(t)-wAt(t)*.55)}for(let k=24;k>=0;k--){const t=k/24;g.lineTo(ix+(ox-ix)*t,yAt(t)+wAt(t)*.45)}g.closePath();g.fill();g.restore();
    for(let k=0;k<55;k++){const t=r()*.95,px=ix+(ox-ix)*t,py=yAt(t)+(r()-.5)*wAt(t)*.8;g.strokeStyle=hcs(.35+r()*.25);g.lineWidth=.7;g.beginPath();g.moveTo(px,py+1);g.lineTo(px+(ox-ix)*.06,py-.6);g.stroke()}});
  /* nez : ombrage doux, arête et narines discrètes */
  {const ny=EY+52;g.fillStyle='rgba(255,240,225,.10)';g.fillRect(X0-4,EY-8,8,58);[-1,1].forEach(s=>rad(X0+s*11,EY+30,16,'rgba(90,45,35,.10)'));
    rad(X0,ny+7,15,'rgba(90,45,35,.16)');[-1,1].forEach(s=>{g.fillStyle='rgba(60,25,20,.42)';g.beginPath();g.ellipse(X0+s*7,ny+3,3.6,2,s*.3,0,7);g.fill()});
    g.strokeStyle='rgba(90,45,35,.22)';g.lineWidth=1.5;[-1,1].forEach(s=>{g.beginPath();g.moveTo(X0+s*13,ny-4);g.quadraticCurveTo(X0+s*15,ny+4,X0+s*9,ny+6);g.stroke()})}
  /* bouche détendue, largeur naturelle */
  {const my=EY+84,mw=p.fem?38:41,LC=new THREE.Color(p.lip||'#b5655f'),lc=a=>`rgba(${LC.r*255|0},${LC.g*255|0},${LC.b*255|0},${a})`,up=smile*4;
    rad(X0,my-14,10,'rgba(90,45,35,.10)');                          /* creux du philtrum */
    const UL=LC.clone().offsetHSL(0,0,-.09);g.fillStyle=`rgba(${UL.r*255|0},${UL.g*255|0},${UL.b*255|0},.95)`;g.beginPath();g.moveTo(X0-mw,my-up);g.quadraticCurveTo(X0-mw*.5,my-10,X0-5,my-6);g.quadraticCurveTo(X0,my-4,X0+5,my-6);g.quadraticCurveTo(X0+mw*.5,my-8,X0+mw,my-up);g.quadraticCurveTo(X0,my+1,X0-mw,my-up);g.fill();
    const lg=g.createLinearGradient(0,my,0,my+12);lg.addColorStop(0,lc(.95));lg.addColorStop(1,lc(.7));g.fillStyle=lg;g.beginPath();g.moveTo(X0-mw+2,my-up+.5);g.quadraticCurveTo(X0,my+(p.fem?17:14),X0+mw-2,my-up+.5);g.quadraticCurveTo(X0,my+1.5,X0-mw+2,my-up+.5);g.fill();
    g.strokeStyle='rgba(70,25,25,.6)';g.lineWidth=1.6;g.beginPath();g.moveTo(X0-mw,my-up);g.quadraticCurveTo(X0,my+1+smile*2,X0+mw,my-up);g.stroke();
    g.fillStyle='rgba(255,235,225,.18)';g.beginPath();g.ellipse(X0,my+6,9,2.4,0,0,7);g.fill();rad(X0,my+21,20,'rgba(80,38,30,.16)');[-1,1].forEach(s=>rad(X0+s*mw,my-up,7,'rgba(80,35,30,.25)'))}
  /* ligne de front organique : transition douce peinte + duvet */
  if(p.hl){const HCx=new THREE.Color(p.hair||'#2a1c13');const hz=a=>`rgba(${HCx.r*255|0},${HCx.g*255|0},${HCx.b*255|0},${a})`;for(let x=X0-150;x<=X0+150;x+=2){const d=(x-X0)/150,yy=p.hl+22*d*d;const G=g.createLinearGradient(0,yy-26,0,yy+14);G.addColorStop(0,hz(.55));G.addColorStop(.65,hz(.18));G.addColorStop(1,hz(0));g.fillStyle=G;g.fillRect(x,yy-26,2,40)}
    for(let k=0;k<260;k++){const d=(r()-.5)*2,x=X0+d*150,yy=p.hl+22*d*d+r()*10;g.strokeStyle=hz(.25+r()*.3);g.lineWidth=.7;g.beginPath();g.moveTo(x,yy);g.lineTo(x+(r()-.5)*3,yy-6-r()*6);g.stroke()}}
  /* pilosité, taches de rousseur */
  const HC=new THREE.Color(p.hair||'#2a1c13');const hc=a=>`rgba(${HC.r*255|0},${HC.g*255|0},${HC.b*255|0},${a})`;const fh=p.fem?'none':p.facialHair||'none';
  const dots=(x0,y0,w,h,n,a,inside)=>{for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+r()*h;if(inside&&!inside(x,y))continue;g.fillStyle=hc(a*(.5+r()*.5));g.fillRect(x,y,1.3,1.8)}};
  const jaw=(x,y)=>{const dx=(x-X0)/120,dy=(y-(EY+60))/110;return dx*dx+dy*dy<1&&y>EY+55&&!(Math.abs(x-X0)<34&&y>EY+76&&y<EY+102)};
  if(fh==='stubble')dots(X0-125,EY+55,250,135,4200,.16,jaw);
  if(fh==='beard'){g.save();g.beginPath();g.ellipse(X0,EY+110,112,92,0,0,Math.PI);g.lineTo(X0-112,EY+60);g.closePath();g.fillStyle=hc(.55);g.filter='blur(2px)';g.fill();g.restore();dots(X0-120,EY+55,240,160,9000,.4,jaw);}
  if(fh==='mustache'||fh==='beard'||fh==='goatee'){g.save();g.filter='blur(1.2px)';g.fillStyle=hc(.75);g.beginPath();g.moveTo(X0-34,EY+86);g.quadraticCurveTo(X0,EY+66,X0+34,EY+86);g.quadraticCurveTo(X0,EY+76,X0-34,EY+86);g.fill();g.restore()}
  if(fh==='goatee'){g.save();g.filter='blur(1.5px)';g.fillStyle=hc(.7);g.beginPath();g.ellipse(X0,EY+118,20,22,0,0,7);g.fill();g.restore()}
  if(p.freckles)for(let i=0;i<70;i++){const s=r()<.5?-1:1,x=X0+s*(14+r()*70),y=EY+28+r()*42;g.fillStyle=`rgba(140,70,40,${.18+r()*.25})`;g.beginPath();g.arc(x,y,1+r()*1.4,0,7);g.fill()}
  const t=new THREE.CanvasTexture(cv);if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return FACE60[key]=t}

/* =====================================================================
   TÊTES v61 : crâne sculpté (mâchoire, menton, pommettes, arcades, nez intégré au maillage)
   + cheveux en 3 couches (calotte, mèches 3D effilées, ligne de front organique)
   ===================================================================== */
function headGeo61(fem){return geo('head61'+(fem?'f':''),()=>{const G=new THREE.SphereGeometry(.4,80,64);const P=G.attributes.position,v=new THREE.Vector3();
  const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},gs=(d,s)=>Math.exp(-d*d/(2*s*s));
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);let x=v.x/.4,y=v.y/.4,z=v.z/.4;const fr=sm(.15,.65,z),ax=Math.abs(x);
    if(y<0){const t=-y;x*=1-.05*sm(0,.45,t)-(fem?.34:.27)*sm(.42,.97,t);                     /* mâchoire qui s'affine vers le menton */
      if(z<0)z*=1-.32*sm(.25,.92,t);else z*=1-.07*sm(.2,.6,t)+.12*sm(.62,.97,t)*(1-sm(.2,.5,ax));   /* menton qui avance un peu */
      y-=.07*sm(.62,1,t)*fr*(1-sm(.15,.45,ax))}
    if(z<0)z*=1.07;if(y>.35)x*=1-.05*sm(.35,.9,y);
    let dz=0;
    dz-=.035*gs(ax-.42,.12)*gs(y-.03,.09)*fr;                       /* orbites */
    dz+=.032*gs(ax-.38,.17)*gs(y-.2,.055)*fr;                       /* arcade sourcilière */
    dz+=.024*gs(ax-.6,.12)*gs(y+.14,.1)*fr;                         /* pommettes */
    dz+=gs(x,.045+.03*sm(.1,-.28,y))*sm(.17,.03,y)*sm(-.36,-.29,y)*(.025+.13*sm(.1,-.25,y))*fr;  /* arête du nez */
    dz+=.05*gs(x,.06)*gs(y+.27,.05)*fr;                             /* bout du nez */
    dz+=.032*gs(ax-.085,.038)*gs(y+.31,.032)*fr;                    /* ailes du nez */
    dz+=.02*gs(x,.16)*gs(y+.45,.04)*fr;                             /* lèvres */
    dz-=.014*gs(x,.11)*gs(y+.55,.028)*fr;                           /* creux sous la lèvre */
    dz+=.03*gs(x,.13)*gs(y+.73,.08)*fr;                             /* menton */
    z+=dz;x*=1-.035*gs(ax-.9,.14)*gs(y-.22,.14);                      /* tempes */
    P.setXYZ(i,x*.4*.93,y*.4*1.14,z*.4*1.04)}
  G.computeVertexNormals();return G})}
let FACEBUMP61=null;
function faceBump61(){if(FACEBUMP61)return FACEBUMP61;const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d');g.scale(1,2);let sd=91;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  g.fillStyle='#808080';g.fillRect(0,0,1024,512);for(let i=0;i<60000;i++){const v=r()<.5?100:150;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.fillRect(r()*1024,r()*512,1,.6)}
  const X0=256,EY=250;g.strokeStyle='rgba(60,60,60,.6)';g.lineWidth=2;[-1,1].forEach(s=>{const x=X0+s*72;g.beginPath();g.moveTo(x-30,EY-15);g.quadraticCurveTo(x,EY-30,x+30,EY-13);g.stroke();
    g.beginPath();g.moveTo(X0+s*22,EY+58);g.quadraticCurveTo(X0+s*44,EY+78,X0+s*46,EY+100);g.stroke()});
  g.beginPath();g.moveTo(X0-41,EY+84);g.quadraticCurveTo(X0,EY+86,X0+41,EY+84);g.stroke();
  const t=new THREE.CanvasTexture(cv);return FACEBUMP61=t}
/* texture de cheveux : fines stries, racines plus sombres, reflets dans le sens des mèches */
let HTX61=null,HBM61=null;
function hairTex61(){if(HTX61)return[HTX61,HBM61];const mk=(bump)=>{const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');let sd=bump?77:55;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
    g.fillStyle=bump?'#808080':'#b4b4b4';g.fillRect(0,0,S,S);for(let i=0;i<1400;i++){const x=r()*S,v=bump?(r()<.5?60:200):(120+r()*135|0);g.strokeStyle=`rgba(${v},${v},${v},${bump?.5:.45})`;g.lineWidth=.5+r()*1.3;g.beginPath();g.moveTo(x,-4);g.bezierCurveTo(x+(r()-.5)*8,S*.35,x+(r()-.5)*8,S*.7,x+(r()-.5)*6,S+4);g.stroke()}
    if(!bump){const G=g.createLinearGradient(0,S,0,0);G.addColorStop(0,'rgba(0,0,0,.35)');G.addColorStop(.35,'rgba(0,0,0,0)');G.addColorStop(.6,'rgba(255,255,255,.12)');G.addColorStop(.75,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,S,S)}
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(!bump&&THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
  HTX61=mk(false);HBM61=mk(true);return[HTX61,HBM61]}
function hair61(c,cap){const k='h61'+c+(cap?'c':'');if(MT59[k])return MT59[k];const [t,b]=hairTex61();const tm=t.clone(),bm=b.clone();tm.needsUpdate=bm.needsUpdate=true;tm.repeat.set(cap?6:1,cap?1:1);bm.repeat.copy(tm.repeat);
  return MT59[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).multiplyScalar(1.2),map:tm,bumpMap:bm,bumpScale:.0025,roughness:.6,metalness:.05,side:THREE.DoubleSide})}
/* calotte avec ligne d'implantation irrégulière (pas de bord droit) */
function capG61(key,front,side,back,r=.418,bump=0){return geo('hc61'+key,()=>{const G=new THREE.SphereGeometry(r,56,32,0,Math.PI*2,0,Math.PI*.9);const P=G.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const a=Math.atan2(v.x,v.z),ca=Math.cos(a);let lim=ca>0?side+(front-side)*Math.pow(ca,1.6):side+(back-side)*Math.pow(-ca,1.2);
    lim+=(.022*Math.sin(a*13)+.014*Math.sin(a*29+1.3))*(ca>0?1:.5)+(ca>.85?.04*(1-Math.abs(Math.sin(a))*3):0)*0;const yn=v.y/r;
    if(yn<lim-.02){v.multiplyScalar(.9);v.y=Math.max(v.y,(lim-.02)*r*.9)}else if(bump){const k=1+bump*(.55+.45*Math.sin(a*6+yn*8)*Math.cos(a*3-yn*5))*Math.min(1,(yn-lim)*3);v.multiplyScalar(k)}P.setXYZ(i,v.x,v.y,v.z)}
  G.computeVertexNormals();return G})}
/* mèche 3D : ruban effilé, légèrement bombé (3 sommets par section) */
function ribbonG61(key,pts,w0,cy){return geo('rb61'+key,()=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const N=Math.max(6,pts.length*2);const pos=[],uv=[],idx=[],C=new THREE.Vector3(0,cy,-.02);
  for(let i=0;i<=N;i++){const t=i/N,p=cv.getPoint(t),tg=cv.getTangent(t),out=p.clone().sub(C).normalize();const sd=new THREE.Vector3().crossVectors(tg,out).normalize();const w=w0*(t<.15?.75+t/.15*.25:t>.55?Math.max(.04,1-(t-.55)/.45):1);
    const L=p.clone().addScaledVector(sd,w),Rr=p.clone().addScaledVector(sd,-w),M=p.clone().addScaledVector(out,w*.35);pos.push(L.x,L.y,L.z,M.x,M.y,M.z,Rr.x,Rr.y,Rr.z);uv.push(0,1-t,.5,1-t,1,1-t)}
  for(let i=0;i<N;i++){const a=i*3;idx.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();return G})}
const HAIRFRONT61={0:.55,1:.56,2:.5,3:.5,4:.55,5:.5,6:.58,7:.5,8:.58,9:.55,10:.56,11:.5,12:.48};
function buildHair61(o,head,hs,hair,skin,HY,MM,M){
  const HM=hair61(hair),HC=hair61(hair,1),BZ=hair59('#'+new THREE.Color(hair).lerp(new THREE.Color(skin),.38).getHexString(),'buzz');
  const H=(G,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const me=MM(G,m,x,y,z,head);me.scale.set(sx,sy,sz);return me};
  const CAP=(k,f,s,b,bump=0,m=HC,r=.418)=>H(capG61(k,f,s,b,r,bump),m,0,HY+.03,-.02,1,1.12,1.1);
  const R0=.426,onCap=(a,yn,off=0)=>{const c=Math.sqrt(Math.max(0,1-yn*yn));return[Math.sin(a)*c*(R0+off),HY+.03+yn*(R0*1.12+off),Math.cos(a)*c*(R0*1.1+off)-.02]};
  let nk=0;const lock=(a0,y0,a1,y1,o2={})=>{const n=o2.n||7,lift=o2.lift??.025,w=o2.w||.05,ext=o2.ext||0;const pts=[];
    for(let i=0;i<=n;i++){const t=i/n,a=a0+(a1-a0)*t,yn=Math.max(-.97,y0+(y1-y0)*t);pts.push(onCap(a,yn,.006+lift*Math.sin(Math.PI*Math.min(1,t*1.15))+(o2.wave?Math.sin(t*10+a)*.012:0)))}
    if(ext>0){const L=pts[pts.length-1],cx=L[0],cz=L[2];for(let k=1;k<=4;k++)pts.push([cx*(1+.03*k),L[1]-ext*k/4,cz*(1+.03*k)+(o2.wave?Math.sin(k*1.7)*.02:0)])}
    const key=[hs,a0,y0,a1,y1,n,lift,w,ext,o2.wave?1:0].map(v=>typeof v==='number'?v.toFixed(3):v).join('_');return H(ribbonG61(key,pts,w,HY+.03),HM)};
  const fan=(N,top,endF,endS,endB,o2={})=>{for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2-Math.PI,ca=Math.cos(a);const end=ca>0?endS+(endF-endS)*Math.pow(ca,1.5):endS+(endB-endS)*Math.pow(-ca,1.1);
    const da=(o2.swirl||0)*(ca>0?1:0)*Math.sign(a||1);lock(a*.92,top,a+da,end,{...o2,ext:o2.ext&&ca<.5?o2.ext*(ca<-.3?1:.7):0})}};
  const curls=(N,r0,from)=>{for(let i=0;i<N;i++){const a=i*2.39996,yn=from+((i*.618)%1)*(.95-from);if(Math.cos(a)>.45&&yn<.6)continue;const p=onCap(a,yn,r0);const t=H(geo('curl61',()=>new THREE.TorusGeometry(.04,.016,6,12)),HM,p[0],p[1],p[2]);t.rotation.set(i*1.3,i*.7,i*2.1)}};
  switch(hs){
    case 1:CAP('c1',.56,.1,-.4,.04);for(let i=0;i<22;i++){const a=i*2.39996,yn=.5+((i*.618)%1)*.45;if(Math.cos(a)<-.4&&yn<.6)continue;const p=onCap(a,yn,.0),q=onCap(a,Math.min(.98,yn+.22),.09);H(ribbonG61('sp'+i,[p,[(p[0]+q[0])/2,(p[1]+q[1])/2+.03,(p[2]+q[2])/2],q],.045,HY+.03),HM)}break;
    case 2:CAP('c2',.5,.06,-.42,.02);fan(24,.96,.6,.1,-.36,{lift:.02,w:.05});for(let i=0;i<7;i++)lock(-.7+i*.12,.92,.15+i*.17,.42+i*.02,{lift:.045,w:.055,n:8});break;
    case 3:CAP('c3',.5,-.12,-.56,.02);H(lath59('long61',[[.42,.05],[.44,-.2],[.44,-.5],[.41,-.82],[.37,-.92]],30,1.25,Math.PI*2-2.5),HC,0,HY+.02,-.04,1,1,1.1);
      fan(30,.97,.5,-.6,-.9,{lift:.03,w:.06,ext:.45,n:8});for(let i=0;i<5;i++){lock(.12,.9,.55+i*.13,.28-i*.1,{lift:.03,w:.05,ext:.25});lock(.12,.9,-.4-i*.13,.3-i*.1,{lift:.03,w:.05,ext:.25})}break;
    case 4:CAP('c4',.55,.04,-.42,.1,HC,.43);curls(70,.03,.05);break;
    case 5:CAP('c5',.5,.04,-.45,.01);for(let i=0;i<20;i++){const a=(i+.5)/20*Math.PI*2-Math.PI;lock(a,Math.cos(a)>0?.52:.1,Math.PI*(a>0?.98:-.98),.62,{lift:.01,w:.05,n:8})}H(geo('bun61',()=>new THREE.SphereGeometry(.15,22,16)),HC,0,HY+.36,-.36,1,.9,1);for(let i=0;i<10;i++){const t=H(geo('bunr61',()=>new THREE.TorusGeometry(.1,.035,6,18)),HM,0,HY+.36,-.36);t.rotation.set(i*.6,i*1.1,0)}break;
    case 6:CAP('c6',.58,.1,-.45,0,BZ,.408);break;
    case 7:CAP('c7',.5,.04,-.45,.01);for(let i=0;i<20;i++){const a=(i+.5)/20*Math.PI*2-Math.PI;lock(a,Math.cos(a)>0?.52:0,Math.PI*(a>0?.97:-.97),.3,{lift:.01,w:.05,n:8})}
      {M('ptie61',()=>new THREE.TorusGeometry(.065,.022,6,12),'#16181d',0,HY+.13,-.45,{roughness:.7},head).rotation.x=1.2;const pt=H(lath59('pony61',[[0,.02],[.08,-.04],[.095,-.25],[.075,-.55],[.04,-.8],[0,-.88]],20),HC,0,HY+.12,-.48);pt.rotation.x=-.28;
        for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const P=[[Math.sin(a)*.05,HY+.12,-.48+Math.cos(a)*.05],[Math.sin(a)*.09,HY-.15,-.56+Math.cos(a)*.06],[Math.sin(a)*.07,HY-.5,-.64+Math.cos(a)*.05],[Math.sin(a)*.02,HY-.78,-.7]];H(ribbonG61('pt'+i,P,.04,HY-.3),HM)}}break;
    case 8:CAP('c8',.58,.02,-.42,.12,HC,.47);curls(110,.07,.0);break;
    case 9:CAP('c9',.55,.06,-.45,.01);for(let i=0;i<9;i++){const a=-.9+i*.225;lock(a,.55,a*.4+Math.PI*(a>=0?.9:-.9)*.0+a,-.3,{lift:.0,w:.025,n:9})}
      for(let i=0;i<7;i++){const x=(i-3)*.07;for(let k=0;k<8;k++)H(geo('brd61',()=>new THREE.SphereGeometry(.04,8,6)),HM,x*(1-k*.04),HY-.12-k*.08,-.42+k*.01,1,1.15,1)}break;
    case 10:CAP('c10b',.56,.1,-.45,0,BZ,.408);CAP('c10t',.6,.4,.26,.02,HC,.424);fan(22,.97,.62,.45,.32,{lift:.02,w:.05,n:5});break;
    case 11:CAP('c11',.5,-.08,-.5,.01);H(lath59('bob61',[[.425,.06],[.44,-.12],[.45,-.3],[.42,-.35]],30,1.1,Math.PI*2-2.2),HC,0,HY+.03,-.02,1,1,1.08);fan(30,.97,.52,-.6,-.62,{lift:.035,w:.06,n:8});break;
    case 12:CAP('c12',.48,-.1,-.55,.04,HC,.424);fan(32,.97,.36,-.3,-.62,{lift:.04,w:.06,n:8,swirl:.25,wave:1});for(let i=0;i<6;i++)lock(-.35+i*.14,.85,-.1+i*.16,.3+((i*7)%3)*.04,{lift:.045,w:.045,n:7,wave:1});break;
    default:CAP('c0',.55,.08,-.42,.02);fan(28,.97,.6,.12,-.38,{lift:.02,w:.05,n:6});for(let i=0;i<6;i++)lock(-.4+i*.16,.88,-.3+i*.15,.56,{lift:.03,w:.045,n:6});
  }}

/* ===== v62 : détails de vêtements PEINTS sur la texture (plus aucun bouton / fermeture / poche en 3D) ===== */
const TP62={};
function topPaint62(kind,c,fab,pts,o){const key=[kind,c,fab,pts.length,pts[1][0],pts[0][1],o.tie?1:0,o.badge?1:0,o.c2||''].join('|');if(TP62[key])return TP62[key];
  const S=512,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');const hx=col=>'#'+col59(col).getHexString();
  g.fillStyle=hx(c);g.fillRect(0,0,S,S);const pat=g.createPattern(tex59(fab).image,'repeat');g.save();g.globalCompositeOperation='multiply';g.scale(.5,.5);g.fillStyle=pat;g.fillRect(0,0,S*2,S*2);g.restore();
  const n=pts.length,V=ly=>{if(ly<=pts[0][1])return 0;for(let k=1;k<n;k++)if(pts[k][1]>=ly){const t=(ly-pts[k-1][1])/Math.max(1e-6,pts[k][1]-pts[k-1][1]);return(k-1+t)/(n-1)}return 1},Y=ly=>(1-V(ly))*S;
  const dk=hx(shade(c,.12)),dk2=hx(shade(c,.25)),lt=hx(shade(c,-.15));const F2=f=>{f(0);f(S)};const seam=(x,y1,y2,col=dk,w=1.5)=>{g.strokeStyle=col;g.lineWidth=w;g.setLineDash([3,2]);g.beginPath();g.moveTo(x,y1);g.lineTo(x,y2);g.stroke();g.setLineDash([])};
  /* coutures de côté */
  [S*.25,S*.75].forEach(x=>seam(x,0,S,dk,1.2));
  if(kind==='tshirt'||kind==='pull'||kind==='hoodie'){g.fillStyle=dk;g.fillRect(0,Y(1.47),S,Y(1.39)-Y(1.47));if(kind!=='tshirt'){g.fillStyle=dk;g.fillRect(0,Y(.06),S,Y(-.09)-Y(.06));for(let x=0;x<S;x+=4){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,Y(.06),2,Y(-.09)-Y(.06))}}}
  if(kind==='hoodie'){/* poche kangourou + cordons */const y1=Y(.46),y2=Y(.1);F2(ox=>{g.fillStyle=hx(shade(c,.05));g.beginPath();g.moveTo(ox-46,y2);g.lineTo(ox-36,y1);g.lineTo(ox+36,y1);g.lineTo(ox+46,y2);g.closePath();g.fill();g.strokeStyle=dk2;g.setLineDash([3,2]);g.lineWidth=1.3;g.stroke();g.setLineDash([]);
      [-1,1].forEach(s=>{g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.beginPath();g.moveTo(ox+s*40,y2-4);g.lineTo(ox+s*33,y1+6);g.stroke()});
      [-1,1].forEach(s=>{g.strokeStyle='#e7e5e0';g.lineWidth=2.4;g.beginPath();g.moveTo(ox+s*6,Y(1.42));g.quadraticCurveTo(ox+s*8,Y(1.3),ox+s*7,Y(1.12));g.stroke();g.fillStyle='#b8b8b0';g.fillRect(ox+s*7-1.5,Y(1.12),3,6)})})}
  if(kind==='chemise'||kind==='polo'){const top=1.45,bot=kind==='polo'?1.08:.02;F2(ox=>{g.fillStyle=hx(shade(c,.05));g.fillRect(ox-6,Y(top),12,Y(bot)-Y(top));seam(ox-6,Y(top),Y(bot),dk);seam(ox+6,Y(top),Y(bot),dk);
      const nb=kind==='polo'?3:6;for(let i=0;i<nb;i++){const y=Y(top-.08-i*(kind==='polo'?.12:.22));g.fillStyle='#ece8df';g.beginPath();g.arc(ox,y,3.2,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;g.stroke()}
      g.fillStyle=dk;g.beginPath();g.moveTo(ox-34,Y(1.47));g.lineTo(ox,Y(1.36));g.lineTo(ox+34,Y(1.47));g.closePath();g.fill()});
    g.fillStyle=dk;g.fillRect(0,Y(1.47),S,Y(1.42)-Y(1.47));if(kind==='chemise'){const px=S-37;g.strokeStyle=dk2;g.setLineDash([3,2]);g.lineWidth=1.3;g.strokeRect(px-11,Y(1.05),22,Y(.86)-Y(1.05));g.setLineDash([]);g.fillStyle=dk;g.fillRect(px-11,Y(1.05),22,4)}}
  if(o.tie)F2(ox=>{g.fillStyle='#1f2430';g.beginPath();g.moveTo(ox-5,Y(1.42));g.lineTo(ox+5,Y(1.42));g.lineTo(ox+8,Y(.62));g.lineTo(ox,Y(.55));g.lineTo(ox-8,Y(.62));g.closePath();g.fill();g.fillRect(ox-6,Y(1.46),12,Y(1.38)-Y(1.46))});
  if(o.badge)F2(ox=>{g.strokeStyle='#8a2035';g.lineWidth=3;g.beginPath();g.moveTo(ox-26,Y(1.44));g.lineTo(ox,Y(.98));g.lineTo(ox+26,Y(1.44));g.stroke();g.fillStyle='#f8fafc';g.fillRect(ox-8,Y(.98),16,Y(.8)-Y(.98));g.fillStyle='#1d4ed8';g.fillRect(ox-8,Y(.98),16,4)});
  /* vestes : fermeture éclair / pressions peintes sur les bords de l'ouverture */
  if(kind==='veste'||kind==='doudoune')[3,S-3].forEach(x=>{g.fillStyle='#2b2b2b';g.fillRect(x-3,0,6,S);for(let y=0;y<S;y+=4){g.fillStyle='#6b6b6b';g.fillRect(x-2,y,4,1.5)}});
  if(kind==='teddy'){[7,S-7].forEach(x=>{for(let k=0;k<5;k++){const y=Y(.3+k*.21);g.fillStyle='#e6dfcc';g.beginPath();g.arc(x,y,4,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke()}});
    [[30,-1],[S-30,1]].forEach(([x,s])=>{g.strokeStyle=hx(o.c2||'#e6dfcc');g.lineWidth=5;g.beginPath();g.moveTo(x-s*4,Y(.55));g.lineTo(x+s*4,Y(.32));g.stroke()})}
  if(kind==='blouse')[[S*.16],[S*.84]].forEach(([x])=>{g.strokeStyle=dk2;g.setLineDash([3,2]);g.lineWidth=1.4;g.strokeRect(x-18,Y(-.3),36,Y(-.55)-Y(-.3));g.setLineDash([])});
  const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return TP62[key]=new THREE.MeshStandardMaterial({map:t,roughness:{knit:.95,nylon:.76}[fab]||.9,metalness:fab==='nylon'?.04:0,side:THREE.DoubleSide})}
/* bretelle plate (ruban constant) plaquée sur le corps */
function strapRib62(key,pts,w){return geo('sr62'+key,()=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const N=40,pos=[],uv=[],idx=[];
  for(let i=0;i<=N;i++){const t=i/N,p=cv.getPoint(t),tg=cv.getTangent(t),out=new THREE.Vector3(p.x,(p.y-3.25)*.8,p.z).normalize(),sd=new THREE.Vector3().crossVectors(tg,out).normalize();const q=p.clone().addScaledVector(out,.012);
    pos.push(q.x+sd.x*w,q.y+sd.y*w,q.z+sd.z*w,q.x-sd.x*w,q.y-sd.y*w,q.z-sd.z*w);uv.push(0,t,1,t)}
  for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();return G})}
/* calotte lisse : la sphère s'arrête exactement à la ligne d'implantation (pas de pli, pas de dents de scie) et son bord rentre doucement dans le crâne */
function capG62(key,front,side,back,r=.418,bump=0){return geo('hc62'+key,()=>{const G=new THREE.SphereGeometry(r,112,44,0,Math.PI*2,0,1);const P=G.attributes.position,U=G.attributes.uv;const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  for(let i=0;i<P.count;i++){const u=U.getX(i),t=1-U.getY(i),ph=u*Math.PI*2,sx=-Math.cos(ph),sz=Math.sin(ph),a=Math.atan2(sx,sz),ca=Math.cos(a);
    const lim=ca>0?side+(front-side)*Math.pow(ca,1.6):side+(back-side)*Math.pow(-ca,1.2);const th=t*Math.acos(Math.max(-.99,Math.min(.99,lim)));
    let rr=r*(1-.075*sm(.8,1,t));if(bump)rr*=1+bump*(.55+.45*Math.sin(a*6+th*8)*Math.cos(a*3-th*5))*sm(0,.25,t)*(1-sm(.75,1,t));
    P.setXYZ(i,sx*Math.sin(th)*rr,Math.cos(th)*rr,sz*Math.sin(th)*rr)}G.computeVertexNormals();return G})}
function buildHair62(o,head,hs,hair,skin,HY,MM,M){
  const HM=hair61(hair),HC=hair61(hair,1),BZ=hair59('#'+new THREE.Color(hair).lerp(new THREE.Color(skin),.38).getHexString(),'buzz');
  const H=(G,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const me=MM(G,m,x,y,z,head);me.scale.set(sx,sy,sz);return me};
  const CAP=(k,f,s,b,bump=0,m=HC,r=.418)=>H(capG62(k,f,s,b,r,bump),m,0,HY+.03,-.02,1,1.12,1.1);
  const BACK=(k,pts,ps)=>H(lath59('bk62'+k,pts,48,ps,Math.PI*2-ps*2),HC,0,HY+.03,-.03,1,1,1.1);
  const FRINGE=(x,y,z,sx,sy,sz,rz)=>{const f=H(geo('fr62',()=>new THREE.SphereGeometry(.2,32,20)),HM,x,HY+y,z,sx,sy,sz);f.rotation.set(-.42,0,rz)};
  switch(hs){
    case 1:CAP('c1',.56,.1,-.4,.07,HC,.422);break;
    case 2:CAP('c2',.5,.06,-.42,.02);FRINGE(.05,.39,.17,1.5,.26,1.05,.2);break;
    case 3:CAP('c3',.5,-.12,-.56,.015);BACK('long',[[.418,.04],[.44,-.2],[.445,-.5],[.42,-.82],[.38,-.92]],1.3);break;
    case 4:CAP('c4',.55,.04,-.42,.1,HC,.43);break;
    case 5:CAP('c5',.5,.04,-.45,.01);H(geo('bun62',()=>new THREE.SphereGeometry(.15,28,20)),HC,0,HY+.36,-.36,1,.9,1);break;
    case 6:CAP('c6',.58,.1,-.45,0,BZ,.408);break;
    case 7:CAP('c7',.5,.04,-.45,.01);M('ptie62',()=>new THREE.TorusGeometry(.062,.02,8,16),'#16181d',0,HY+.13,-.45,{roughness:.7},head).rotation.x=1.2;{const pt=H(lath59('pony62',[[0,.02],[.08,-.04],[.095,-.25],[.075,-.55],[.04,-.8],[0,-.88]],32),HC,0,HY+.12,-.48);pt.rotation.x=-.28}break;
    case 8:CAP('c8',.58,.02,-.42,.12,HC,.47);break;
    case 9:CAP('c9',.55,.06,-.45,.01);for(let i=0;i<7;i++){const b=H(lath59('brd62',[[0,0],[.042,-.03],[.04,-.3],[.035,-.55],[.02,-.62],[0,-.64]],16),HC,(i-3)*.07,HY-.08,-.42);b.rotation.x=-.08}break;
    case 10:CAP('c10b',.56,.1,-.45,0,BZ,.408);CAP('c10t',.6,.4,.26,.03,HC,.426);break;
    case 11:CAP('c11',.5,-.08,-.5,.01);BACK('bob',[[.418,.05],[.44,-.12],[.452,-.3],[.42,-.36]],1.15);break;
    case 12:CAP('c12',.48,-.1,-.55,.035,HC,.424);BACK('mid',[[.42,.03],[.44,-.15],[.432,-.3],[.4,-.36]],1.4);FRINGE(.03,.37,.2,1.45,.24,1.0,.12);break;
    default:CAP('c0',.55,.08,-.42,.02);
  }}

function makeChar(o){
  const h=hsh(o.seed);const pk=(a,k)=>a[(h>>>k)%a.length];const HI=o.lite?false:typeof gfxHigh==='function'?gfxHigh():true;
  const skin=o.skin||pk(['#f6d3b3','#eabf98','#d29a6c','#a8704a','#7b4b30','#f1c7a1','#e0ac82'],3);
  const hair=o.hc||pk(['#2a1c13','#4b2e1a','#7a4a26','#b5772e','#d8b25a','#141414','#8e3b1f','#5b5b5b'],7);
  const hs=o.hs??((h>>>12)%6),bw=o.build||1,topT=o.topT||'tshirt',c1=o.coat||'#64748b',c2=o.coat2||'#f8fafc',FEM=!!o.fem,NU=topT==='nu';
  let SKM=skin59(skin);if(NU){SKM=SKM.clone();SKM.roughness=.45}
  const lip='#'+new THREE.Color(skin).lerp(new THREE.Color(FEM?'#c0365a':'#a8424f'),FEM?.55:.45).getHexString();
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const MM=(G,m,x,y,z,par=body,sh=true)=>{const me=new THREE.Mesh(G,m);me.position.set(x,y,z);me.castShadow=sh;me.receiveShadow=false;par.add(me);return me};
  const M=(k,f,c,x,y,z,op,par=body)=>MM(geo(k,f),mat(c,op),x,y,z,par,!(op&&op.transparent));
  const F=(c,k,r=3)=>fab59(c,k,r);const dbl=m=>{const k='d59'+m.uuid;if(MT59[k])return MT59[k];const q=m.clone();q.side=THREE.DoubleSide;return MT59[k]=q};
  /* ---- matières ---- */
  const JK=topT==='teddy'||topT==='doudoune',shell=topT==='veste'||topT==='blouse'||JK;
  const sleeveLong=['hoodie','pull','chemise','veste','blouse','teddy','doudoune'].includes(topT);
  const TK={pull:'knit',hoodie:'knit',teddy:'knit',veste:'nylon',doudoune:'nylon'}[topT]||'cotton';
  const TOPM=NU?SKM:F(c1,TK),INM=NU?SKM:JK?F(o.under||'#2f3134','knit'):(topT==='veste'||topT==='blouse')?F(c2,'cotton'):TOPM,SLM=topT==='teddy'?F(c2,'knit'):TOPM;
  const pT=o.pantsT||'jean',pc=o.pants||'#1e3a8a',PM=F(pc,{jean:'denim',jogging:'knit',cargo:'canvas',short:'canvas',jupe:'cotton'}[pT]||'denim',4),bare=pT==='short'||pT==='jupe';
  /* ---- jambes (os hanche → genou → cheville) ---- */
  const knees=[],feet=[],legs=[-1,1].map(s=>{const lg=new THREE.Bone();lg.position.set(s*(FEM?.26:.24)*bw,2.3,0);body.add(lg);const kn=new THREE.Bone();kn.position.y=-1.05;lg.add(kn);knees.push(kn);
    lg.userData.lm=bare?SKM:PM;lg.userData.add=bare?0:.04;
    if(pT==='short'){MM(lath59('short',[[.3,.08],[.305,-.1],[.292,-.38],[.278,-.56],[.272,-.58]],24),dbl(PM),0,0,0,lg).scale.set(bw*.96,1,bw);M('shem59',()=>new THREE.TorusGeometry(.275,.018,6,22),shade(pc,.1),0,-.57,0,{roughness:.9},lg).rotation.x=Math.PI/2}
    if(pT==='jogging')MM(geo('jcuf59',()=>new THREE.CylinderGeometry(.13,.125,.12,16)),F(shade(pc,.12),'knit',1),0,-.93,0,kn);
    if(bare&&HI)M('sock59',()=>new THREE.CylinderGeometry(.108,.104,.16,14),'#ececE6',0,-.92,0,{roughness:.95},kn);
    const ft=new THREE.Group();ft.position.y=-1.02;kn.add(ft);feet.push(ft);shoe59(ft,o.shoesT||'baskets',o.shoes||'#111827',o.shoes2,o);return lg});
  /* ---- bassin : forme de pantalon continue (plus de boule) ---- */
  MM(lath59('hip60',[[0,0],[.21,.02],[.33,.09],[.39,.2],[.415,.32],[.42,.44],[.415,.53],[0,.54]]),PM,0,2.05,0).scale.set(bw*(FEM?1.08:1),1,.62*bw);
  if(pT==='jupe')MM(lath59('jupe',[[.45,0],[.5,-.3],[.6,-.62],[.62,-.66]],28),dbl(PM),0,2.52,0).scale.set(bw*(FEM?1.1:1),1,.8*bw);
  if(NU){M('wband59',()=>new THREE.CylinderGeometry(.452,.456,.13,26),c1,0,2.56,0,{roughness:.6}).scale.set(bw,1,.66*bw)}
  /* ---- torse sculpté : taille plus fine que la poitrine, épaules structurées ---- */
  const TOR=FEM?[[.48,-.09],[.475,0],[.465,.1],[.415,.32],[.4,.48],[.45,.72],[.5,.95],[.52,1.1],[.46,1.27],[.28,1.41],[.12,1.47],[0,1.48]]:[[.47,-.09],[.468,0],[.458,.1],[.442,.3],[.455,.5],[.5,.75],[.56,.98],[.59,1.12],[.53,1.28],[.3,1.42],[.12,1.47],[0,1.48]];
  const tor=new THREE.Mesh(lath59(FEM?'torF':'torM',TOR,34),NU||shell?INM:topPaint62(topT,c1,TK,TOR,{tie:o.tie,badge:o.extra==='badge'}));tor.position.y=2.44;tor.scale.set(bw,1,.66*bw);tor.castShadow=true;body.add(tor);
  if(NU&&!FEM){tor.geometry=muscleTorso();tor.position.y=2.48;tor.scale.set(bw,1,.64*bw)}
  if(FEM&&!NU)[-1,1].forEach(s=>MM(geo('bust59',()=>new THREE.SphereGeometry(.155,16,12)),INM,s*.155*bw,3.3,.19*bw).scale.set(1,.9,.85));
  const zf=y=>{/* profondeur du torse à la hauteur y (pour poser les détails dessus) */const ly=y-2.44;let r=TOR[0][0];for(let i=1;i<TOR.length;i++)if(TOR[i][1]>=ly){const [r0,y0]=TOR[i-1],[r1,y1]=TOR[i];r=r0+(r1-r0)*(ly-y0)/Math.max(1e-6,y1-y0);break}return r*.66*bw};
  if(!NU&&!shell){/* ourlet du haut, qui recouvre proprement la ceinture du pantalon */
    if(topT==='pull'||topT==='hoodie'){MM(lath59('rib',[[.47,0],[.475,.13]],30),F(shade(c1,.1),'knit',2),0,2.34,0).scale.set(bw,1,.67*bw)}
    else{const hm=MM(geo('hem59',()=>new THREE.TorusGeometry(.465,.022,6,32)),F(shade(c1,.08),TK,1),0,2.37,0);hm.rotation.x=Math.PI/2;hm.scale.set(bw,.66*bw,1)}}
  if(topT==='hoodie'){
    const hd=MM(geo('hood61',()=>new THREE.TorusGeometry(.24,.1,10,20,Math.PI*1.1)),TOPM,0,3.8,-.06);hd.rotation.set(-Math.PI/2+.25,0,-.05*Math.PI);hd.scale.set(1.05*bw,1.1,1);MM(geo('hoodb61',()=>new THREE.SphereGeometry(.22,16,12,0,Math.PI*2,0,Math.PI*.6)),TOPM,0,3.78,-.3*bw).scale.set(1.2*bw,.7,.8);}
  if(topT==='tshirt'||topT==='pull'){const cr=MM(geo('crew62',()=>new THREE.TorusGeometry(.165,.018,6,24)),F(shade(c1,.12),TK,1),0,3.85,0);cr.rotation.x=Math.PI/2;cr.scale.set(1,1.15,1)}
  if(topT==='polo'||topT==='chemise'){const cr=MM(geo('ccol62',()=>new THREE.TorusGeometry(.17,.022,6,24)),F(topT==='polo'?shade(c1,.06):c1,'cotton',1),0,3.85,0);cr.rotation.x=Math.PI/2;cr.scale.set(1,1.15,1)}
  if(shell){/* veste ouverte : coque plus large que le torse, ouverture devant, col */
    const open=JK||topT==='veste'?.72:.42,pts=topT==='blouse'?[[.54,-.85],[.5,-.4],[.49,0],...TOR.slice(1,-1).map(([r,y])=>[r+.04,y])]:TOR.slice(0,-1).map(([r,y])=>[r+.035,y-.02]);
    const SM=topT==='teddy'?F(c1,'knit'):topT==='blouse'?F(c1,'cotton'):F(c1,TK);const sh=new THREE.Mesh(lath59('shell'+topT+(FEM?'F':''),pts,34,open,Math.PI*2-open*2),dbl(SM));sh.position.y=2.44;sh.scale.set(bw,1,.69*bw);sh.castShadow=true;body.add(sh);sh.material=topPaint62(topT,c1,topT==='teddy'?'knit':topT==='blouse'?'cotton':TK,pts,{c2});
    const stc=MM(geo('scol62',()=>new THREE.TorusGeometry(.2,.026,6,22,Math.PI*1.3)),SM,0,3.82,-.02);stc.rotation.set(Math.PI/2,0,Math.PI*.85);
    if(topT==='teddy'){const RB=shade(c1,.1);MM(lath59('tdwb',[[.495,0],[.495,.17]],30,open,Math.PI*2-open*2),dbl(F(RB,'knit',2)),0,2.33,0).scale.set(bw,1,.69*bw);
      [2.38,2.43].forEach(y=>MM(lath59('tdws',[[.5,0],[.5,.02]],30,open,Math.PI*2-open*2),dbl(F(c2,'knit',1)),0,y,0).scale.set(bw,1,.69*bw));
      }
    if(topT==='doudoune')for(let k=0;k<5;k++){const t=MM(lath59('puff',[[.5,0],[.53,.08],[.5,.16]],30,open,Math.PI*2-open*2),dbl(F(shade(c1,.06),'nylon',2)),0,2.5+k*.27,0);t.scale.set(bw*(1+k*.02),1,.69*bw)}
    if(JK){const hd=MM(geo('hood61',()=>new THREE.TorusGeometry(.24,.1,10,20,Math.PI*1.1)),INM,0,3.8,-.07);hd.rotation.set(-Math.PI/2+.25,0,-.05*Math.PI);hd.scale.set(1.05*bw,1.1,1);MM(geo('hoodb61',()=>new THREE.SphereGeometry(.22,16,12,0,Math.PI*2,0,Math.PI*.6)),INM,0,3.8,-.33*bw).scale.set(1.2*bw,.7,.8);}}
  if(o.print&&o.print!=='none'&&!NU){const pl=new THREE.Mesh(geo('printP',()=>new THREE.PlaneGeometry(.46,.23)),printTex(o.print,shell?(JK?(o.under||'#2f3134'):c2):c1));pl.position.set(0,3.3,zf(3.3)+.006);if(shell)pl.scale.set(.55,.55,1);body.add(pl)}
  if(o.extra==='chain')M('chain',()=>new THREE.TorusGeometry(.17,.016,5,20),'#eab308',0,3.86,.06,{metalness:.9,roughness:.25}).rotation.x=Math.PI/2.4;
  /* ---- bras : deltoïde, biceps, avant-bras ; manches raccordées à l'épaule ---- */
  const SH=FEM?.53:.57;const elbows=[],hands=[],arms=[-1,1].map(s=>{const a=new THREE.Bone();a.position.set(s*SH*bw,3.6,0);a.rotation.z=s*.15;body.add(a);
    const dl=MM(geo('delt59',()=>new THREE.SphereGeometry(.2,22,16)),sleeveLong||NU?SLM:TOPM,s*SH*bw*.9,3.6,0);dl.scale.set((1+(bw-1)*.45)*(FEM?.74:.82),1.05,(1+(bw-1)*.45)*.84);dl.rotation.z=s*.5;
    a.userData.lm=sleeveLong?SLM:SKM;
    if(!sleeveLong&&!NU){const k=1+(bw-1)*.5;MM(lath59('slv',[[.2,.08],[.205,-.05],[.192,-.25],[.18,-.36],[.176,-.37]],20),dbl(TOPM),0,0,0,a).scale.set(k*(FEM?.9:1),1,k*(FEM?.9:1));
      const r=MM(geo('slh59',()=>new THREE.TorusGeometry(.177,.015,5,18)),F(shade(c1,.08),TK,1),0,-.36,0,a);r.rotation.x=Math.PI/2;r.scale.set(k,k,1)}
    const el=new THREE.Bone();el.position.y=-.78;a.add(el);elbows.push(el);
    if(sleeveLong){MM(geo('cuff59',()=>new THREE.CylinderGeometry(.1,.103,.1,14)),F(shade(topT==='teddy'?c1:c1,.14),TK==='nylon'?'nylon':'knit',1),0,-.67,0,el);if(topT==='teddy')[-.65,-.69].forEach(y=>MM(geo('cufs59',()=>new THREE.CylinderGeometry(.104,.104,.012,14)),F(c2,'knit',1),0,y,0,el))}
    if(o.extra==='watch'&&s<0){M('watch',()=>new THREE.CylinderGeometry(.09,.09,.07,14),'#1f2937',0,-.62,0,{metalness:.05,roughness:.4},el);M('wface',()=>new THREE.CylinderGeometry(.05,.05,.02,14),'#e2e8f0',0,-.62,.09,{roughness:.3},el).rotation.x=Math.PI/2}
    const hd=new THREE.Group();hd.position.y=-.74;el.add(hd);hands.push(hd);
    MM(geo('palm59',()=>new THREE.SphereGeometry(.1,14,10)),SKM,0,-.09,0,hd).scale.set(.86,1.06,.46);
    if(HI)for(let f=0;f<4;f++){const fg=new THREE.Group();fg.position.set(-.054+f*.036,-.185,.008);fg.rotation.x=.22+f*.05;hd.add(fg);const L=[.07,.08,.076,.062][f];
      MM(geo('f59a'+f,()=>new THREE.CylinderGeometry(.019,.018,L,7)),SKM,0,-L/2,0,fg,false);const f2=new THREE.Group();f2.position.y=-L;f2.rotation.x=.4;fg.add(f2);MM(geo('f59b'+f,()=>new THREE.CylinderGeometry(.018,.015,L*.75,7)),SKM,0,-L*.37,0,f2,false);MM(geo('f59t',()=>new THREE.SphereGeometry(.0155,7,5)),SKM,0,-L*.75,0,f2,false)}
    else MM(geo('fing59',()=>new THREE.BoxGeometry(.13,.14,.05)),SKM,0,-.2,.005,hd);
    const th=MM(geo('thumb59',()=>new THREE.CylinderGeometry(.024,.02,.13,7)),SKM,-s*.062,-.1,.05,hd,false);th.rotation.set(.6,0,-s*.5);
    if(o.gloves){MM(geo('gpad',()=>new THREE.SphereGeometry(.13,14,10)),F(o.gloves,'leather',1),0,-.17,.01,hd).scale.set(1.05,.8,.75);M('gstrap',()=>new THREE.CylinderGeometry(.095,.095,.09,14),'#111827',0,-.02,0,{roughness:.6},hd)}
    if(o.bottle&&s>0){const b=new THREE.Group();b.position.set(0,-.16,.08);hd.add(b);const BC=o.bottle==='pee'?'#eab308':'#e0f2fe';
      M('btl',()=>new THREE.CylinderGeometry(.08,.08,.36,12),BC,0,0,0,{transparent:true,opacity:.78,roughness:.1},b);M('btln',()=>new THREE.CylinderGeometry(.035,.06,.12,10),BC,0,.24,0,{transparent:true,opacity:.78,roughness:.1},b);M('btlc',()=>new THREE.CylinderGeometry(.037,.037,.05,10),'#dc2626',0,.32,0,null,b);
      if(o.bottle==='vodka')M('btll',()=>new THREE.CylinderGeometry(.082,.082,.12,12),'#f8fafc',0,-.02,0,null,b)}
    return a});
  /* ---- sacs : moulés contre le dos, bretelles courbes qui suivent épaules et torse ---- */
  if(o.bag==='backpack'||o.bag===true){const bc=o.bagC||'#1f2937',BM=F(bc,'canvas',2),bz=-(zf(3.3)+.17);const bg=MM(bagG59(),BM,0,3.22,bz);bg.rotation.x=.06;bg.scale.set(bw*.95,1,1);
    MM(geo('bagpk59',()=>new THREE.BoxGeometry(.5,.32,.1)),F(shade(bc,.12),'canvas',1),0,2.98,bz-.2);MM(geo('bagzp59',()=>new THREE.BoxGeometry(.5,.012,.012)),new THREE.MeshStandardMaterial({color:'#111',roughness:.5}),0,3.14,bz-.255);
    MM(geo('baght59',()=>new THREE.TorusGeometry(.07,.016,5,12,Math.PI)),BM,0,3.7,bz+.02);
    const zs=(x,y,d=.025)=>{const ly=y-2.44;let r=TOR[0][0];for(let i=1;i<TOR.length;i++)if(TOR[i][1]>=ly){const [r0,y0]=TOR[i-1],[r1,y1]=TOR[i];r=r0+(r1-r0)*(ly-y0)/Math.max(1e-6,y1-y0);break}const q=Math.min(.97,Math.abs(x)/(r*bw));return r*.66*bw*Math.sqrt(1-q*q)+d};
    const yTop=x=>{for(let k=TOR.length-1;k>0;k--){if(TOR[k-1][0]*bw>=x){const [r0,y0]=TOR[k-1],[r1,y1]=TOR[k];const t=(x/bw-r0)/Math.min(-1e-6,r1-r0);return 2.44+y0+(y1-y0)*Math.max(0,Math.min(1,t))}}return 3.8};const SMt=F(shade(bc,.2),'nylon',4);
    [-1,1].forEach(s=>{const x=.25*bw,yt=yTop(x);const P=[[s*.19*bw,3.62,bz+.12],[s*.235*bw,3.8,-zs(.235*bw,3.8,.005)],[s*x,yt+.005,-.02],[s*.24*bw,3.8,zs(.24*bw,3.8,.005)],[s*.235*bw,3.55,zs(.235*bw,3.55,.005)],[s*.28*bw,3.3,zs(.28*bw,3.3,.005)],[s*.37*bw,3.12,zs(.37*bw,3.12,.005)],[s*.4*bw,3.05,.0],[s*.34*bw,3.0,bz+.15]];
      const st=new THREE.Mesh(strapRib62('bk'+s+bw.toFixed(2)+(FEM?'f':''),P,.032),dbl(SMt));body.add(st);st.castShadow=true})}
  if(o.bag==='sacoche'){const bc=o.bagC||'#1f2937';const zz=(x,y)=>{const ly=y-2.44;let r=TOR[0][0];for(let i=1;i<TOR.length;i++)if(TOR[i][1]>=ly){const [r0,y0]=TOR[i-1],[r1,y1]=TOR[i];r=r0+(r1-r0)*(ly-y0)/Math.max(1e-6,y1-y0);break}const q=Math.min(.97,Math.abs(x)/(r*bw));return r*.66*bw*Math.sqrt(1-q*q)+.005};
    const SMt=dbl(F(shade(bc,.25),'leather',4));const P=[[-.25*bw,3.86,0],[-.2*bw,3.75,zz(-.2*bw,3.75)],[.05*bw,3.25,zz(.05*bw,3.25)],[.3*bw,2.85,zz(.3*bw,2.85)],[.45*bw,2.68,.06]],P2=[[-.25*bw,3.86,0],[-.2*bw,3.72,-zz(-.2*bw,3.72)],[.1*bw,3.2,-zz(.1*bw,3.2)],[.45*bw,2.72,-.06]];
    body.add(new THREE.Mesh(strapRib62('sac'+bw.toFixed(2),P,.026),SMt));body.add(new THREE.Mesh(strapRib62('sac2'+bw.toFixed(2),P2,.026),SMt));
    MM(geo('sbag59',()=>new THREE.BoxGeometry(.18,.42,.5)),F(bc,'leather',1),.56*bw,2.55,0)}
  /* ---- cou, tête (plus petite : ~7,5 têtes), visage peint ---- */
  MM(limbG('neck',LIMB.neck),SKM,0,3.9,0).scale.set(1.22,1,1.16);
  const head=new THREE.Group();head.position.set(0,4.15,0);head.scale.setScalar(.8);body.add(head);const HY=.32;
  const EXP=o.expression||({smile:'friendly',grin:'friendly',frown:'serious',focus:'serious'}[o.expr])||pk(['neutral','friendly','serious','friendly','neutral','friendly'],17);const lids=[],browG=[];
  const FH=o.facialHair||['none','stubble','mustache','goatee','beard'][o.beard|0]||'none';
  const fm=new THREE.MeshStandardMaterial({map:createFaceTexture({skin,hair,eye:o.eye,brows:o.eyebrowStyle||['thin','normal','thick'][o.brows??1],lip:o.lipTone||'#'+new THREE.Color(skin).lerp(new THREE.Color(FEM?'#c4566a':'#b06a62'),FEM?.5:.38).getHexString(),facialHair:FH,freckles:!!o.freckles,expression:EXP,fem:FEM,seed:h,hl:(o.helmet||o.toque||o.pcap||o.hat==='beanie'||o.hat==='fanchon'||hs===6)?0:Math.round(256-Math.asin(Math.min(.98,(.03+(HAIRFRONT61[hs]??.55)*.418*1.12)/.456))*163)}),bumpMap:faceBump61(),bumpScale:.0012,roughness:.65,metalness:0,emissive:skin59(skin).emissive.clone()});
  MM(headGeo61(FEM),fm,0,HY,0,head);
  [-1,1].forEach(s=>{const e=MM(geo('ear60',()=>new THREE.SphereGeometry(.07,16,12)),SKM,s*.368,HY-.005,-.015,head,false);e.scale.set(.3,1,.62);e.rotation.z=s*.1;
    if(FEM&&o.earring!==false)MM(geo('ering',()=>new THREE.SphereGeometry(.022,8,6)),mat('#eab308',{metalness:.05,roughness:.35}),s*.375,HY-.085,.0,head,false)});
  /* ---- coiffures v61 : calotte + mèches 3D + ligne de front organique ---- */
  const hidden=o.helmet||o.toque||o.pcap||o.hat==='beanie'||o.hat==='fanchon';
  if(!hidden)buildHair62(o,head,hs,hair,skin,HY,MM,M);
  const hatc=o.hatc||c1;
  if(o.cap||o.hat==='cap'||o.hat==='capr'){MM(geo('capc5',()=>new THREE.SphereGeometry(.45,22,12,0,Math.PI*2,0,Math.PI*.44)),clothMat(hatc,'cotton'),0,HY+.1,-.02,head).scale.set(1,1.08,1.1);const b=M('capb3',()=>new THREE.BoxGeometry(.5,.03,.38),hatc,0,HY+.12,o.hat==='capr'?-.6:.52,null,head);b.rotation.x=o.hat==='capr'?-.15:.15}
  if(o.hat==='fanchon'){const FM=clothMat(hatc,'cotton');MM(geo('fanc',()=>new THREE.SphereGeometry(.465,24,14,0,Math.PI*2,0,Math.PI*.58)),FM,0,HY+.04,-.03,head).scale.set(1,1.12,1.1);
    const tail=MM(geo('fant',()=>new THREE.ConeGeometry(.2,.42,4)),FM,0,HY-.22,-.42,head);tail.rotation.set(Math.PI-.35,Math.PI/4,0);
    [-1,1].forEach(s=>{const st=MM(geo('fans',()=>new THREE.CylinderGeometry(.05,.035,.42,8)),FM,s*.3,HY-.28,.12,head);st.rotation.set(.25,0,s*.55)});MM(geo('fank',()=>new THREE.SphereGeometry(.07,10,8)),FM,0,HY-.44,.26,head).scale.set(1.3,.8,.9);
    MM(geo('fanp',()=>new THREE.TorusGeometry(.43,.012,4,30,Math.PI)),mat('#f8fafc'),0,HY+.02,-.03,head).rotation.set(0,0,Math.PI*.0)}
  if(o.hat==='headtube'){const TM=clothMat(hatc,'knit');MM(geo('htb',()=>new THREE.CylinderGeometry(.462,.455,.2,26,1,true)),TM,0,HY+.2,-.02,head).scale.set(1,1,1.1);
    MM(geo('htb2',()=>new THREE.CylinderGeometry(.44,.462,.14,26,1,true)),mat(shade(hatc,.18)),0,HY+.34,-.02,head).scale.set(1,1,1.1);MM(geo('htk',()=>new THREE.SphereGeometry(.09,10,8)),TM,0,HY+.24,-.5,head).scale.set(1.3,1,.7)}
  if(o.hat==='beanie'){MM(geo('bean3',()=>new THREE.SphereGeometry(.46,22,12,0,Math.PI*2,0,Math.PI*.44)),clothMat(hatc,'knit'),0,HY+.1,-.02,head).scale.set(1,1.18,1.1);M('beanr3',()=>new THREE.TorusGeometry(.44,.07,8,24),shade(hatc,.15),0,HY+.24,-.01,null,head).rotation.x=Math.PI/2;M('pom',()=>new THREE.SphereGeometry(.11,10,8),'#f8fafc',0,HY+.6,-.02,null,head)}
  if(o.hat==='bob'){M('bobc',()=>new THREE.CylinderGeometry(.38,.44,.3,20),hatc,0,HY+.36,-.02,null,head);M('bobb',()=>new THREE.CylinderGeometry(.66,.66,.03,24),hatc,0,HY+.22,-.02,null,head)}
  if(o.helmet){M('helm6',()=>new THREE.SphereGeometry(.44,26,14,0,Math.PI*2,0,Math.PI*.5),'#e9b10a',0,HY+.12,-.01,{roughness:.45},head).scale.set(1.02,1.02,1.1);M('helmR',()=>new THREE.BoxGeometry(.05,.05,.9),'#d19f08',0,HY+.55,-.01,null,head);const v=M('visor6',()=>new THREE.CylinderGeometry(.47,.47,.025,26,1,false,-.9,1.8),'#d19f08',0,HY+.13,.02,null,head);v.scale.set(1,1,1.12)}
  if(o.phones){M('phb4',()=>new THREE.TorusGeometry(.48,.04,6,24,Math.PI),'#1f2430',0,HY+.05,0,null,head);[-1,1].forEach(s=>{const e=M('phe4',()=>new THREE.CylinderGeometry(.14,.14,.12,14),'#ef4444',s*.45,HY,0,null,head);e.rotation.z=Math.PI/2})}
  if(o.pcap){M('pcap4',()=>new THREE.CylinderGeometry(.46,.43,.26,20),'#1e3a8a',0,HY+.42,0,null,head);M('pcapb4',()=>new THREE.BoxGeometry(.5,.04,.28),'#0f172a',0,HY+.3,.38,null,head);M('pcapg4',()=>new THREE.BoxGeometry(.16,.14,.03),'#facc15',0,HY+.44,.46,null,head)}
  if(o.toque){M('toq4',()=>new THREE.CylinderGeometry(.36,.38,.5,18),'#ffffff',0,HY+.57,0,null,head);M('toqp4',()=>new THREE.SphereGeometry(.42,16,12),'#ffffff',0,HY+.87,0,null,head)}
  if(o.charl)M('charl5',()=>new THREE.SphereGeometry(.48,18,12,0,Math.PI*2,0,Math.PI*.44),'#f8fafc',0,HY+.08,-.02,{transparent:true,opacity:.85},head).scale.set(1,1.12,1.08);
  const ew=o.eyewear||(o.goggles?'goggles':o.glasses?'round':'none');const ey=HY+.035,ez=.425;
  if(ew==='goggles'){M('gog4',()=>new THREE.BoxGeometry(.5,.16,.1),'#7dd3fc',0,ey,ez,{transparent:true,opacity:.55,roughness:.05},head);const st=M('gogs4',()=>new THREE.TorusGeometry(.43,.025,6,26),'#1f2430',0,ey,0,null,head);st.rotation.x=Math.PI/2;st.scale.set(1,1.1,1)}
  if(ew==='round'){[-1,1].forEach(s=>M('glr4',()=>new THREE.TorusGeometry(.082,.012,6,18),'#1f2430',s*.142,ey,ez,{metalness:.6,roughness:.3},head));M('glb5',()=>new THREE.BoxGeometry(.08,.012,.012),'#1f2430',0,ey+.02,ez+.01,null,head);[-1,1].forEach(s=>M('temple',()=>new THREE.BoxGeometry(.012,.012,.38),'#1f2430',s*.22,ey+.01,ez-.19,null,head))}
  if(ew==='square'){[-1,1].forEach(s=>{[[.18,.02,0,.06],[.18,.02,0,-.06],[.02,.12,.08,0],[.02,.12,-.08,0]].forEach(([w,hh,dx,dy])=>M(`sq${w}_${hh}`,()=>new THREE.BoxGeometry(w,hh,.02),'#16181d',s*.142+dx,ey+dy,ez,null,head))});M('glb6',()=>new THREE.BoxGeometry(.1,.02,.02),'#16181d',0,ey+.03,ez+.01,null,head)}
  if(ew==='sun'){[-1,1].forEach(s=>M('sunl2',()=>new THREE.BoxGeometry(.19,.11,.03),'#0f172a',s*.13,ey,ez,{roughness:.05,metalness:.7},head));M('sunb2',()=>new THREE.BoxGeometry(.44,.02,.03),'#0f172a',0,ey+.06,ez,null,head)}
  if(!o.noBlob){const bl=new THREE.Mesh(geo('blob',()=>new THREE.PlaneGeometry(2.4,2.4)),blobMat());bl.rotation.x=-Math.PI/2;bl.position.y=.04;g.add(bl)}
  /* ombres de contact douces (menton, entrejambe) */
  if(HI){const ao=new THREE.MeshBasicMaterial({map:blobMat().map,transparent:true,depthWrite:false,opacity:.55});const a1=new THREE.Mesh(geo('ao59',()=>new THREE.PlaneGeometry(.5,.35)),ao);a1.position.set(0,3.92,zf(3.85)+.015);body.add(a1)}
  g.updateMatrixWorld(true);
  legs.forEach((lg,i)=>{const fem=FEM?.93:1;const G=skinLimbG('leg59'+(lg.userData.add?'P':'')+(FEM?'F':''),LIMB.thigh.map(([r,y])=>[r*fem,y]),1.05,LIMB.shin,lg.userData.add?LEGB.slice(1,3).map(b=>[b[0]*.4,...b.slice(1)]):LEGB,lg.userData.add,[[.168,-.02],[.172,.08],[.178,.16]].map(([r,y])=>[r,-y]));
    const sm=new THREE.SkinnedMesh(G,skMat(lg.userData.lm));sm.position.copy(lg.position);sm.scale.set(bw,1,bw);sm.castShadow=true;body.add(sm);sm.updateMatrixWorld(true);sm.bind(new THREE.Skeleton([lg,knees[i]]))});
  arms.forEach((a,i)=>{const sl=a.userData.lm!==SKM;const fem=FEM?.9:1;const G=skinLimbG('arm59'+(sl?'S':'')+(FEM?'F':''),LIMB.uarm.map(([r,y])=>[r*fem*.95,y]),.78,LIMB.farm.map(([r,y])=>[r*fem,y]),sl?[]:FEM?ARMB2.map(b=>[b[0]*.4,...b.slice(1)]):ARMB2,sl?.028:0,[[.118,.0],[.12,.08]].map(([r,y])=>[r*fem,-y]));
    const sm=new THREE.SkinnedMesh(G,skMat(a.userData.lm));const aw=1+(bw-1)*.55;sm.position.copy(a.position);sm.rotation.copy(a.rotation);sm.scale.set(aw*.92,1,aw);sm.castShadow=true;body.add(sm);sm.updateMatrixWorld(true);sm.bind(new THREE.Skeleton([a,elbows[i]]))});
  tor.userData.keep=1;compactChar(g);const smalls=[];g.traverse(x=>{if(x.isMesh&&!x.isSkinnedMesh){if(!x.geometry.boundingSphere)x.geometry.computeBoundingSphere();const s=x.scale;const rr=x.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);if(rr<.13){x.castShadow=false;if(x.parent!==g)smalls.push(x)}}});g.scale.setScalar(.9*(o.height||1));
  body.scale.x*=.93;body.scale.z*=.93;body.scale.y*=1.045;
  return{g,body,bw,smalls,lod:0,skinM:NU?SKM:null,legs,arms,knees,elbows,hands,feet,head,lids,browG,expr:EXP,tor,faceM:fm,faceE:fm.emissive.clone(),ph:Math.random()*6,amp:0,k:Math.random()*6,blink:2+Math.random()*3};
}
/* marche plus naturelle : hanches, épaules, roulé du pied */
function swing(c,ph,amp){const s=Math.sin(ph)*amp,s2=Math.sin(ph*2);c.legs[0].rotation.x=s;c.legs[1].rotation.x=-s;c.arms[0].rotation.x=-s*.75;c.arms[1].rotation.x=s*.75;
  c.body.position.y=Math.abs(Math.sin(ph))*amp*.12-amp*.04;c.body.rotation.y=s*.12;c.body.rotation.z=Math.sin(ph)*amp*.03;
  if(c.knees){c.knees[0].rotation.x=amp*.12+Math.max(0,s)*1.35;c.knees[1].rotation.x=amp*.12+Math.max(0,-s)*1.35}
  if(c.feet){c.feet[0].rotation.x=-Math.max(0,s)*.5+Math.max(0,-s)*.25;c.feet[1].rotation.x=-Math.max(0,-s)*.5+Math.max(0,s)*.25}
  if(c.head)c.head.rotation.y=-s*.08;
  if(c.elbows&&!c.fighter){c.elbows[0].rotation.x=-.15-amp*.45-Math.max(0,s)*.4;c.elbows[1].rotation.x=-.15-amp*.45-Math.max(0,-s)*.4}}
/* vie : respiration, clignement, regard */
function charLife(c,dt,look){if(!c.lids)return;if(c.browG){const tg=(c.fighter&&T3.fight)?.2:0;c.browG.forEach(b=>{b.rotation.z+=(b.userData.s*tg-b.rotation.z)*Math.min(1,dt*4)})}c.blink-=dt;const bl=c.blink<0?Math.max(0,1-Math.abs(c.blink+.07)/.07):0;if(c.blink<-.14)c.blink=2+Math.random()*4;
  c.lids.forEach(l=>{l.rotation.x=bl*.95});const br=Math.sin(T3.t*1.7+c.k);if(c.tor){c.tor.scale.y=1+br*.012}
  if(look&&c.head){const wp=new THREE.Vector3();c.head.getWorldPosition(wp);const a=Math.atan2(look.x-wp.x,look.z-wp.z)-c.g.rotation.y;let d=Math.atan2(Math.sin(a),Math.cos(a));d=Math.max(-.9,Math.min(.9,d));c.head.rotation.y+=(d-c.head.rotation.y)*Math.min(1,dt*4)}}

function lerpAng(a,b,k){let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*k}

/* (déplacé depuis story-data.js : doit suivre la déclaration de makeChar) */
{const _mc=makeChar;makeChar=function(o){const c=_mc(o);try{armSelfFix(c)}catch(e){}return c}}
