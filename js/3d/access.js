/* =====================================================================
   ACCESSIBILITÉ DES LIEUX
   Après la construction d'un lieu, on calcule sur une grille toutes les
   cases où le joueur peut marcher depuis ses points d'arrivée.
   Si un personnage, une porte ou une zone de plus de 30 m² reste
   inaccessible, on cherche le chemin le moins coûteux vers elle :
   une case libre coûte 1, une case occupée par un MEUBLE coûte 40,
   un mur est infranchissable. On libère ensuite seulement les meubles
   sur ce chemin (une clôture longue est simplement ouverte sur 3 m).
   Seules les collisions calculées automatiquement sur le mobilier
   peuvent être modifiées : les murs des bâtiments ne bougent jamais.
   Exemple trouvé : le bureau de Pierre Malige (boss du chapitre 2)
   était fermé par une table basse placée derrière la porte.
   ===================================================================== */
(function(){
const ACC={log:[]};window.ACCESS=ACC;
const MARG=1.0,GAP=3.2;/* marge de calcul plus large que celle du jeu (0,6) : on exige des passages confortables */

function grid(M,step,isAuto){const W=M.W||100,H=M.H||75;const nx=Math.ceil(W/step),ny=Math.ceil(H/step);
  const cnt=new Uint16Array(nx*ny),wall=new Uint16Array(nx*ny),cellSol=new Map();
  T3.solids.forEach((s,k)=>{if(!s[2]||!s[3])return;const a=isAuto(k);
    const i0=Math.max(0,Math.floor((s[0]-MARG)/step)),i1=Math.min(nx-1,Math.floor((s[0]+s[2]+MARG)/step)),j0=Math.max(0,Math.floor((s[1]-MARG)/step)),j1=Math.min(ny-1,Math.floor((s[1]+s[3]+MARG)/step));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*step+step/2,y=j*step+step/2;if(x>s[0]-MARG&&x<s[0]+s[2]+MARG&&y>s[1]-MARG&&y<s[1]+s[3]+MARG){const c=j*nx+i;cnt[c]++;if(!a)wall[c]++;else{let l=cellSol.get(c);if(!l)cellSol.set(c,l=[]);l.push(k)}}}});
  const out=new Uint8Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*step+step/2,y=j*step+step/2;if(!(x>=2.5&&x<=W-2.5&&y>=4&&y<=H-2))out[j*nx+i]=1}
  return{nx,ny,step,cnt,wall,cellSol,out}}
const free=(g,k)=>!g.out[k]&&!g.cnt[k];
const passable=(g,k)=>!g.out[k]&&!g.wall[k];
function nb(g,k){const i=k%g.nx,r=[];if(i>0)r.push(k-1);if(i<g.nx-1)r.push(k+1);if(k>=g.nx)r.push(k-g.nx);if(k+g.nx<g.nx*g.ny)r.push(k+g.nx);return r}
function bfs(g,seeds){const seen=new Uint8Array(g.nx*g.ny),q=[];const push=k=>{if(k<0||seen[k]||!free(g,k))return;seen[k]=1;q.push(k)};
  seeds.forEach(push);while(q.length){const k=q.pop();for(const d of nb(g,k))push(d)}return seen}
const cellOf=(g,x,y)=>Math.min(g.ny-1,Math.max(0,Math.floor(y/g.step)))*g.nx+Math.min(g.nx-1,Math.max(0,Math.floor(x/g.step)));
function nearestFree(g,x,y,rad=8){const c=cellOf(g,x,y);if(free(g,c))return c;const ci=c%g.nx,cj=(c-ci)/g.nx,R=Math.ceil(rad/g.step);let best=-1,bd=1e9;
  for(let j=Math.max(0,cj-R);j<=Math.min(g.ny-1,cj+R);j++)for(let i=Math.max(0,ci-R);i<=Math.min(g.nx-1,ci+R);i++){const k=j*g.nx+i;if(free(g,k)){const d=(i-ci)**2+(j-cj)**2;if(d<bd){bd=d;best=k}}}return best}
function goalCells(g,t){if(t.cell!=null)return[t.cell];const ci=t.x/g.step,cj=t.y/g.step,R=t.r/g.step,res=[];
  for(let j=Math.max(0,Math.floor(cj-R));j<=Math.min(g.ny-1,Math.ceil(cj+R));j++)for(let i=Math.max(0,Math.floor(ci-R));i<=Math.min(g.nx-1,Math.ceil(ci+R));i++){if(((i+.5-ci)**2+((j+.5-cj)*1.1)**2)<=R*R)res.push(j*g.nx+i)}return res}
const reached=(g,seen,t)=>goalCells(g,t).some(k=>seen[k]);

function targets(M){const T=[];try{M.npcs().forEach(n=>{if(n.mach||n.board)return;T.push({k:'npc',id:n.id,x:n.x,y:n.y,r:6.3})})}catch(e){}
  (M.exits||[]).forEach(e=>{if(!e.hidden)T.push({k:'exit',id:e.to,x:e.x,y:e.y,r:Math.max(1.2,(e.r||3)-.3)})});return T}
function islands(g,seen,minArea,skip){const s2=new Uint8Array(seen),res=[];if(skip)for(let k=0;k<skip.length;k++)if(skip[k])s2[k]=1;
  for(let k=0;k<s2.length;k++){if(s2[k]||!free(g,k))continue;let n=0,sx=0,sy=0;const q=[k];s2[k]=1;
    while(q.length){const c=q.pop(),i=c%g.nx;n++;sx+=i;sy+=(c-i)/g.nx;for(const d of nb(g,c)){if(s2[d]||!free(g,d))continue;s2[d]=1;q.push(d)}}
    const area=n*g.step*g.step;if(area>=minArea)res.push({k:'zone',x:(sx/n+.5)*g.step,y:(sy/n+.5)*g.step,area,cell:k})}return res}

/* plus court chemin pondéré (Dijkstra, tas binaire) depuis toutes les cases déjà accessibles */
function cheapest(g,seen,goals){const N=g.nx*g.ny,dist=new Float32Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),G=new Set(goals);
  const H=[];const push=(k,d)=>{H.push([d,k]);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}};
  const pop=()=>{const top=H[0],last=H.pop();if(H.length){H[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<H.length&&H[l][0]<H[m][0])m=l;if(r<H.length&&H[r][0]<H[m][0])m=r;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return top};
  for(let k=0;k<N;k++)if(seen[k]){dist[k]=0;push(k,0)}
  while(H.length){const [d,k]=pop();if(d>dist[k])continue;if(G.has(k)){const path=[];let c=k;while(c>=0&&!seen[c]){path.push(c);c=prev[c]}return path}
    for(const n of nb(g,k)){if(!passable(g,n))continue;const nd=d+(g.cnt[n]?40:1);if(nd<dist[n]){dist[n]=nd;prev[n]=k;push(n,nd)}}}
  return null}

/* ouvre un passage dans un meuble traversé par le chemin */
function openSolid(k,pts){const s=T3.solids[k];const [x,y,w,d]=s;
  const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length,cy=pts.reduce((a,p)=>a+p[1],0)/pts.length;
  const long=Math.max(w,d);
  if(long>GAP*2.2){ /* clôture / comptoir long : on coupe une ouverture de 3,2 m là où passe le chemin */
    if(w>=d){const g0=Math.max(x,Math.min(x+w-GAP,cx-GAP/2));T3.solids[k]=[x,y,g0-x,d];T3.solids.push([g0+GAP,y,x+w-g0-GAP,d])}
    else{const g0=Math.max(y,Math.min(y+d-GAP,cy-GAP/2));T3.solids[k]=[x,y,w,g0-y];T3.solids.push([x,g0+GAP,w,y+d-g0-GAP])}
    T3.autoN=(T3.autoN||0)+1;
    /* marquage au sol jaune et noir : on voit où passer */
    try{const gx=w>=d?Math.max(x,Math.min(x+w-GAP,cx-GAP/2))+GAP/2:x+w/2,gz=w>=d?y+d/2:Math.max(y,Math.min(y+d-GAP,cy-GAP/2))+GAP/2;
      const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle='#111827';g.fillRect(0,0,64,64);g.strokeStyle='#facc15';g.lineWidth=12;for(let i=-64;i<128;i+=32){g.beginPath();g.moveTo(i,64);g.lineTo(i+64,0);g.stroke()}
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;const pw=w>=d?GAP:d+2,pd=w>=d?d+2:GAP;t.repeat.set(pw/1.2,pd/1.2);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(pw,pd),new THREE.MeshStandardMaterial({map:t,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(gx,.05,gz);m.userData.noSolid=1;m.userData.own=1;T3.root.add(m)}catch(e){}
    return 'ouvert'}
  T3.solids[k]=[x,y,0,0];
  /* le meuble retiré est aussi caché, pour ne pas marcher à travers une table « fantôme » */
  try{const B=new THREE.Box3();for(const o of T3.root.children){if(!o.visible||o.userData.npc)continue;B.setFromObject(o);if(B.isEmpty())continue;
    if(Math.abs(B.min.x-x)<.45&&Math.abs(B.min.z-y)<.45&&Math.abs((B.max.x-B.min.x)-w)<.6&&Math.abs((B.max.z-B.min.z)-d)<.6){o.visible=false;break}}}catch(e){}
  return 'retiré'}

function check(opts={}){
  if(!T3||!T3.solids||!ST)return null;const id=T3.map,M=MAPS[id];if(!M)return null;
  const step=(M.W||100)*(M.H||75)>40000?1:.5;
  const autoSet=new Set();{const a0=T3.solids.length-(T3.autoN||0);for(let k=a0;k<T3.solids.length;k++)autoSet.add(T3.solids[k])}
  /* « meuble » = collision calculée sur le mobilier, ou bloc épais de taille raisonnable
     (machine, convoyeur, comptoir). Les murs (fins ou très grands) ne sont jamais touchés. */
  const isAuto=k=>{const s=T3.solids[k];if(autoSet.has(s))return true;const w=s[2],d=s[3];return Math.min(w,d)>.7&&w*d<150};
  const seedPts=[{x:ST.x,y:ST.y}];if(M.start)seedPts.push(M.start);for(const k in MAPS)(MAPS[k].exits||[]).forEach(e=>{if(e.to===id&&e.spawn)seedPts.push(e.spawn)});
  let g,seen,seeds;const rebuild=()=>{g=grid(M,step,isAuto);seeds=seedPts.map(p=>nearestFree(g,p.x,p.y)).filter(k=>k>=0);seen=bfs(g,seeds)};rebuild();
  const T=targets(M),fixed=[],closed=[];let skip=null,guard=0;
  const missing=()=>T.filter(t=>!t.dead&&!reached(g,seen,t)).concat(islands(g,seen,opts.minArea||30,skip));
  let miss=missing();
  while(miss.length&&guard++<14&&!opts.dry){
    const tgt=miss[0],path=cheapest(g,seen,goalCells(g,tgt));
    const hit=new Map();
    if(path)for(const c of path){const l=g.cellSol.get(c);if(l&&g.cnt[c])l.forEach(k=>{const i=c%g.nx,j=(c-i)/g.nx;(hit.get(k)||hit.set(k,[]).get(k)).push([(i+.5)*g.step,(j+.5)*g.step])})}
    const lbl=tgt.k+':'+(tgt.id||Math.round(tgt.area)+'m²');
    if(!path||!hit.size||hit.size>6){/* fermé par des murs, ou il faudrait vider la pièce : on n'insiste pas */
      tgt.dead=true;closed.push(lbl);if(tgt.k==='zone'){const reg=bfs(g,[tgt.cell]);skip=skip||new Uint8Array(seen.length);for(let k=0;k<reg.length;k++)if(reg[k])skip[k]=1}}
    else{ACC.lastPath=path.filter((_,i)=>i%3===0).map(c=>{const i=c%g.nx;return[+((i+.5)*g.step).toFixed(1),+(((c-i)/g.nx+.5)*g.step).toFixed(1)]});for(const [k,pts] of hit){const before=T3.solids[k].map(v=>+v.toFixed(1));const how=openSolid(k,pts);autoSet.add(T3.solids[k]);if(how==='ouvert')autoSet.add(T3.solids[T3.solids.length-1]);fixed.push({solid:before,how,for:lbl})}rebuild()}
    miss=missing()}
  const res={map:id,fixed,closed,left:miss.map(t=>t.k+':'+(t.id||Math.round(t.area)+'m²'))};
  if(fixed.length||closed.length||res.left.length)ACC.log.push(res);return res}
ACC.check=check;
const _b=build3D;
build3D=function(){const r=_b.apply(this,arguments);try{const id=T3&&T3.map;setTimeout(()=>{if(T3&&T3.map===id){try{check()}catch(e){console.warn('accès',e)}}},250)}catch(e){}return r};
})();
