/* =====================================================================
   OPTIMISATION 3D
   1. Fusion des décors immobiles : une fois un lieu construit, tous les
      maillages qui ne bougent pas et partagent le même matériau sont
      regroupés (par zone de 48 × 48) en un seul maillage. Des centaines
      d'appels de dessin deviennent quelques dizaines.
      Les collisions sont calculées AVANT la fusion (T3.solids), elles
      ne changent donc pas.
   2. Qualité automatique : sur une petite machine, le mode « Rapide »
      est choisi d'office et les ombres sont allégées.
   ===================================================================== */
(function(){
if(typeof THREE==='undefined')return;

/* ---------- qualité automatique ---------- */
const weakDevice=()=>{const c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||8;return c<=4||m<=4};
const _gh=gfxHigh;
gfxHigh=function(){const s=stS();if(s.gfx)return s.gfx==='hi';return _gh()&&!weakDevice()};

const _i3=init3D;
init3D=function(){const first=!T3;const r=_i3.apply(this,arguments);
  if(r&&first&&T3&&T3.sun){
    if(!gfxHigh()){T3.sun.shadow.mapSize.set(1024,1024);T3.r.shadowMap.type=THREE.PCFShadowMap}
    T3.sun.shadow.autoUpdate=true;
  }
  return r};

/* ---------- fusion des maillages statiques ---------- */
const OPT=window.OPT3D={merged:0,before:0,after:0,on:true};
const SAFE_UD=new Set(['noSolid','rb','own','_m0']);
const DEFAULT_OBR=THREE.Object3D.prototype.onBeforeRender;

function excludedRoots(){
  const ex=new Set();
  const add=v=>{if(v&&v.isObject3D)ex.add(v);else if(v&&v.g&&v.g.isObject3D)ex.add(v.g)};
  for(const k in T3){if(['root','scene','cam','r','sun','hemi','floor'].includes(k))continue;const v=T3[k];
    if(!v||typeof v!=='object')continue;
    if(v.isObject3D){ex.add(v);continue}
    if(Array.isArray(v))v.forEach(x=>{add(x);if(x&&typeof x==='object'&&!x.isObject3D)Object.values(x).forEach(add)});
    else Object.values(v).forEach(x=>{add(x);if(x&&typeof x==='object'&&!x.isObject3D&&!Array.isArray(x))Object.values(x).forEach(add)});
  }
  try{if(typeof NET!=='undefined'&&NET.rem)Object.values(NET.rem).forEach(R=>R&&R.c&&add(R.c.g))}catch(e){}
  return ex;
}

function candidates(){
  const ex=excludedRoots(),R=T3.root,out=[];
  R.updateMatrixWorld(true);
  const walk=(o,ok)=>{
    if(ex.has(o)||!o.visible||o.userData.npc||o.isSprite||o.isPoints||o.isLine||o.isLight||o.isInstancedMesh||o.isSkinnedMesh)return;
    if(o.isMesh&&ok){
      const m=o.material,g=o.geometry;
      const udOk=Object.keys(o.userData).every(k=>SAFE_UD.has(k));
      if(udOk&&!o.name&&m&&!Array.isArray(m)&&!m.transparent&&g&&g.isBufferGeometry&&g.attributes.position&&Object.values(g.attributes).every(a=>a.array instanceof Float32Array&&!a.normalized&&!a.isInterleavedBufferAttribute)&&!Object.keys(g.morphAttributes||{}).length&&o.onBeforeRender===DEFAULT_OBR&&!o.children.length)
        out.push(o);
    }
    for(const c of o.children)walk(c,ok&&!(c!==o&&c.userData&&c.userData.npc));
  };
  for(const c of R.children)walk(c,true);
  return out;
}

/* deux matériaux aux réglages identiques sont traités comme un seul */
let PROTECT=new Set();
function protectedMats(){const P=new Set();const seen=new Set();
  const visit=(v,d)=>{if(!v||typeof v!=='object'||seen.has(v)||d>3)return;seen.add(v);
    if(v.isMaterial){P.add(v.uuid);return}if(v.isObject3D){v.traverse(x=>{if(x.material)(Array.isArray(x.material)?x.material:[x.material]).forEach(mm=>P.add(mm.uuid))});return}if(v.isTexture||v.isBufferGeometry)return;
    (Array.isArray(v)?v:Object.values(v)).forEach(x=>visit(x,d+1))};
  for(const k in T3){if(['root','scene','cam','r','tex','chars','floor','ground','dome'].includes(k))continue;visit(T3[k],0)}
  return P}
const tu=t=>t?t.uuid:'';
function matKey(m){if(PROTECT.has(m.uuid))return m.uuid;
  const c=x=>x&&x.isColor?x.getHexString():'';
  return [m.type,c(m.color),c(m.emissive),m.emissiveIntensity,m.roughness,m.metalness,tu(m.map),tu(m.emissiveMap),tu(m.normalMap),tu(m.roughnessMap),tu(m.bumpMap),tu(m.alphaMap),tu(m.aoMap),m.side,m.flatShading,m.vertexColors,m.opacity,m.alphaTest,m.envMapIntensity,m.fog,m.depthWrite,m.depthTest,m.polygonOffset,m.polygonOffsetFactor,m.toneMapped,m.wireframe,m.dithering].join('|')}
function sig(o){const g=o.geometry,a=Object.keys(g.attributes).sort().map(k=>k+g.attributes[k].itemSize).join(',');
  const p=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);const cell=Math.floor(p.x/48)+'_'+Math.floor(p.z/48);
  return matKey(o.material)+'|'+a+'|'+(o.castShadow?1:0)+(o.receiveShadow?1:0)+'|'+o.renderOrder+'|'+cell}

function mergeGroup(list){
  const inv=new THREE.Matrix4().copy(T3.root.matrixWorld).invert();
  const parts=list.map(o=>{let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
    /* un miroir (échelle négative) inverse l'ordre des sommets : on le remet dans le bon sens */
    if(o.matrixWorld.determinant()<0){const pos=g.attributes.position;for(const k in g.attributes){const at=g.attributes[k],s=at.itemSize,arr=at.array;for(let i=0;i<pos.count;i+=3){for(let j=0;j<s;j++){const t=arr[(i+1)*s+j];arr[(i+1)*s+j]=arr[(i+2)*s+j];arr[(i+2)*s+j]=t}}}}
    return g});
  const names=Object.keys(parts[0].attributes);let total=0;parts.forEach(p=>total+=p.attributes.position.count);
  const out=new THREE.BufferGeometry();
  for(const n of names){const sz=parts[0].attributes[n].itemSize;const arr=new Float32Array(total*sz);let off=0;
    for(const p of parts){const a=p.attributes[n];arr.set(a.array.length===a.count*sz?a.array:Float32Array.from(a.array).subarray(0,a.count*sz),off);off+=a.count*sz}
    out.setAttribute(n,new THREE.BufferAttribute(arr,sz))}
  parts.forEach(p=>p.dispose());
  out.computeBoundingSphere();out.computeBoundingBox();
  const m=new THREE.Mesh(out,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;m.renderOrder=list[0].renderOrder;
  m.userData.noSolid=1;m.userData.own=1;m.userData.merged=list.length;m.matrixAutoUpdate=false;
  return m;
}

function mergeStatic(mapId){
  if(!OPT.on||!T3||!T3.root||T3.map!==mapId||T3.fight)return;
  const t0=performance.now();PROTECT=protectedMats();
  const cand=candidates();
  /* on ne garde que ce qui n'a pas bougé depuis la première mesure */
  const still=cand.filter(o=>o.userData._m0===undefined?false:o.matrixWorld.equals(o.userData._m0));
  cand.forEach(o=>{delete o.userData._m0});
  const groups=new Map();still.forEach(o=>{const k=sig(o);(groups.get(k)||groups.set(k,[]).get(k)).push(o)});
  let removed=0,added=0;
  for(const list of groups.values()){
    if(list.length<3)continue;
    let verts=0;list.forEach(o=>verts+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count));
    if(verts>400000)continue;
    let m;try{m=mergeGroup(list)}catch(e){continue}
    list.forEach(o=>{o.parent&&o.parent.remove(o);if(o.userData.own&&o.geometry)o.geometry.dispose()});
    T3.root.add(m);removed+=list.length;added++;
  }
  OPT.merged=removed;OPT.groups=added;OPT.ms=Math.round(performance.now()-t0);
}

function markStart(mapId){
  if(!T3||!T3.root||T3.map!==mapId)return;
  candidates().forEach(o=>{o.userData._m0=o.matrixWorld.clone()});
  setTimeout(()=>mergeStatic(mapId),1600);
}

const _b=build3D;
build3D=function(){const r=_b.apply(this,arguments);try{const id=T3&&T3.map;if(id)setTimeout(()=>markStart(id),900)}catch(e){console.warn(e)}return r};

/* La boîte englobante d'un groupe fusionné ne bouge jamais : on évite de la recalculer */
})();
