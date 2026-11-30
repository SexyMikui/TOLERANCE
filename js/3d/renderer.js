/* =========================================================
   EXPLORATION EN 3D (Three.js)
   ========================================================= */
let T3=null,Z3=1,YAW=0;
const on3D=()=>!!(T3&&T3.active);
const MATC={},GEOC={};
function mat(c,o){const k=c+(o?JSON.stringify(o):'');if(!MATC[k])MATC[k]=new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:0,...(o||{})});return MATC[k]}
function geo(k,f){return GEOC[k]||(GEOC[k]=f())}
function boxM(w,h,d,c,x,y,z,o){const m=new THREE.Mesh(geo(`b${w}_${h}_${d}`,()=>new THREE.BoxGeometry(w,h,d)),mat(c,o));m.position.set(x,y,z);m.castShadow=!(o&&o.transparent);m.receiveShadow=true;return m}
function rbox(R,x,z,w,d,h,c,y0=0,o){const m=boxM(w,h,d,c,x+w/2,y0+h/2,z+d/2,o);m.userData.rb=[w,d];R.add(m);return m}
const tint=(c,k)=>'#'+new THREE.Color(c).lerp(new THREE.Color('#ffffff'),k).getHexString();
const shade=(c,k)=>'#'+new THREE.Color(c).lerp(new THREE.Color('#000000'),k).getHexString();
const FLOOR_TINT2={bk:'#ffffff',bourg:'#ffffff',guinguette:'#ffffff',tournoi:'#ffffff'};
const FLOOR_TINT={iut:'#c9c0b2',hall:'#c8bdb0',ru:'#d0c3ae',store:'#c6ced2',atelier:'#b9bfc8',food:'#cdbdab',theatre:'#c4b5cb',campus:'#e8e8e8'};
const INT_BG2={mrc:'#120e18',cachee:'#0b0618',bk:'#3b1d12',bourg:'#7cc8ff',guinguette:'#ffb36b',tournoi:'#1e2a4a'};
const INT_BG={iut:'#2b2350',hall:'#3b2a58',atelier:'#25324a',ru:'#4a2b2b',store:'#173a4f',food:'#2d2420',theatre:'#1e0b3a'};

/* ---------- post-traitement : bloom, étalonnage, vignette ---------- */
function gfxHigh(){const s=stS();return s.gfx?s.gfx==='hi':innerWidth>=700}
function postInit(){if(T3.pp)return T3.pp;const r=T3.r,gl2=r.capabilities.isWebGL2;const pr=r.getPixelRatio();
  const mk=(w,h,ms)=>{const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat};const t=ms&&gl2&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(w,h,o):new THREE.WebGLRenderTarget(w,h,o);t.texture.encoding=THREE.sRGBEncoding;return t};
  const W=Math.max(2,Math.round(T3.W*pr)),H=Math.max(2,Math.round(T3.H*pr));
  const pp={main:mk(W,H,true),a:mk(W>>2,H>>2),b:mk(W>>2,H>>2),W,H};
  pp.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);pp.scene=new THREE.Scene();pp.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));pp.scene.add(pp.quad);
  const V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  pp.bright=new THREE.ShaderMaterial({uniforms:{t:{value:null},th:{value:.84}},vertexShader:V,fragmentShader:'uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(max(c.r,c.g),c.b);gl_FragColor=vec4(c*smoothstep(th,th+.22,l),1.);}',depthTest:false,depthWrite:false});
  pp.blur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:V,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',depthTest:false,depthWrite:false});
  pp.comp=new THREE.ShaderMaterial({uniforms:{tC:{value:null},tB:{value:null},str:{value:.55},sat:{value:1.06},warm:{value:new THREE.Vector3(1.02,1.,.97)},vig:{value:.22}},vertexShader:V,
    fragmentShader:'uniform sampler2D tC,tB;uniform float str,sat,vig;uniform vec3 warm;varying vec2 vUv;void main(){vec3 c=texture2D(tC,vUv).rgb;vec3 b=texture2D(tB,vUv).rgb;c=c+b*str-c*b*str*.35;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat)*warm;c=(c-.5)*1.04+.5;float v=smoothstep(.85,.25,length((vUv-.5)*vec2(1.1,1.)));c*=mix(1.-vig,1.,v);gl_FragColor=vec4(clamp(c,0.,1.),1.);}',depthTest:false,depthWrite:false});
  return T3.pp=pp}
function postResize(){if(!T3||!T3.pp)return;const pr=T3.r.getPixelRatio(),W=Math.max(2,Math.round(T3.W*pr)),H=Math.max(2,Math.round(T3.H*pr));const pp=T3.pp;if(pp.W===W&&pp.H===H)return;pp.W=W;pp.H=H;pp.main.setSize(W,H);pp.a.setSize(W>>2,H>>2);pp.b.setSize(W>>2,H>>2)}
function render3D(){const r=T3.r;if(!gfxHigh()){r.setRenderTarget(null);r.render(T3.scene,T3.cam);return}
  const pp=postInit();postResize();const night=T3.tod==='night',dusk=T3.tod==='dusk';
  r.setRenderTarget(pp.main);r.render(T3.scene,T3.cam);
  const pass=(m,tgt)=>{pp.quad.material=m;r.setRenderTarget(tgt);r.render(pp.scene,pp.cam)};
  pp.bright.uniforms.t.value=pp.main.texture;pp.bright.uniforms.th.value=night?.42:dusk?.6:.78;pass(pp.bright,pp.a);
  for(let i=0;i<2;i++){pp.blur.uniforms.t.value=pp.a.texture;pp.blur.uniforms.d.value.set((1.4+i)/(pp.W>>2),0);pass(pp.blur,pp.b);pp.blur.uniforms.t.value=pp.b.texture;pp.blur.uniforms.d.value.set(0,(1.4+i)/(pp.H>>2));pass(pp.blur,pp.a)}
  const u=pp.comp.uniforms;u.tC.value=pp.main.texture;u.tB.value=pp.a.texture;u.str.value=night?.42:dusk?.35:(T3.fight?.28:ST&&ST.map==='mrc'?.3:T3.out?.3:.26);u.vig.value=T3.fight?.34:.22;u.warm.value.set(dusk?1.06:1.02,1,night?1.04:.97);u.sat.value=night?.95:T3.out?.96:1.0;
  pass(pp.comp,null)}
function cycleGfx(){const s=stS();s.gfx=gfxHigh()?'lo':'hi';save();if(T3&&T3.r){T3.r.setPixelRatio(Math.min(devicePixelRatio||1,gfxHigh()?1.5:1));if(typeof resize3D==='function')resize3D()}toast(s.gfx==='hi'?'Graphismes : haute qualité (lumières, bloom)':'Graphismes : rapide (économie de batterie)');const b=$('#sGfx');if(b)b.textContent=s.gfx==='hi'?'✨':'⚡'}

function init3D(){
  if(T3)return true;
  if(typeof THREE==='undefined'||stS().v2d)return false;
  let r;try{r=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});if(!r.getContext())return false}catch(e){return false}
  r.setPixelRatio(Math.min(devicePixelRatio||1,gfxHigh()?1.5:1));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.physicallyCorrectLights=false;
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(38,1,.5,900);
  const hemi=new THREE.HemisphereLight(0xe6f4ff,0xa88462,.62);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff1dc,1.05);sun.castShadow=true;const SM=2048;sun.shadow.mapSize.set(SM,SM);sun.shadow.radius=3;sun.shadow.bias=-.0006;scene.add(sun);scene.add(sun.target);const fill=new THREE.DirectionalLight(0xa8c8ff,.3);fill.position.set(60,50,-80);scene.add(fill);
  const root=new THREE.Group();scene.add(root);
  r.domElement.className='c3d';
  const tg=new THREE.Mesh(new THREE.RingGeometry(.9,1.3,28),new THREE.MeshBasicMaterial({color:0xf26b1d,transparent:true,opacity:0,depthWrite:false}));tg.rotation.x=-Math.PI/2;scene.add(tg);
  scene.add(hemi);
  T3={r,scene,cam,sun,hemi,root,tg,ray:new THREE.Raycaster(),chars:{},labels:[],labEls:[],tex:{},map:null,t:0,active:false,solids:[],plats:[],exits:[],look:new THREE.Vector3(),v:new THREE.Vector3(),W:1,H:1};
  return true;
}
const TOD={
 day:{sky:['#3b78bd','#9fc2e2','#dce6ee'],ground:'#5f8341',fog:'#c3d2de',hemi:[0xd5e2ee,0x5a4a38,.24],sun:[0xfff3e4,1.0],sunPos:[-40,95,55],env:.9,lamp:.15,win:0,label:'☀️'},
 dusk:{sky:['#2b2f6b','#e0835a','#f6c99b'],ground:'#4f6c37',fog:'#d9a283',hemi:[0xffc3a0,0x4a3b55,.28],sun:[0xff9a5a,1.15],sunPos:[-90,30,40],env:.7,lamp:.6,win:.06,label:'🌇'},
 night:{sky:['#05081a','#14204a','#2a3a6e'],ground:'#233822',fog:'#16224a',hemi:[0x5068a8,0x15182a,.2],sun:[0x9fb6ff,.3],sunPos:[30,80,-40],env:.35,lamp:1.1,win:.1,label:'🌙'}};
function todKey(){const o=stS().tod||'auto';if(o!=='auto')return o;const h=new Date().getHours();return h>=8&&h<17?'day':(h>=17&&h<20)||(h>=6&&h<8)?'dusk':'night'}
function skyCanvas(c3){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,c3[0]);gr.addColorStop(.48,c3[1]);gr.addColorStop(.52,c3[2]);gr.addColorStop(1,'#6b5b4b');g.fillStyle=gr;g.fillRect(0,0,512,256);return c}
function envFor(k){const key='env:'+k;if(T3.tex[key])return T3.tex[key];const sc=skyCanvas(TOD[k].sky);{const g=sc.getContext('2d');g.fillStyle='rgba(0,0,0,.58)';g.fillRect(0,0,sc.width,sc.height)}const t=new THREE.CanvasTexture(sc);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;
  const pm=new THREE.PMREMGenerator(T3.r);const e=pm.fromEquirectangular(t).texture;pm.dispose();return T3.tex[key]=e}
function nightWinTex(){const k='nwin';if(T3.tex[k])return T3.tex[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,256,256);
  g.fillStyle='#ffd27a';g.fillRect(34,50,88,76);g.fillRect(134,136,88,72);g.fillStyle='#ffe7b0';g.fillRect(134,50,88,76);const t=mkTex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return T3.tex[k]=t}
function applyTOD(outdoor){
  const k=outdoor?todKey():'day',P=TOD[k];T3.tod=k;
  T3.hemi.color.set(P.hemi[0]);T3.hemi.groundColor.set(P.hemi[1]);T3.hemi.intensity=outdoor?P.hemi[2]:.3;T3.sun.color.set(P.sun[0]);T3.sun.intensity=outdoor?P.sun[1]:.68;T3.r.toneMappingExposure=outdoor?(k==='day'?.86:k==='dusk'?.85:.82):(ST&&ST.map==='mrc'?1:.84);if(ST&&ST.map==='mrc'){T3.sun.intensity=.2;T3.hemi.intensity=.15}
  T3.scene.environment=ST&&ST.map==='mrc'?envFor('night'):envFor(outdoor?k:'day');
  const wet=outdoor&&rainNow();if(wet){T3.sun.intensity*=.4;T3.hemi.intensity*=1.15}
  if(outdoor){T3.sunOff=P.sunPos;const fc=wet?new THREE.Color(P.fog).lerp(new THREE.Color('#7d8794'),.6):new THREE.Color(P.fog);T3.scene.background=fc;{const big=T3.map==='campus'||T3.map==='bouffay'?1.75:1;T3.scene.fog=new THREE.Fog(fc,(wet?35:70)*big,(wet?170:280)*big)}if(T3.ground)T3.ground.material.color.set(P.ground);if(T3.dome){T3.dome.material.map=new THREE.CanvasTexture(skyCanvas(P.sky));T3.dome.material.needsUpdate=true}}
  (T3.lampHeads||[]).forEach(h=>h.material.emissiveIntensity=P.lamp);(T3.lampLights||[]).forEach(l=>l.intensity=outdoor&&k!=='day'?(k==='night'?.55:.25):0);
  (T3.bmats||[]).forEach(mm=>{mm.emissive.set('#ffcf7a');mm.emissiveIntensity=P.win;mm.needsUpdate=true});
  const b=$('#sTod');if(b)b.textContent=(stS().tod||'auto')==='auto'?P.label+' auto':P.label;const gb=$('#sGfx');if(gb)gb.textContent=gfxHigh()?'✨':'⚡';
}
function cycleTOD(){const s=stS();const o=['auto','day','dusk','night'];s.tod=o[(o.indexOf(s.tod||'auto')+1)%4];save();if(T3)applyTOD(['campus','bourg','guinguette'].includes(ST.map));toast({auto:'Heure réelle',day:'Jour',dusk:'Coucher de soleil',night:'Nuit'}[s.tod])}
let GCOL=null;
function grassFor(R,tex,W,H){if(!GCOL)GCOL=['#55703c','#5f7a44','#6c844c','#4e6838','#768a55'].map(c=>new THREE.Color(c));const img=tex.image;if(!img||!img.getContext)return;const g=img.getContext('2d');const cw=img.width,ch=img.height;let data;try{data=g.getImageData(0,0,cw,ch).data}catch(e){return}
  if(ST.map==='campus'){let t=0;for(let i=0;i<4000&&t<70;i++){const x=Math.random()*W,z=Math.random()*H;const o=(Math.floor(z/H*ch)*cw+Math.floor(x/W*cw))*4;const r=data[o],gg=data[o+1],b=data[o+2];
    if(gg>r+18&&gg>b+30&&!hit3(x,z)&&!T3.solids.some(s=>x>s[0]-4&&x<s[0]+s[2]+4&&z>s[1]-4&&z<s[1]+s[3]+4)&&Math.hypot(x-ST.x,z-ST.y)>6){tree(R,x,z,.7+Math.random()*.5);T3.solids.push([x-.5,z-.5,1,1]);t++}}}
  const N=(innerWidth<700?1600:3200)*(W*H>12000?2:1);const blade=new THREE.InstancedMesh(new THREE.ConeGeometry(.11,.55,3),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1}),N);
  const fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,6,4),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8}),300);
  const d=new THREE.Object3D();let n=0,f=0;const cols=['#f472b6','#facc15','#ffffff','#a78bfa'];
  for(let i=0;i<N*3&&n<N;i++){const x=Math.random()*W,z=Math.random()*H;const px=Math.floor(x/W*cw),pz=Math.floor(z/H*ch);const o=(pz*cw+px)*4;const r=data[o],gg=data[o+1],b=data[o+2];
    if(gg>r+12&&gg>b+18){d.position.set(x,.2,z);d.rotation.set((Math.random()-.5)*.4,Math.random()*3,(Math.random()-.5)*.4);const s=.7+Math.random()*.8;d.scale.set(s,s,s);d.updateMatrix();blade.setMatrixAt(n,d.matrix);blade.setColorAt(n++,GCOL[(Math.random()*GCOL.length)|0]);
      if(f<300&&Math.random()<.025){d.position.y=.35;d.updateMatrix();fl.setMatrixAt(f,d.matrix);fl.setColorAt(f,new THREE.Color(cols[f%4]));f++}}}
  blade.count=n;fl.count=f;blade.instanceMatrix.needsUpdate=true;if(blade.instanceColor)blade.instanceColor.needsUpdate=true;fl.instanceMatrix.needsUpdate=true;if(fl.instanceColor)fl.instanceColor.needsUpdate=true;R.add(blade);R.add(fl)}
function clouds(R,W,H){T3.clouds=[];for(let i=0;i<9;i++){const g=new THREE.Group();for(let j=0;j<5;j++){const s=new THREE.Mesh(geo('cloud',()=>new THREE.SphereGeometry(4,10,8)),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.92}));s.position.set(j*4-8,Math.random()*2,(Math.random()-.5)*5);s.scale.set(1+Math.random(),.6+Math.random()*.4,1);g.add(s)}
  g.position.set(Math.random()*W*1.8-W*.4,55+Math.random()*15,Math.random()*H*1.8-H*.6);R.add(g);T3.clouds.push(g)}}
function hit3c(x,y){return T3.solids.some(s=>x>s[0]&&x<s[0]+s[2]&&y>s[1]&&y<s[1]+s[3])}
function autoSolids(R,c0){const B=new THREE.Box3(),skip=new Set([T3.floor,T3.ground,T3.dome,...(T3.clouds||[]),...((T3.traffic||[]).map(t=>t.g))]);let n=0;
  for(let i=c0;i<R.children.length;i++){const o=R.children[i];if(skip.has(o)||o.isLight||o.isInstancedMesh||o.isPoints||o.isLine||o.isSprite||o.userData.noSolid)continue;
    if(o.isMesh){const mt=o.material;if(mt&&mt.transparent&&mt.opacity<.5)continue;const gt=o.geometry&&o.geometry.type;if(gt==='PlaneGeometry'||gt==='RingGeometry'||gt==='CircleGeometry')continue}
    B.setFromObject(o);if(B.isEmpty())continue;const h=B.max.y-B.min.y,w=B.max.x-B.min.x,d=B.max.z-B.min.z;
    if(B.min.y>1.3||h<.75||w*d>2500||w>120||d>120)continue;if(!o.isMesh&&w*d>45)continue;if(h<1.8&&w*d>60)continue;const cx=(B.min.x+B.max.x)/2,cz=(B.min.z+B.max.z)/2;if(hit3c(cx,cz))continue;
    if((T3.plats||[]).some(q=>cx>q[0]&&cx<q[0]+q[2]&&cz>q[1]&&cz<q[1]+q[3]))continue;
    const sh=Math.min(w,d)>3?.12:0;const S=[B.min.x+sh,B.min.z+sh,Math.max(.25,w-2*sh),Math.max(.25,d-2*sh)];
    const M=MAP(),keep=[M.start,...(M.exits||[]).map(e=>({x:e.x,y:e.y}))].filter(Boolean);if(keep.some(k=>k.x>S[0]-2.2&&k.x<S[0]+S[2]+2.2&&k.y>S[1]-2.2&&k.y<S[1]+S[3]+2.2))continue;
    T3.solids.push(S);n++}
  T3.autoN=n;return n}
const NOWANDER=new Set(['cashier','cafet','book','refmrc','arbitre','serveur','crepier','boul','regie','sono','ru','crous1','crous2','crous3','sec1','sec2','sec3','storeA','storeB','storeC','table','pupitre','gift','booster','musicien','metro','bellotti','5axes','fraiseuse','imp3d']);
function npcBlockX(x,y,me){for(const k in T3.chars){const c=T3.chars[k];if(!c||c===me||c.mach||!c.g||!c.g.visible)continue;const p=c.g.position;if((p.x-x)*(p.x-x)+(p.z-y)*(p.z-y)<1.4)return true}return Math.hypot(x-ST.x,y-ST.y)<1.6}
function npcP(n){const c=on3D()&&T3&&T3.chars&&T3.chars[n.id];if(c&&c.g&&!c.mach){const w=charWP(c);return{x:w.x,y:w.z}}return{x:n.x,y:n.y}}
function npcBlock(x,y){if(!T3||!T3.chars)return false;for(const k in T3.chars){const c=T3.chars[k];if(!c||c.mach||!c.g||!c.g.visible)continue;const p=c.g.position;if((p.x-x)*(p.x-x)+(p.z-y)*(p.z-y)<1.15)return true}return false}
function hit3(x,y){return T3.solids.some(s=>x>s[0]-.6&&x<s[0]+s[2]+.6&&y>s[1]-.6&&y<s[1]+s[3]+.6)}
function heightAt(x,z){let h=0;if(T3)for(const p of T3.plats)if(x>=p[0]&&x<=p[0]+p[2]&&z>=p[1]&&z<=p[1]+p[3])h=Math.max(h,p[4]);return h}

/* ---------- textures depuis le SVG ---------- */
let ART_CSS=null;
function artCss(){if(ART_CSS!=null)return ART_CSS;let s='';for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r.selectorText&&r.selectorText.startsWith('.art'))s+=r.cssText+'\n'}return ART_CSS=s}
function svgCanvas(str,pw,ph,cb){const url=URL.createObjectURL(new Blob([str],{type:'image/svg+xml'}));const im=new Image();
  im.onload=()=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;c.getContext('2d').drawImage(im,0,0,pw,ph);URL.revokeObjectURL(url);cb(c)};im.onerror=()=>URL.revokeObjectURL(url);im.src=url}
function mkTex(c){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
const FLOOR_DEFS=`<defs><pattern id="tiles" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#efece4"/><path d="M4 0H0V4" fill="none" stroke="#e2ded3" stroke-width=".15"/></pattern><pattern id="tiles2" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#fbfaf6"/><path d="M3 0H0V3" fill="none" stroke="#ece8de" stroke-width=".12"/></pattern></defs>`;
function floorTex(id,W,H,cb){const k='f:'+id;if(T3.tex[k])return cb(T3.tex[k]);const pw=W>100?3600:2048,ph=Math.round(pw*H/W);
  svgCanvas(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${pw}" height="${ph}" preserveAspectRatio="none">${FLOOR_DEFS}${MAPS[id].svg()}</svg>`,pw,ph,c=>{grain(c,id==='campus'||id==='bourg'||id==='guinguette'?.22:.1);T3.tex[k]=mkTex(c);cb(T3.tex[k])})}
let NOISE=null;
function noiseCanvas(){if(NOISE)return NOISE;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);
  for(let i=0;i<d.data.length;i+=4){const v=120+Math.random()*135;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);
  for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.08})`;g.beginPath();g.arc(Math.random()*256,Math.random()*256,Math.random()*6+1,0,7);g.fill()}return NOISE=c}
function grain(c,a){const g=c.getContext('2d');g.save();g.globalAlpha=a;g.globalCompositeOperation='multiply';const pat=g.createPattern(noiseCanvas(),'repeat');g.fillStyle=pat;g.fillRect(0,0,c.width,c.height);g.restore()}
function facadeTex(wall,glass,acc,floorH){const k='fa:'+wall+glass+acc;if(T3.tex[k])return T3.tex[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle=wall;g.fillRect(0,0,256,256);grain(c,.25);
  g.fillStyle=acc;g.fillRect(0,0,256,14);
  const gr=g.createLinearGradient(0,40,0,220);gr.addColorStop(0,'#cfeaff');gr.addColorStop(.45,glass);gr.addColorStop(1,'#1e3a5f');g.fillStyle=gr;g.fillRect(28,44,200,170);
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(28,44);g.lineTo(120,44);g.lineTo(60,214);g.lineTo(28,214);g.fill();
  g.strokeStyle='#334155';g.lineWidth=7;g.strokeRect(28,44,200,170);g.lineWidth=5;g.beginPath();g.moveTo(128,44);g.lineTo(128,214);g.moveTo(28,130);g.lineTo(228,130);g.stroke();
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(22,214,212,9);
  const t=mkTex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return T3.tex[k]=t}
function facadeTex2(st,wall,glass,acc){const k='f2:'+st+wall+glass+acc;if(T3.tex[k])return T3.tex[k];
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const n=document.createElement('canvas');n.width=n.height=256;const gn=n.getContext('2d');gn.fillStyle='#000';gn.fillRect(0,0,256,256);
  const sh=(col,a)=>{const C=new THREE.Color(col);C.offsetHSL(0,0,a);return '#'+C.getHexString()};let rs=7;const rnd=()=>(rs=(rs*9301+49297)%233280)/233280;
  glass='#'+new THREE.Color(glass).lerp(new THREE.Color('#7d8b90'),.45).getHexString();const win=(x,y,w,h,frame,fw=6,div=0)=>{const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#cfdbe0');gr.addColorStop(.4,glass);gr.addColorStop(1,sh(glass,-.2));g.fillStyle=gr;g.fillRect(x,y,w,h);
    g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.45,y);g.lineTo(x+w*.15,y+h);g.lineTo(x,y+h);g.fill();
    g.strokeStyle=frame;g.lineWidth=fw;g.strokeRect(x+fw/2,y+fw/2,w-fw,h-fw);if(div){g.lineWidth=fw*.7;g.beginPath();for(let i=1;i<div;i++){g.moveTo(x+w*i/div,y);g.lineTo(x+w*i/div,y+h)}g.stroke()}
    const v=rnd();gn.fillStyle=v<.35?'#0b0b0b':v<.7?'#ffcf87':'#fff1c9';gn.fillRect(x+fw,y+fw,w-2*fw,h-2*fw)};
  g.fillStyle=wall;g.fillRect(0,0,256,256);
  if(st==='brick'){for(let r=0;r<16;r++)for(let i=-1;i<7;i++){g.fillStyle=sh(wall,(rnd()-.5)*.12);g.fillRect(i*42+(r%2)*21+2,r*16+2,39,13)}g.fillStyle='#e7e1d6';g.fillRect(58,30,140,12);g.fillRect(52,206,152,10);win(66,44,124,160,'#f5f5f4',7,2)}
  else if(st==='stone'){for(let r=0;r<8;r++)for(let i=-1;i<5;i++){g.fillStyle=sh(wall,(rnd()-.5)*.06);g.fillRect(i*64+(r%2)*32+1.5,r*32+1.5,61,29)}
    g.fillStyle='#64748b';g.fillRect(56,40,22,178);g.fillRect(178,40,22,178);win(84,36,88,184,'#f8fafc',6,2);g.fillStyle='#d6cdb8';g.fillRect(78,218,100,10)}
  else if(st==='wood'){for(let i=0;i<16;i++){g.fillStyle=sh(wall,(rnd()-.5)*.14);g.fillRect(i*16,0,14,256);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(i*16+14,0,2,256)}win(56,52,144,144,'#262626',11,1)}
  else if(st==='cladding'){for(let y=0;y<256;y+=14){g.fillStyle=sh(wall,.06);g.fillRect(0,y,256,6);g.fillStyle=sh(wall,-.07);g.fillRect(0,y+11,256,3)}win(0,16,256,58,'#334155',8,4);g.fillStyle=acc;g.fillRect(0,0,256,10)}
  else if(st==='curtain'){win(0,0,256,196,'#1f2937',6,4);g.fillStyle='#1e293b';g.fillRect(0,196,256,60);g.fillStyle=sh(glass,-.15);g.fillRect(0,200,256,4);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,206,256,4)}
  else if(st==='shop'){g.fillStyle=sh(wall,-.04);g.fillRect(0,0,256,120);win(0,150,256,106,'#111827',8,3);g.fillStyle=acc;g.fillRect(0,124,256,24);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,124,256,3)}
  else if(st==='concrete'){for(let r=0;r<4;r++)for(let i=0;i<2;i++){g.fillStyle=sh(wall,(rnd()-.5)*.05);g.fillRect(i*128+2,r*64+2,124,60)}g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,92,256,6);g.fillStyle=acc;g.fillRect(0,0,256,6)}
  else if(st==='metal'){for(let i=0;i<32;i++){g.fillStyle=i%2?sh(wall,.05):sh(wall,-.03);g.fillRect(i*8,0,8,256)}win(0,72,256,96,'#111827',6,4);g.fillStyle=sh(wall,.12);g.fillRect(0,168,256,4)}
  else if(st==='housing'){g.fillStyle=sh(acc,.25);g.fillRect(168,40,72,168);for(let i=0;i<5;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(168+i*15,40,2,168)}win(24,40,128,140,'#e5e7eb',7,2);
    g.fillStyle='rgba(180,210,230,.45)';g.fillRect(16,156,144,46);g.fillStyle='#f8fafc';g.fillRect(14,154,148,5);g.fillRect(14,200,148,4)}
  else{g.fillStyle=sh(wall,-.03);g.fillRect(0,0,256,40);win(0,64,256,128,'#1f2937',7,2);g.fillStyle=sh(wall,-.12);g.fillRect(0,192,256,8);g.fillStyle=acc;g.fillRect(0,0,256,8)}
  grain(c,.12);const t=mkTex(c),tn=mkTex(n);[t,tn].forEach(x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping});return T3.tex[k]={day:t,night:tn}}
function roofTex(){const k='roof';if(T3.tex[k])return T3.tex[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#8b8f96';g.fillRect(0,0,128,128);grain(c,.6);const t=mkTex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return T3.tex[k]=t}
function bldg(R,x,z,w,d,h,wall,glass,acc,opt={}){if(T3._cs){x*=CS;z*=CS;w*=CS;d*=CS}const _n0=R.children.length,_s0=T3.solids.length,lift=opt.lift||0;
  const st=opt.st||'ribbon',fH=st==='cladding'||st==='shop'?h:st==='concrete'?h/2:8.2,bay=5.2;const F2=facadeTex2(st,wall,glass,acc);
  const side=(len)=>{const t=F2.day.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(len/bay)),Math.max(1,Math.round(h/fH)));const nt=F2.night.clone();nt.needsUpdate=true;nt.repeat.copy(t.repeat);const mm=new THREE.MeshStandardMaterial({map:t,roughness:st==='curtain'?.35:.8,metalness:st==='curtain'?.12:.03,emissiveMap:nt,emissive:'#000000'});T3.bmats.push(mm);return mm};
  const rt=roofTex().clone();rt.needsUpdate=true;rt.repeat.set(w/6,d/6);const roof=new THREE.MeshStandardMaterial({map:rt,roughness:1});
  const mats=[side(d),side(d),roof,roof,side(w),side(w)];
  const m=new THREE.Mesh(geo(`bl${w}_${h}_${d}`,()=>new THREE.BoxGeometry(w,h,d)),mats);m.position.set(x+w/2,lift+h/2,z+d/2);m.castShadow=true;m.receiveShadow=true;R.add(m);if(!lift)T3.solids.push([x,z,w,d]);occ(m);
  const pc=acc;[[x-.25,z-.25,w+.5,.5],[x-.25,z+d-.25,w+.5,.5],[x-.25,z-.25,.5,d+.5],[x+w-.25,z-.25,.5,d+.5]].forEach(([a,b,c2,e])=>occ(rbox(R,a,b,c2,e,.9,pc,h)));
  if(!lift){const pl=boxM(w+.35,1.1,d+.35,st==='stone'?'#b8ad97':'#57534e',x+w/2,.55,z+d/2);pl.receiveShadow=true;R.add(pl)}
  if(!opt.noHvac)[[.25,.3],[.6,.55]].forEach(([u,v],i)=>{const bx=boxM(2.2,1.2,1.6,'#cbd5e1',x+w*u,lift+h+.6,z+d*v);R.add(bx);occ(bx)});
  if(lift)R.children.slice(_n0).forEach(o=>{if(o!==m&&o.userData.rb)o.position.y+=lift});
  for(let i=_n0;i<R.children.length;i++)R.children[i].userData.ws=1;for(let i=_s0;i<T3.solids.length;i++)T3.solids[i].ws=1;
  return m}
function lamp(R,x,z){const LG=new THREE.Group();LG.scale.set(1,1.4,1);LG.position.set(x,0,z);R.add(LG);const R0=R;R=LG;x=0;z=0;const p=new THREE.Mesh(geo('lampP',()=>new THREE.CylinderGeometry(.12,.16,6,8)),mat('#475569',{metalness:.6,roughness:.4}));p.position.set(x,3,z);p.castShadow=true;R.add(p);
  R.add(boxM(1.4,.15,.25,'#475569',x+.6,6,z));const hd=new THREE.Mesh(geo('lampH',()=>new THREE.BoxGeometry(.9,.25,.5)),new THREE.MeshStandardMaterial({color:'#fff7d6',emissive:'#ffe9a8',emissiveIntensity:.9}));hd.position.set(x+1.1,5.85,z);R.add(hd);T3.lampHeads.push(hd);
  if(T3.lampLights.length<6&&T3.lampHeads.length%2){const L=new THREE.PointLight(0xffd59a,0,26,2);L.position.set(LG.position.x+1.1,7.4,LG.position.z);R0.add(L);T3.lampLights.push(L)}}
function bench(R,x,z,r=0){const g=new THREE.Group();g.add(boxM(3,.2,1,'#a16207',0,.8,0));g.add(boxM(3,.8,.15,'#a16207',0,1.3,-.45));[-1.2,1.2].forEach(a=>g.add(boxM(.15,.8,.9,'#374151',a,.4,0)));g.position.set(x,0,z);g.rotation.y=r;R.add(g)}
function tree2(R,x,z,s=1){const tr=new THREE.Mesh(geo('trunk2',()=>new THREE.CylinderGeometry(.25,.4,3,7)),mat('#6b4423'));tr.position.set(x,1.5*s,z);tr.scale.setScalar(s);tr.castShadow=true;R.add(tr);
  const cols=['#4a7a34','#5b8a3c','#3f6e2f','#6b8f44'];for(let i=0;i<3;i++){const f=new THREE.Mesh(geo('foli',()=>new THREE.IcosahedronGeometry(1.6,1)),new THREE.MeshStandardMaterial({color:cols[(i+Math.floor(x*3+z))%4],roughness:.9,flatShading:true}));
    f.position.set(x+(i-1)*.9*s,(3.6+(i%2)*.7)*s,z+((i*7)%3-1)*.6*s);f.scale.setScalar(s*(1-.15*(i%2)));f.castShadow=true;R.add(f);regFol(f)}}
function bus(R,x,z,rot){const g=new THREE.Group();g.add(boxM(10,3,2.6,'#16a34a',0,1.9,0,{roughness:.4,metalness:.2}));g.add(boxM(9.6,1.1,2.64,'#0f172a',.1,2.5,0,{roughness:.15,metalness:.5}));g.add(boxM(.1,1.6,2.2,'#0f172a',5.02,2.4,0));
  [-3.2,3.2].forEach(a=>[-1.2,1.2].forEach(b=>{const w=new THREE.Mesh(geo('bwh',()=>new THREE.CylinderGeometry(.55,.55,.4,14)),mat('#111827'));w.rotation.x=Math.PI/2;w.position.set(a,.55,b);g.add(w)}));
  g.children.forEach(c=>{c.castShadow=true});g.position.set(x,0,z);g.rotation.y=rot;R.add(g)}
function bez(t,p){const u=1-t;return[u*u*u*p[0][0]+3*u*u*t*p[1][0]+3*u*t*t*p[2][0]+t*t*t*p[3][0],u*u*u*p[0][1]+3*u*u*t*p[1][1]+3*u*t*t*p[2][1]+t*t*t*p[3][1]]}

function artTex(cid,cb){const k='a:'+cid;if(T3.tex[k])return cb(T3.tex[k]);const col=FAM[CARDS[cid].f].c;
  const s=artSVG(cid).replace('<svg class="art"',`<svg xmlns="http://www.w3.org/2000/svg" class="art" width="480" height="264" style="--fc:${col}"`).replace('preserveAspectRatio="xMidYMid meet">',`preserveAspectRatio="xMidYMid meet"><style>${artCss()}</style><rect width="120" height="66" rx="6" fill="${tint(col,.86)}"/>`);
  svgCanvas(s,480,264,c=>{T3.tex[k]=mkTex(c);cb(T3.tex[k])})}
function standee(R,cid,x,z,w,y0=0){
  const g=new THREE.Group();const h=w*66/120,col=FAM[CARDS[cid].f].c;
  const fr=boxM(w+.5,h+.5,.35,col,0,h/2+.9,-.2);g.add(fr);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0xffffff}));pl.position.set(0,h/2+.9,.0);g.add(pl);
  [-1,1].forEach(s=>g.add(boxM(.3,1,.3,shade(col,.3),s*w*.35,.5,-.2)));
  artTex(cid,t=>{pl.material.map=t;pl.material.needsUpdate=true});
  g.position.set(x,y0,z);g.rotation.x=-.5;R.add(g);return g;
}

