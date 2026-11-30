/* =====================================================================
   VUE DÉGAGÉE (vue à la 3e personne)
   Tout objet qui passe entre la caméra et le joueur devient transparent
   le temps qu'il gêne, puis réapparaît. Avant, seuls certains murs le
   faisaient : dans le hall de l'IUT, la grande trémie (passerelle et
   garde-corps) formait un « plateau » gris et blanc qui cachait le joueur.
   Le matériau est cloné pour l'objet concerné uniquement : les autres
   objets qui partagent le même matériau ne changent pas.
   ===================================================================== */
(function(){
if(typeof THREE==='undefined')return;
const X={on:new Map(),t:0};window.XRAY=X;
const rc=new THREE.Raycaster(),tmp=new THREE.Vector3();
function fadeIn(o){if(X.on.has(o)){X.on.get(o).seen=performance.now();return}
  const orig=o.material;const mk=m=>{const c=m.clone();c.transparent=true;c.opacity=.18;c.depthWrite=false;return c};
  o.material=Array.isArray(orig)?orig.map(mk):mk(orig);X.on.set(o,{orig,seen:performance.now(),cast:o.castShadow});}
function restore(o,rec){const m=o.material;(Array.isArray(m)?m:[m]).forEach(x=>x.dispose());o.material=rec.orig;X.on.delete(o)}
function clear(){for(const [o,rec] of X.on)restore(o,rec)}
X.clear=clear;
function tick(dt){
  if(!T3||!T3.active||!ST||T3.fight||(typeof fpMode==='function'&&fpMode())){if(X.on.size)clear();return}
  X.t-=dt;if(X.t>0)return;X.t=.12;
  const cp=T3.cam.position,py=typeof heightAt==='function'?heightAt(ST.x,ST.y):0,now=performance.now();
  const skip=new Set([T3.floor,T3.ground,T3.dome].filter(Boolean));
  /* le joueur (3 hauteurs) et le sol juste devant lui, côté caméra */
  const ax=cp.x-ST.x,az=cp.z-ST.y,al=Math.hypot(ax,az)||1;
  const pts=[[0,.4],[0,1.6],[0,3],[3,.4],[6,.4],[9,.4]];
  for(const [dd,h] of pts){tmp.set(ST.x+ax/al*dd,py+h,ST.y+az/al*dd);const dir=tmp.clone().sub(cp);const len=dir.length();if(len<2)continue;dir.normalize();
    rc.set(cp,dir);rc.far=len-1.2;rc.near=.5;
    for(const hit of rc.intersectObjects(T3.root.children,true)){const o=hit.object;if(!o.isMesh||skip.has(o)||o.isInstancedMesh)continue;
      if(hit.point.y<py+.25)continue;/* un sol ou une marche sous les pieds ne gêne pas */
      let p=o,isChar=false;while(p&&p!==T3.root){if(p.userData&&p.userData.npc){isChar=true;break}p=p.parent}if(isChar)continue;
      if(T3.occ&&T3.occ.includes(o))continue;/* déjà géré par le jeu */
      fadeIn(o)}}
  for(const [o,rec] of X.on)if(now-rec.seen>450||!o.parent)restore(o,rec);
}
/* en intérieur, la caméra reste dans la pièce (avant, elle passait derrière le mur
   et on voyait les portes et la structure du bâtiment au premier plan) */
{const _r=render3D;render3D=function(){try{if(T3&&T3.active&&!window.INTRO_ON&&!T3.out&&!T3.fight&&!(typeof fpMode==='function'&&fpMode())&&T3.look){
  const M=MAPS[T3.map]||{},W=M.W||100,H=M.H||75,P=T3.cam.position,L=T3.look,m=1.2;
  if(P.x<m||P.x>W-m||P.z<m||P.z>H-m){let t=1;const lim=(p,l,lo,hi)=>{if(p<lo)return (lo-l)/(p-l);if(p>hi)return (hi-l)/(p-l);return 1};
    t=Math.min(lim(P.x,L.x,m,W-m),lim(P.z,L.z,m,H-m));t=Math.max(.15,Math.min(1,t));P.set(L.x+(P.x-L.x)*t,L.y+(P.y-L.y)*t,L.z+(P.z-L.z)*t);T3.cam.lookAt(L);T3.cam.updateMatrixWorld()}}}catch(e){}
  return _r.apply(this,arguments)}}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{tick(dt)}catch(e){}}}
{const _b=build3D;build3D=function(){X.on.clear();return _b.apply(this,arguments)}}
})();
