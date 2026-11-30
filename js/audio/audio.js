/* =====================================================================
   AUDIO v71 — musique générative + bruitages adoucis
   Tout est synthétisé avec Web Audio (aucun fichier à télécharger).
   · Un seul contexte audio, trois bus : musique, bruitages, réverbération,
     puis un compresseur doux qui évite les sons trop forts.
   · Musique composée en direct : accords, basse, arpèges et petite
     percussion selon le lieu (menu, campus de jour, nuit, intérieur,
     duel, combat de la MRC). Fondu enchaîné entre deux ambiances.
   · Bruitages réécrits : plus doux, filtrés, avec réverbération ; les sons
     qui manquaient (pièce, clic, cloche, choc, battements d'ailes) existent.
   · Nouveaux sons : début de tour, dégâts, unité détruite, soin, victoire,
     défaite, ouverture de booster, révélation selon la rareté, dialogues,
     pas, portes, boutons.
   · Volumes réglables (Options) ; « muet » du téléphone respecté ;
     le son se coupe quand l'onglet est caché.
   ===================================================================== */
(function(){
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
const A={ctx:null,theme:null,themeWant:null,step:0,next:0,bar:0,voices:[]};window.AUDIO=A;
const opt=()=>{try{return stS().opt70||{}}catch(e){return{}}};
const muted=()=>{try{return !!(S&&S.mute)}catch(e){return false}};
const volM=()=>{const v=opt().mus;return v===undefined?.6:v};
const volS=()=>{const v=opt().sfx;return v===undefined?.8:v};

function init(){if(A.ctx)return A.ctx;let c;try{c=new AC()}catch(e){return null}A.ctx=c;
  A.comp=c.createDynamicsCompressor();A.comp.threshold.value=-18;A.comp.knee.value=12;A.comp.ratio.value=3;A.comp.attack.value=.01;A.comp.release.value=.25;
  A.master=c.createGain();A.master.gain.value=muted()?0:1;A.master.connect(A.comp);A.comp.connect(c.destination);
  A.mus=c.createGain();A.mus.gain.value=volM()*.5;A.mus.connect(A.master);
  A.sfx=c.createGain();A.sfx.gain.value=volS();A.sfx.connect(A.master);
  /* réverbération : réponse impulsionnelle synthétique (2,6 s) */
  const len=c.sampleRate*2.6|0,ir=c.createBuffer(2,len,c.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  A.rev=c.createConvolver();A.rev.buffer=ir;A.revIn=c.createGain();A.revIn.gain.value=.9;A.revIn.connect(A.rev);A.rev.connect(A.master);
  /* bruit blanc mis en cache (au lieu d'un nouveau tampon à chaque son) */
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;A.noise=nb;
  return c}
/* l'audio ne peut démarrer qu'après une action du joueur */
const unlock=()=>{const c=init();if(c&&c.state==='suspended')c.resume();};
['pointerdown','keydown','touchstart'].forEach(ev=>window.addEventListener(ev,unlock,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(!A.ctx)return;if(document.hidden)A.ctx.suspend();else A.ctx.resume()});
/* l'ancien code garde son API */
if(typeof SFX!=='undefined'){SFX.on=true}
sfxCtx=function(){const c=init();if(c&&c.state==='suspended')c.resume();return c};

function applyVolumes(){if(!A.ctx)return;const t=A.ctx.currentTime;A.master.gain.setTargetAtTime(muted()?0:1,t,.05);A.mus.gain.setTargetAtTime(volM()*.5*(A.duck||1),t,.3);A.sfx.gain.setTargetAtTime(volS(),t,.05)}
A.applyVolumes=applyVolumes;

/* ---------- briques de synthèse ---------- */
const mtof=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,peak,d,sus,r,end){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setTargetAtTime(sus,t+a,d);g.gain.setTargetAtTime(0.0001,end,r)}
function tone(bus,{f,type='sine',t,dur=.3,vol=.2,a=.005,dec=.08,sus=0,rel=.08,cut=0,q=.7,rev=0,glide=0,det=0}){const c=A.ctx;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.value=det;if(glide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*glide),t+dur);
  const g=c.createGain();env(g,t,a,vol,dec,sus*vol,rel,t+dur);let n=o;if(cut){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;fl.Q.value=q;o.connect(fl);n=fl}n.connect(g);g.connect(bus);
  if(rev){const s=c.createGain();s.gain.value=rev;g.connect(s);s.connect(A.revIn)}o.start(t);o.stop(t+dur+rel*6+.05)}
function noise(bus,{t,dur=.1,vol=.2,type='bandpass',f=1000,q=.8,a=.002,rev=0,sweep=0}){const c=A.ctx;const s=c.createBufferSource();s.buffer=A.noise;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(sweep)fl.frequency.exponentialRampToValueAtTime(Math.max(40,f*sweep),t+dur);fl.Q.value=q;
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(bus);
  if(rev){const r=c.createGain();r.gain.value=rev;g.connect(r);r.connect(A.revIn)}s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}

/* ---------- bruitages ---------- */
const NOTE={C5:72,D5:74,E5:76,G5:79,A5:81,B5:83,C6:84,E6:88,G6:91};
const lastPlay={};
function SFXplay(kind,vol=1){
  if(kind==='crowd'&&typeof T3!=='undefined'&&T3&&T3.fight)T3.fight.hype=Math.max(T3.fight.hype||0,1.2*vol);
  const c=init();if(!c||muted())return;if(c.state==='suspended')c.resume();
  const now=c.currentTime;if(lastPlay[kind]&&now-lastPlay[kind]<.03)return;lastPlay[kind]=now;
  const t=now+.005,B=A.sfx,v=Math.max(0,Math.min(1.5,vol));
  switch(kind){
   /* combat MRC / attaques : chocs sourds plutôt que craquements */
   case 'punch':tone(B,{f:150,glide:.4,t,dur:.18,vol:.5*v,dec:.06});noise(B,{t,dur:.07,vol:.18*v,type:'lowpass',f:1400});break;
   case 'heavy':tone(B,{f:110,glide:.35,t,dur:.32,vol:.6*v,dec:.1});noise(B,{t,dur:.14,vol:.22*v,type:'lowpass',f:900});break;
   case 'kick':tone(B,{f:170,glide:.4,t,dur:.14,vol:.4*v});noise(B,{t,dur:.1,vol:.14*v,f:2200,q:.6});break;
   case 'block':tone(B,{f:260,glide:.7,t,dur:.09,vol:.22*v});noise(B,{t,dur:.05,vol:.1*v,f:2600});break;
   case 'whoosh':noise(B,{t,dur:.22,vol:.12*v,f:600,q:.6,sweep:3,a:.06});break;
   case 'fall':tone(B,{f:80,glide:.45,t,dur:.5,vol:.6*v,dec:.15});noise(B,{t,dur:.35,vol:.2*v,type:'lowpass',f:500});break;
   case 'bell':case 'ding':[0,7,12].forEach((n,i)=>tone(B,{f:mtof(84+n),t:t+i*.05,dur:1.4,vol:.11*v/(i+1),type:'sine',dec:.5,rev:.5}));tone(B,{f:mtof(84)*2.76,t,dur:.5,vol:.03*v,rev:.4});break;
   case 'crowd':{const s=c.createBufferSource();s.buffer=A.noise;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=650;f.Q.value=.5;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22*v,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);s.connect(f);f.connect(g);g.connect(B);const r=c.createGain();r.gain.value=.3;g.connect(r);r.connect(A.revIn);s.start(t,Math.random());s.stop(t+2.3);break}
   /* cartes et interface */
   case 'card':noise(B,{t,dur:.09,vol:.1*v,f:3200,q:1.2,sweep:.5});tone(B,{f:mtof(NOTE.E5),t:t+.02,dur:.12,vol:.06*v,type:'triangle',rev:.2});break;
   case 'draw':noise(B,{t,dur:.07,vol:.06*v,f:4200,q:1.5,sweep:.6});break;
   case 'click':case 'ui':tone(B,{f:1300,t,dur:.03,vol:.05*v,type:'sine'});break;
   case 'coin':tone(B,{f:mtof(83),t,dur:.08,vol:.1*v,type:'square',cut:3000});tone(B,{f:mtof(88),t:t+.07,dur:.35,vol:.1*v,type:'square',cut:3000,rev:.2});break;
   case 'hit':tone(B,{f:95,glide:.5,t,dur:.25,vol:.5*v});noise(B,{t,dur:.18,vol:.25*v,type:'lowpass',f:1200});break;
   case 'flap':for(let i=0;i<4;i++)noise(B,{t:t+i*.06,dur:.05,vol:.07*v,f:800+i*120,q:.7});break;
   case 'turn':[NOTE.E5,NOTE.B5].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.09,dur:.5,vol:.09*v,type:'triangle',rev:.45,dec:.2}));break;
   case 'dmg':tone(B,{f:120,glide:.5,t,dur:.22,vol:.35*v});noise(B,{t,dur:.12,vol:.1*v,type:'lowpass',f:800});break;
   case 'die':tone(B,{f:520,glide:.3,t,dur:.35,vol:.12*v,type:'triangle',rev:.3});noise(B,{t:t+.05,dur:.3,vol:.08*v,f:500,sweep:.4});break;
   case 'heal':[0,4,7].forEach((n,i)=>tone(B,{f:mtof(76+n),t:t+i*.06,dur:.4,vol:.07*v,type:'sine',rev:.5}));break;
   case 'shield':tone(B,{f:mtof(88),t,dur:.5,vol:.07*v,type:'sine',rev:.5,glide:1.5});break;
   case 'win':[72,76,79,84,88].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.11,dur:.6+(i===4?.8:0),vol:.11*v,type:'triangle',rev:.5,dec:.25}));[60,64,67].forEach(n=>tone(B,{f:mtof(n),t:t+.5,dur:1.6,vol:.05*v,type:'sine',a:.2,sus:.6,rev:.6}));break;
   case 'lose':[67,63,60].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.22,dur:.6,vol:.09*v,type:'triangle',rev:.5,dec:.3}));tone(B,{f:mtof(48),t:t+.6,dur:1.4,vol:.08*v,a:.15,sus:.5,rev:.4});break;
   case 'pack':noise(B,{t,dur:.5,vol:.12*v,f:400,q:.7,sweep:6,a:.3,rev:.3});tone(B,{f:mtof(72),t:t+.4,dur:.3,vol:.06*v,type:'triangle',rev:.4});break;
   case 'rev0':tone(B,{f:mtof(76),t,dur:.18,vol:.06*v,type:'triangle',rev:.2});break;
   case 'rev1':[76,83].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.08,dur:.4,vol:.08*v,type:'triangle',rev:.4}));break;
   case 'rev2':[76,79,83,88].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.07,dur:.6,vol:.08*v,type:'triangle',rev:.5}));break;
   case 'rev3':[72,76,79,84,88,91,96].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.06,dur:.9,vol:.08*v,type:'sine',rev:.7}));noise(B,{t,dur:1.2,vol:.05*v,f:6000,q:.5,rev:.6,a:.3});break;
   case 'talk':tone(B,{f:mtof([67,69,72,74,76][(Math.random()*5)|0]),t,dur:.05,vol:.035*v,type:'triangle',cut:2500});break;
   case 'step':noise(B,{t,dur:.06,vol:.045*v,type:'lowpass',f:520+Math.random()*200,q:.4});break;
   case 'door':noise(B,{t,dur:.35,vol:.08*v,f:700,q:.5,sweep:2.2,a:.1,rev:.3});tone(B,{f:140,t:t+.28,dur:.12,vol:.12*v,glide:.6});break;
   case 'quest':[79,84,88,91].forEach((n,i)=>tone(B,{f:mtof(n),t:t+i*.09,dur:.7,vol:.09*v,type:'triangle',rev:.55}));break;
   default:tone(B,{f:800,t,dur:.05,vol:.04*v});
  }}
sfx=SFXplay;window.sfx=SFXplay;

/* ---------- musique générative ---------- */
/* accords en demi-tons au-dessus de la fondamentale (MIDI) */
const TH={
 menu:  {bpm:74, prog:[[48,[0,4,7,11,14]],[45,[0,3,7,10,14]],[41,[0,4,7,11,16]],[43,[0,4,7,9,14]]],pad:.07,arp:'slow',bass:'root',drums:'lofi',lead:.25},
 campus:{bpm:92, prog:[[50,[0,4,7,11]],[45,[0,4,7,10]],[47,[0,3,7,10]],[43,[0,4,7,11,14]]],pad:.05,arp:'pluck',bass:'walk',drums:'light',lead:.3},
 night: {bpm:62, prog:[[45,[0,3,7,10,14]],[41,[0,4,7,11]],[48,[0,4,7,11]],[40,[0,3,7,10]]],pad:.08,arp:'bell',bass:'long',drums:'',lead:.15},
 indoor:{bpm:84, prog:[[41,[0,4,7,11,14]],[40,[0,3,7,10]],[38,[0,3,7,10,14]],[48,[0,4,7,11]]],pad:.05,arp:'keys',bass:'root',drums:'brush',lead:.2},
 duel:  {bpm:104,prog:[[50,[0,3,7,10]],[46,[0,4,7,11]],[41,[0,4,7]],[48,[0,4,7,10]]],pad:.045,arp:'pulse',bass:'eighth',drums:'duel',lead:.22},
 boss:  {bpm:112,prog:[[45,[0,3,7]],[41,[0,4,7]],[43,[0,4,7]],[40,[0,4,7,10]]],pad:.05,arp:'pulse',bass:'eighth',drums:'duel',lead:.3},
 fight: {bpm:124,prog:[[40,[0,3,7]],[40,[0,3,7,10]],[36,[0,4,7]],[38,[0,4,7]]],pad:.035,arp:'',bass:'drive',drums:'fight',lead:0},
};
const PENTA=[0,2,4,7,9];
function setTheme(name){if(name===A.themeWant)return;A.themeWant=name;const c=A.ctx;if(!c)return;
  /* fondu : on baisse le bus, on change, on remonte */
  const t=c.currentTime;A.mus.gain.cancelScheduledValues(t);A.mus.gain.setTargetAtTime(0.0001,t,.35);
  clearTimeout(A.swT);A.swT=setTimeout(()=>{A.theme=name;A.step=0;A.bar=0;A.next=A.ctx.currentTime+.1;A.lead=null;if(name)A.mus.gain.setTargetAtTime(volM()*.5*(A.duck||1),A.ctx.currentTime,.8)},name&&A.theme?1100:50)}
function schedule(){const c=A.ctx;if(!c||c.state!=='running'||!A.theme||muted()||volM()<=0)return;const T=TH[A.theme];if(!T)return;
  const spb=60/T.bpm/4;/* durée d'une double-croche */
  if(A.next<c.currentTime-.5)A.next=c.currentTime+.05;
  while(A.next<c.currentTime+.25){playStep(T,A.step,A.next,spb);A.next+=spb*(A.step%2?0.94:1.06);/* léger swing */A.step=(A.step+1)%16;if(A.step===0)A.bar++}}
function playStep(T,s,t,spb){const M=A.mus;const [root,iv]=T.prog[A.bar%T.prog.length];const bar=spb*16;
  /* nappe d'accord au premier temps */
  if(s===0&&T.pad){iv.slice(0,4).forEach((n,i)=>{[-6,6].forEach(d=>tone(M,{f:mtof(root+12+n),type:i%2?'triangle':'sawtooth',t,dur:bar*.98,vol:T.pad/(i?1.4:1),a:.6,dec:.8,sus:.8,rel:.7,cut:A.theme==='night'?700:1100,det:d,rev:.6}))})}
  /* basse */
  const bf=mtof(root);
  if(T.bass==='root'&&(s===0||s===10))tone(M,{f:bf,t,dur:spb*(s?5:9),vol:.16,type:'sine',a:.01,dec:.3,sus:.6,rel:.1,cut:500});
  if(T.bass==='long'&&s===0)tone(M,{f:bf,t,dur:bar,vol:.14,type:'sine',a:.3,sus:.8,rel:.5});
  if(T.bass==='walk'&&s%4===0)tone(M,{f:mtof(root+[0,7,12,7][s/4]),t,dur:spb*3.5,vol:.13,type:'triangle',dec:.2,sus:.4,cut:600});
  if(T.bass==='eighth'&&s%2===0)tone(M,{f:mtof(root+(s>=12?7:0)),t,dur:spb*1.6,vol:.12,type:'sawtooth',dec:.08,sus:.3,cut:420,q:2});
  if(T.bass==='drive'&&s%2===0)tone(M,{f:mtof(root+(s%8===6?12:0)),t,dur:spb*1.5,vol:.15,type:'sawtooth',dec:.06,sus:.3,cut:520,q:3});
  /* arpèges */
  const ch=iv.map(n=>root+24+n);
  if(T.arp==='slow'&&s%4===2)tone(M,{f:mtof(ch[((s>>2)+A.bar)%ch.length]),t,dur:spb*6,vol:.06,type:'triangle',dec:.4,rev:.6,cut:2600});
  if(T.arp==='pluck'&&s%2===0){const n=ch[[0,2,1,3,2,1,3,4][s/2%8]%ch.length];tone(M,{f:mtof(n),t,dur:spb*3,vol:.06,type:'triangle',dec:.12,rev:.35,cut:3200})}
  if(T.arp==='bell'&&(s===0||s===6||s===11)&&Math.random()<.75){const n=ch[(Math.random()*ch.length)|0]+12;tone(M,{f:mtof(n),t,dur:1.6,vol:.045,type:'sine',dec:.6,rev:.8});tone(M,{f:mtof(n)*2.76,t,dur:.4,vol:.008,rev:.6})}
  if(T.arp==='keys'&&(s===0||s===3||s===8||s===11)){iv.slice(1,4).forEach(n=>tone(M,{f:mtof(root+12+n),t,dur:spb*2.6,vol:.035,type:'sine',dec:.25,sus:.3,rev:.45}))}
  if(T.arp==='pulse'&&s%2===1)tone(M,{f:mtof(ch[(s>>1)%Math.min(3,ch.length)]),t,dur:spb*1.2,vol:.04,type:'square',dec:.05,cut:1800,rev:.25});
  /* petite mélodie pentatonique, de temps en temps */
  if(T.lead&&s%4===0&&Math.random()<T.lead&&A.bar%8>=4){const base=root+36;A.lead=A.lead==null?2:Math.max(0,Math.min(7,A.lead+((Math.random()*3)|0)-1));const n=base+PENTA[A.lead%5]+(A.lead>=5?12:0);
    tone(M,{f:mtof(n),t,dur:spb*(Math.random()<.5?4:6),vol:.05,type:'triangle',a:.02,dec:.3,sus:.4,rev:.55,cut:3000})}
  /* percussions */
  const D=T.drums;if(!D)return;
  const kick=(vv)=>tone(M,{f:120,glide:.35,t,dur:.22,vol:vv,type:'sine',dec:.08});
  const hat=(vv)=>noise(M,{t,dur:.035,vol:vv,type:'highpass',f:7500,q:.5});
  const snare=(vv)=>{noise(M,{t,dur:.14,vol:vv,f:1800,q:.6,rev:.2});tone(M,{f:190,t,dur:.07,vol:vv*.5,glide:.7})};
  if(D==='lofi'){if(s===0||s===7||s===10)kick(.16);if(s===4||s===12)snare(.05);if(s%2===0)hat(.018)}
  if(D==='light'){if(s===0||s===8)kick(.1);if(s%2===1)hat(.014);if(s===12)noise(M,{t,dur:.08,vol:.03,f:3000})}
  if(D==='brush'){if(s%4===2)noise(M,{t,dur:.12,vol:.02,f:2500,q:.4,a:.03})}
  if(D==='duel'){if(s===0||s===6||s===8||s===14)kick(.17);if(s===4||s===12)snare(.06);if(s%2===0)hat(.02)}
  if(D==='fight'){if(s%4===0)kick(.22);if(s===4||s===12)snare(.09);hat(s%2?.02:.03)}
}
setInterval(()=>{try{schedule()}catch(e){}},60);

/* ---------- choix de l'ambiance selon l'écran ---------- */
function pickTheme(){
  if(window.INTRO_ON)return 'night';
  const on=id=>!!document.querySelector('#'+id+'.on');
  if(on('game')&&typeof G!=='undefined'&&G){const o=G.opp||{};return o.boss||o.story==='cheffe'||o.k===2||(o.story||'').startsWith('tour')?'boss':'duel'}
  if(on('story')&&typeof ST!=='undefined'&&ST){if((typeof T3!=='undefined'&&T3&&T3.fight)||ST.map==='mrc')return 'fight';
    const out=typeof T3!=='undefined'&&T3&&T3.active?T3.out:['campus','bourg','guinguette','bouffay','bkext'].includes(ST.map);
    if(out)return (typeof T3!=='undefined'&&T3&&T3.tod==='night')?'night':'campus';return 'indoor'}
  return 'menu'}
setInterval(()=>{if(!A.ctx)return;applyVolumes();setTheme(muted()||volM()<=0?null:pickTheme())},800);

/* ---------- branchement des bruitages sur le jeu ---------- */
/* duel */
{const _st=startTurn;startTurn=function(pi){const r=_st.apply(this,arguments);try{if(G&&!G.over){if(pi===0)SFXplay('turn',.8);else SFXplay('draw',.6)}}catch(e){}return r}}
{const _d=damage;damage=function(ref,n,src){const had=ref&&ref.u&&has(ref.u,'bouclier');const r=_d.apply(this,arguments);try{if(had&&!r)SFXplay('shield',.8);else if(r>0)SFXplay('dmg',ref.hero?.9:.6)}catch(e){}return r}}
{const _h=heal;heal=function(pi,n){const before=P(pi).hp;const r=_h.apply(this,arguments);try{if(P(pi).hp>before)SFXplay('heal',.8)}catch(e){}return r}}
{const _c=cleanup;cleanup=function(){let n0=0;try{G.p.forEach(p=>n0+=p.board.length)}catch(e){}const r=_c.apply(this,arguments);try{let n1=0;G.p.forEach(p=>n1+=p.board.length);if(n1<n0)SFXplay('die',.8)}catch(e){}return r}}
{const _eg=endGame;endGame=function(win){A.duck=.25;applyVolumes();SFXplay(win?'win':'lose',1);setTimeout(()=>{A.duck=1;applyVolumes()},3500);return _eg.apply(this,arguments)}}
/* boosters : ouverture puis révélation selon la rareté */
{const _o=doOpen;doOpen=function(){SFXplay('pack',1);return _o.apply(this,arguments)}}
{const _m=doOpenMulti;doOpenMulti=function(){SFXplay('pack',1);return _m.apply(this,arguments)}}
{const _s=showPackCard;showPackCard=function(){const r=_s.apply(this,arguments);try{const f=document.getElementById('pflip');const rr=CARDS[PK.cards[PK.i]].r;
  if(f)f.addEventListener('click',()=>SFXplay(({C:'rev0',PC:'rev0',R:'rev1',E:'rev2',L:'rev3',M:'rev3',P:'rev2'})[rr]||'rev0',1),{once:true})}catch(e){}return r}}
/* exploration : dialogues, portes, pas */
{const _tt=typeText;typeText=function(el,t){const r=_tt.apply(this,arguments);let k=0;const iv=setInterval(()=>{if(el.dataset.done==='1'||k++>40){clearInterval(iv);return}SFXplay('talk',1)},75);return r}}
{const _sw=switchMap;switchMap=function(){SFXplay('door',1);return _sw.apply(this,arguments)}}
{let acc=0;const _t=v55Tick;v55Tick=function(dt){_t(dt);try{if(ST&&ST.moving&&!ST.drive&&!(T3&&T3.fight)){acc+=dt*((ST.keys&&ST.keys.Shift)?1.6:1);if(acc>.36){acc=0;SFXplay('step',1)}}else acc=.3}catch(e){}}}
/* boutons de l'interface : petit clic discret */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.closest('#hand')&&b.id!=='pflip')SFXplay('ui',.8)},true);
})();
