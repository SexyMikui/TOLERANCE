/* =====================================================================
   CINÉMATIQUE D'INTRODUCTION (première partie)
   Six plans de caméra en 3D, avec bandes noires et texte, qui présentent
   l'année entière : le campus, le GMP, la halle menacée par l'audit, la vie
   étudiante, le Grand Prix, puis le joueur le jour de sa rentrée.
   Remplace l'ancien prologue en texte seul. On peut la passer (bouton ou
   Échap) et la revoir depuis ⚙️ Options ou 📖 Histoire.
   ===================================================================== */
(function(){
const SHOTS=[
 {map:'campus',dur:8,label:'Carquefou · septembre',title:'TOLÉRANCE',text:'Campus de la Fleuriaye, au nord de Nantes. Des milliers d’étudiants, un IUT… et un département qui forme les techniciens de l’industrie : le GMP.',
  cam:(t,M)=>{const cx=M.W/2,cz=M.H/2,a=.6+t*.7;return{p:[cx+Math.cos(a)*150,72-t*12,cz+Math.sin(a)*120],l:[cx,0,cz]}}},
 {map:'campus',dur:7.5,label:'Génie Mécanique et Productique',title:'Concevoir. Calculer. Usiner.',text:'Ici, on apprend à transformer une idée en pièce : un dessin, un calcul, une machine, un contrôle au micron. Et à recommencer quand c’est raté.',
  cam:(t,M)=>{const e=(M.exits||[]).find(x=>x.to==='hall')||{x:M.W/2,y:M.H/2};const a=-2.1+t*.8,r=46-t*14;return{p:[e.x+Math.cos(a)*r,34-t*10,e.y+Math.sin(a)*r],l:[e.x,3,e.y]}}},
 {map:'atelier',dur:8,label:'La halle technologique',title:'Vingt-cinq ans de copeaux',text:'Le cœur du département. Mais cette année, un cabinet d’audit a ouvert un tableur pour savoir combien elle coûte… et si elle mérite de rester ouverte.',
  cam:(t,M)=>{const cx=M.W/2,cz=M.H/2,a=-.4+t*1.1;return{p:[cx+Math.cos(a)*28,9-t*2,cz+Math.sin(a)*24],l:[cx,2.5,cz]}}},
 {map:'hall',dur:7.5,label:'Hall de l’IUT',title:'Une année entière',text:'Des profs exigeants, une promo soudée, le BDE, Radio Fleuriaye, les stages, la MRC League, les soirées à Nantes… et des duels de cartes à chaque coin de couloir.',
  cam:(t,M)=>{const z=M.H*.55;return{p:[20+t*(M.W-40),11,z+8],l:[30+t*(M.W-60),2,z-14]}}},
 {map:'tournoi',dur:7,label:'Plus tard dans l’année…',title:'Le Grand Prix des IUT',text:'Douze départements GMP, un prototype par équipe, une course. Le dernier titre nantais remonte à vingt-trois ans.',
  cam:(t,M)=>{const cx=M.W/2,cz=M.H/2,a=2.2+t*.9;return{p:[cx+Math.cos(a)*34,14-t*4,cz+Math.sin(a)*26],l:[cx,2,cz]}}},
 {map:'iut',dur:9,label:'Département GMP · lundi, 8 h',title:'Ta rentrée',text:'Quatre épreuves pour faire tes preuves. Une halle à défendre. Une course à gagner. Un diplôme au bout. Tout commence ici.',
  cam:(t,M)=>{const s=M.start||{x:50,y:66},e=t*t*(3-2*t);return{p:[s.x+(1-e)*10,8.5-e*3.5,s.y-24+e*14],l:[s.x,2.4,s.y]}}},
];
const I={on:false};window.INTRO=I;
function overlay(){let el=document.getElementById('intro70');if(el)return el;el=document.createElement('div');el.id='intro70';
  el.innerHTML=`<i class="ib t"></i><i class="ib b"></i><div class="ifade"></div><div class="icap"><small></small><h2></h2><p></p></div><div class="idots"></div><button class="iskip">Passer ⏭</button>`;
  document.body.appendChild(el);return el}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function goMap(m){const M=MAPS[m];if(!M)return false;if(T3&&T3.map===m&&ST&&ST.map===m)return true;
  try{switchMap(m,M.start||{x:(M.W||100)/2,y:(M.H||75)/2})}catch(e){return false}
  const t0=performance.now();while(performance.now()-t0<25000){if(T3&&T3.map===m&&ST&&ST.map===m)break;await wait(150)}await wait(500);return T3&&T3.map===m}
async function play(){
  if(I.on||typeof T3==='undefined'||!T3||!T3.active){return}
  I.on=true;I.skip=false;window.INTRO_ON=1;document.body.classList.add('cine','intro70');if(ST){ST.cine='intro';ST.keys={}}
  const el=overlay(),fade=el.querySelector('.ifade'),cap=el.querySelector('.icap');el.classList.add('on');fade.style.opacity=1;
  el.querySelector('.idots').innerHTML=SHOTS.map(()=>'<b></b>').join('');
  const skip=()=>{I.skip=true};el.querySelector('.iskip').onclick=skip;
  const kd=e=>{if(!I.on)return;e.stopImmediatePropagation();if(e.key==='Escape'||e.key===' '||e.key==='Enter')skip()};window.addEventListener('keydown',kd,true);
  for(let i=0;i<SHOTS.length&&!I.skip;i++){const S0=SHOTS[i];
    fade.style.opacity=1;cap.classList.remove('in');await wait(450);
    const ok=await goMap(S0.map);if(I.skip)break;if(!ok)continue;
    const M={...MAPS[S0.map]};M.W=M.W||100;M.H=M.H||75;
    I.cam=null;const t0=performance.now();I.cam=()=>S0.cam(Math.min(1,(performance.now()-t0)/(S0.dur*1000)),M);
    cap.querySelector('small').textContent=S0.label;cap.querySelector('h2').textContent=S0.title;cap.querySelector('p').textContent=S0.text;
    el.querySelectorAll('.idots b').forEach((b,k)=>b.classList.toggle('on',k<=i));
    fade.style.opacity=0;await wait(250);cap.classList.add('in');
    const end=t0+S0.dur*1000;while(performance.now()<end&&!I.skip)await wait(100);
  }
  /* fin : retour au département, devant le délégué */
  fade.style.opacity=1;cap.classList.remove('in');await wait(500);I.cam=null;
  await goMap('iut');
  window.removeEventListener('keydown',kd,true);
  el.classList.remove('on');fade.style.opacity=0;document.body.classList.remove('cine','intro70');window.INTRO_ON=0;if(ST)ST.cine=null;I.on=false;
  try{stS().intro72=1;save()}catch(e){}
}
I.play=play;
/* la caméra suit le plan en cours */
{const _r=render3D;render3D=function(){if(I.on&&I.cam&&T3&&T3.cam){try{const c=I.cam();T3.cam.position.set(...c.p);T3.cam.lookAt(...c.l);T3.cam.updateMatrixWorld()}catch(e){}}return _r.apply(this,arguments)}}
/* remplace le prologue en texte par la cinématique, la première fois */
{const _c=cine;cine=function(title,lines){if(title&&title[1]==='Prologue'&&!(stS().intro72)&&typeof T3!=='undefined'&&T3&&T3.active){return play()}return _c.apply(this,arguments)}}
/* pas de bulles de tutoriel, de balise ni de compteurs de visite pendant la cinématique */
{const _sw=switchMap;switchMap=function(){if(window.INTRO_ON){const e=QE2&&QE2.evc&&QE2.evc();const k='visit:'+arguments[0],v=e&&e[k],vv=e&&e.visit;const r=_sw.apply(this,arguments);if(e){if(v===undefined)delete e[k];else e[k]=v;if(vv===undefined)delete e.visit;else e.visit=vv}return r}return _sw.apply(this,arguments)}}
})();
