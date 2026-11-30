/* =====================================================================
   AMBIANCE 3D : la vie autour du joueur
   · dehors, le jour : vols d'oiseaux, feuilles d'automne qui tombent
   · dehors, la nuit : ciel étoilé et lucioles
   · dedans : poussière qui flotte dans la lumière
   Tout est attaché à la scène (et pas au lieu) : rien n'est reconstruit
   en changeant de salle, on ne fait que montrer / cacher.
   ===================================================================== */
(function(){
if(typeof THREE==='undefined')return;
const AMB={ready:false};window.AMB3D=AMB;
const on=()=>{try{return (stS().amb??1)!==0}catch(e){return true}};

function softDot(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,col);gr.addColorStop(.35,col.replace(/[\d.]+\)$/,'.45)'));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}

function makeBird(mat){const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,5),mat);body.rotation.x=Math.PI/2;g.add(body);
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.25, 0,0,.25, 1.1,0,0],3));wg.computeVertexNormals();
  const l=new THREE.Mesh(wg,mat),r=new THREE.Mesh(wg,mat);r.scale.x=-1;g.add(l,r);g.userData.w=[l,r];return g}

function setup(){
  if(AMB.ready||!T3||!T3.scene)return;AMB.ready=true;const sc=T3.scene,hi=gfxHigh();
  /* oiseaux */
  const bm=new THREE.MeshBasicMaterial({color:'#1f2430',side:THREE.DoubleSide,fog:true});
  AMB.birds=new THREE.Group();AMB.birdList=[];for(let i=0;i<(hi?12:7);i++){const b=makeBird(bm);b.userData.ph=Math.random()*6;b.userData.off=[(Math.random()-.5)*10,(Math.random()-.5)*4,(Math.random()-.5)*10];AMB.birds.add(b);AMB.birdList.push(b)}
  AMB.birds.userData.a=0;sc.add(AMB.birds);
  /* feuilles */
  const N=hi?90:45;const lg=new THREE.PlaneGeometry(.42,.3);
  const lm=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});
  AMB.leaves=new THREE.InstancedMesh(lg,lm,N);AMB.leaves.frustumCulled=false;AMB.leafData=[];
  const LC=['#d97706','#b45309','#ca8a04','#9a3412','#a16207','#65a30d'];
  for(let i=0;i<N;i++){AMB.leafData.push({x:0,y:-99,z:0,vx:0,vz:0,r:Math.random()*6,s:.6+Math.random()*.8});AMB.leaves.setColorAt(i,new THREE.Color(LC[i%LC.length]))}
  if(AMB.leaves.instanceColor)AMB.leaves.instanceColor.needsUpdate=true;sc.add(AMB.leaves);
  /* étoiles */
  const sp=[];for(let i=0;i<(hi?1400:700);i++){const u=Math.random(),v=Math.random()*.9+.08;const th=u*Math.PI*2,ph=Math.acos(v);sp.push(Math.sin(ph)*Math.cos(th)*380,Math.cos(ph)*380,Math.sin(ph)*Math.sin(th)*380)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  AMB.stars=new THREE.Points(sg,new THREE.PointsMaterial({color:'#e8eeff',size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.9,depthWrite:false}));AMB.stars.renderOrder=-1;sc.add(AMB.stars);
  /* lucioles */
  const FN=hi?60:30,fp=new Float32Array(FN*3);AMB.ffData=[];for(let i=0;i<FN;i++)AMB.ffData.push({x:0,y:0,z:0,p:Math.random()*9,init:false});
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));
  AMB.ff=new THREE.Points(fg,new THREE.PointsMaterial({map:softDot('rgba(214,255,120,1)'),size:1.1,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));AMB.ff.frustumCulled=false;sc.add(AMB.ff);
  /* poussière intérieure */
  const DN=hi?160:80,dp=new Float32Array(DN*3);AMB.dust=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(dp,3)),
    new THREE.PointsMaterial({map:softDot('rgba(255,240,210,1)'),size:.13,transparent:true,opacity:.32,depthWrite:false,blending:THREE.AdditiveBlending}));AMB.dust.frustumCulled=false;AMB.dustInit=false;sc.add(AMB.dust);
  hideAll();
}
function hideAll(){['birds','leaves','stars','ff','dust'].forEach(k=>{if(AMB[k])AMB[k].visible=false})}

const dummy=new THREE.Object3D();
function tick(dt){
  if(!T3||!T3.active||!ST)return;setup();
  if(!on()||T3.fight){hideAll();return}
  const out=!!T3.out,tod=T3.tod||'day',night=out&&tod==='night',wet=typeof rainNow==='function'&&rainNow();
  const px=ST.x,pz=ST.y,t=T3.t||0;
  /* oiseaux : un vol en cercle au-dessus du joueur, de jour */
  AMB.birds.visible=out&&!night&&!wet;
  if(AMB.birds.visible){const B=AMB.birds;B.userData.a+=dt*.16;const a=B.userData.a,R=46;
    B.position.set(px+Math.cos(a)*R,34+Math.sin(a*.7)*5,pz+Math.sin(a)*R);B.rotation.y=-a;
    AMB.birdList.forEach((b,i)=>{const o=b.userData.off;b.position.set(o[0]+Math.sin(t*.6+i)*1.2,o[1]+Math.sin(t+i)*.6,o[2]);const f=Math.sin(t*9+b.userData.ph)*.7;b.userData.w[0].rotation.z=f;b.userData.w[1].rotation.z=-f})}
  /* feuilles : dehors, le jour et au crépuscule */
  AMB.leaves.visible=out&&!night;
  if(AMB.leaves.visible){const L=AMB.leafData;for(let i=0;i<L.length;i++){const l=L[i];
      if(l.y<0||Math.abs(l.x-px)>32||Math.abs(l.z-pz)>32){l.x=px+(Math.random()-.5)*60;l.z=pz+(Math.random()-.5)*60;l.y=8+Math.random()*14;l.vx=.6+Math.random()*.8;l.vz=(Math.random()-.5)*.6}
      l.y-=dt*(wet?2.4:.9);l.x+=dt*(l.vx+Math.sin(t*1.3+i)*.8);l.z+=dt*(l.vz+Math.cos(t*1.1+i)*.5);l.r+=dt*2;
      dummy.position.set(l.x,l.y,l.z);dummy.rotation.set(Math.sin(l.r)*1.2,l.r,Math.cos(l.r*.8));dummy.scale.setScalar(l.s);dummy.updateMatrix();AMB.leaves.setMatrixAt(i,dummy.matrix)}
    AMB.leaves.instanceMatrix.needsUpdate=true}
  /* étoiles + lucioles : dehors la nuit */
  AMB.stars.visible=night&&!wet;if(AMB.stars.visible){AMB.stars.position.set(px,0,pz);AMB.stars.material.opacity=.75+Math.sin(t*.7)*.1}
  AMB.ff.visible=night;if(night){const a=AMB.ff.geometry.attributes.position;AMB.ffData.forEach((f,i)=>{
      if(!f.init||Math.hypot(f.x-px,f.z-pz)>26){f.x=px+(Math.random()-.5)*44;f.z=pz+(Math.random()-.5)*44;f.y=.6+Math.random()*2.4;f.init=true}
      f.p+=dt;f.x+=Math.sin(f.p*.9+i)*dt*.7;f.z+=Math.cos(f.p*.7+i*2)*dt*.7;const yy=f.y+Math.sin(f.p*1.7)*.35;a.setXYZ(i,f.x,Math.sin(f.p*3+i)>-.2?yy:-50,f.z)});a.needsUpdate=true}
  /* poussière : intérieurs */
  AMB.dust.visible=!out&&ST.map!=='mrc';
  if(AMB.dust.visible){const a=AMB.dust.geometry.attributes.position;const py=typeof heightAt==='function'?heightAt(px,pz):0;
    for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);
      if(!AMB.dustInit||Math.abs(x-px)>11||Math.abs(z-pz)>11||y>py+9||y<py){x=px+(Math.random()-.5)*20;z=pz+(Math.random()-.5)*20;y=py+.5+Math.random()*7}
      a.setXYZ(i,x+Math.sin(t*.3+i)*dt*.25,y+dt*.06,z+Math.cos(t*.27+i*1.3)*dt*.25)}
    AMB.dustInit=true;a.needsUpdate=true}
}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{tick(dt)}catch(e){console.warn('ambiance',e)}}}
/* le menu d'accueil réutilise la scène : on cache tout en le quittant */
{const _g=go;go=function(id){const r=_g.apply(this,arguments);if(id!=='story'&&AMB.ready)hideAll();return r}}
})();
