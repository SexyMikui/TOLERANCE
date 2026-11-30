/* =====================================================================
   OPTIONS + PETITS PLAISIRS
   Accessibles depuis le menu (⚙️ Options), le campus et les duels.
   · Vitesse des duels (normale, rapide, éclair)
   · Guide d'objectif, ambiance 3D, clavier QWERTY
   · Pour s'amuser : mode photo, mode fête (lumières disco + confettis),
     têtes géantes, cartes holographiques, grandes cartes en main
   + correctifs de l'audit : deck auto équilibré, collection sur « Possédées »
   ===================================================================== */
(function(){
const O=()=>{const s=stS();return s.opt70||(s.opt70={})};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPEEDS=[['Normale',1],['Rapide',.55],['Éclair',.25]];
function apply(){const o=O(),b=document.body;
  window.DUEL_SPEED=(SPEEDS[o.speed||0]||SPEEDS[0])[1];
  b.classList.toggle('opt-holo',!!o.holo);b.classList.toggle('opt-bigcards',!!o.big);b.classList.toggle('opt-party',!!o.party);
  b.style.setProperty('--duel-speed',window.DUEL_SPEED)}

/* ---------- panneau ---------- */
const pct=(v,d)=>{const x=v===undefined?d:v;return x?Math.round(x*100)+' %':'Coupé'};
function row(k,label,desc,val){return `<button class="op-row" data-op="${k}"><span><b>${label}</b><small>${desc}</small></span><em class="${val===true?'on':val===false?'':'txt'}">${val===true?'Oui':val===false?'Non':esc(val)}</em></button>`}
function openOptions(){const o=O(),s=stS();
  modal(`<div class="mbox opts"><h3>⚙️ Options</h3>
   <h4>Son</h4>
   ${row('mus','🎵 Musique','Ambiance différente au menu, sur le campus, la nuit, en duel…',pct(o.mus,.6))}
   ${row('sfx','🔊 Bruitages','Cartes, attaques, boosters, pas, dialogues…',pct(o.sfx,.8))}
   ${row('mute','🔇 Tout couper','Silence complet (aussi dans le téléphone)',!!S.mute)}
   <h4>Jeu</h4>
   ${row('speed','Vitesse des duels','Accélère les animations de l’adversaire',(SPEEDS[o.speed||0]||SPEEDS[0])[0])}
   ${row('guide','Guide d’objectif','Colonne de lumière + flèche vers ta destination',s.guide!==0)}
   ${row('qwerty','Clavier QWERTY','A = aller à gauche (la caméra tourne avec ← →)',!!o.qwerty)}
   ${row('big','Grandes cartes en main','Plus lisible sur grand écran',!!o.big)}
   ${row('amb','Ambiance 3D','Oiseaux, feuilles, étoiles, lucioles, poussière',(s.amb??1)!==0)}
   <h4>Pour s’amuser</h4>
   ${row('photo','📸 Mode photo','Cache l’interface et prends une capture du campus','Ouvrir')}
   ${row('party','🪩 Mode fête','Lumières disco sur le campus, confettis à chaque carte',!!o.party)}
   ${row('heads','🗿 Têtes géantes','Tout le monde a une grosse tête',!!o.heads)}
   ${row('holo','✨ Cartes holographiques','Un reflet arc-en-ciel sur toutes les cartes',!!o.holo)}
   <h4>Aide</h4>
   ${row('intro','🎬 Revoir l’introduction','La cinématique qui présente l’histoire','Lancer')}
   ${row('tuto','Revoir le tutoriel','Les bulles d’explication du campus','Lancer')}
   ${row('book','L’histoire jusqu’ici','Résumé, commandes et lexique','Ouvrir')}
   <div class="acts"><button class="btn pri" data-x>Fermer</button></div></div>`);
  document.querySelectorAll('#modal [data-op]').forEach(b=>b.onclick=()=>{const k=b.dataset.op,o=O(),s=stS();
    if(k==='speed')o.speed=((o.speed||0)+1)%SPEEDS.length;
    else if(k==='mus'||k==='sfx'){const L=[0,.2,.4,.6,.8,1];const cur=o[k]===undefined?(k==='mus'?.6:.8):o[k];o[k]=L[(L.findIndex(x=>Math.abs(x-cur)<.01)+1)%L.length];if(window.AUDIO){AUDIO.applyVolumes();if(k==='sfx')setTimeout(()=>sfx('card',1),50)}}
    else if(k==='mute'){S.mute=!S.mute;window.AUDIO&&AUDIO.applyVolumes()}
    else if(k==='guide')s.guide=s.guide===0?1:0;
    else if(k==='amb')s.amb=(s.amb??1)===0?1:0;
    else if(k==='photo'){closeModal();photoMode(true);return}
    else if(k==='tuto'){closeModal();if(!document.querySelector('#story.on'))go('story');setTimeout(()=>window.replayTutorial&&replayTutorial(),900);return}
    else if(k==='intro'){closeModal();const on=!!document.querySelector('#story.on');if(!on)go('story');setTimeout(()=>window.INTRO&&INTRO.play(),on?200:3000);return}
    else if(k==='book'){window.openStoryBook&&openStoryBook();return}
    else o[k]=!o[k];
    save();apply();openOptions()})}
window.openOptions=openOptions;

/* boutons d'accès */
function addButtons(){
  const m=document.querySelector('#menu .mhero');if(m&&!document.getElementById('mOpts')){const b=document.createElement('button');b.id='mOpts';b.className='msave';b.textContent='⚙️ Options';b.onclick=openOptions;
    const bk=document.createElement('button');bk.id='mBook';bk.className='msave';bk.textContent='📖 L’histoire';bk.onclick=()=>window.openStoryBook&&openStoryBook();
    const row=document.createElement('div');row.className='mrow2';row.append(bk,b);const sv=document.getElementById('mSave');sv?sv.after(row):m.appendChild(row)}
  const g=document.querySelector('#gdHud .gd-btns');if(g&&!document.getElementById('gdOpt')){const b=document.createElement('button');b.id='gdOpt';b.title='Options';b.textContent='⚙️';b.onclick=e=>{e.stopPropagation();openOptions()};g.appendChild(b)}
  const mid=document.querySelector('#game .mid');if(mid&&!document.getElementById('gOpt')){const b=document.createElement('button');b.id='gOpt';b.className='back';b.title='Options (vitesse…)';b.textContent='⚙';b.style.cssText='width:34px;height:34px';b.onclick=openOptions;const h=document.getElementById('gHelp');h?h.after(b):mid.prepend(b)}
}
setInterval(addButtons,1000);

/* ---------- clavier QWERTY : A = gauche ---------- */
window.addEventListener('keydown',e=>{if(!O().qwerty||!ST||!document.querySelector('#story.on')||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;
  if(e.key==='a'||e.key==='A'){e.stopImmediatePropagation();if(!ST.dlg)ST.keys.q=true}},true);
window.addEventListener('keyup',e=>{if(!O().qwerty||!ST)return;if(e.key==='a'||e.key==='A')ST.keys.q=false},true);

/* ---------- mode photo ---------- */
function photoMode(on){document.body.classList.toggle('photo',on);let bar=document.getElementById('photoBar');
  if(on&&!document.querySelector('#story.on'))go('story');
  if(!on){if(bar)bar.remove();return}
  if(!bar){bar=document.createElement('div');bar.id='photoBar';bar.innerHTML=`<button id="phShot">📸 Capturer</button><button id="phZoom">🔭 Recul</button><button id="phExit">✕ Quitter</button>`;document.body.appendChild(bar);
    bar.querySelector('#phExit').onclick=()=>photoMode(false);
    bar.querySelector('#phZoom').onclick=()=>{if(typeof Z3!=='undefined'){Z3=Z3>.7?.5:1.2}};
    bar.querySelector('#phShot').onclick=()=>{if(!T3||!T3.r)return;try{T3.r.render(T3.scene,T3.cam);const url=T3.r.domElement.toDataURL('image/png');const a=document.createElement('a');a.href=url;a.download='tolerance-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';document.body.appendChild(a);a.click();a.remove();
      const f=document.createElement('div');f.className='photo-flash';document.body.appendChild(f);setTimeout(()=>f.remove(),500);try{sfx('card',.6)}catch(e){}}catch(e){toast('Capture impossible sur cet appareil')}}}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('photo'))photoMode(false)});
window.photoMode=photoMode;

/* ---------- mode fête + têtes géantes (3D) ---------- */
const PARTY={lights:null};
function partyTick(dt){if(!T3||!T3.scene||!ST)return;const o=O();
  const want=!!o.party&&T3.active&&!T3.fight;
  if(want&&!PARTY.lights){PARTY.lights=['#ff2d95','#22d3ee','#facc15','#a855f7'].map(c=>{const l=new THREE.PointLight(c,2.2,34,1.6);T3.scene.add(l);return l});
    const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,1),new THREE.MeshStandardMaterial({color:'#e5e7eb',metalness:1,roughness:.12,flatShading:true,emissive:'#334155'}));T3.scene.add(ball);PARTY.ball=ball}
  if(PARTY.lights){PARTY.lights.forEach(l=>l.visible=want);PARTY.ball.visible=want;
    if(want){const t=T3.t||0;const py=(typeof heightAt==='function'?heightAt(ST.x,ST.y):0);PARTY.lights.forEach((l,i)=>{const a=t*1.7+i*Math.PI/2;l.position.set(ST.x+Math.cos(a)*7,py+5+Math.sin(t*3+i)*1.5,ST.y+Math.sin(a)*7);l.intensity=1.6+Math.sin(t*8+i*2)*.9});
      PARTY.ball.position.set(ST.x,py+9.5,ST.y);PARTY.ball.rotation.y+=dt*1.5}}
  const hs=o.heads?1.75:1;if(T3.chars)for(const k in T3.chars){const c=T3.chars[k];if(c&&c.head&&c.head.scale.x!==hs)c.head.scale.setScalar(hs)}
  if(T3.pl&&T3.pl.head&&T3.pl.head.scale.x!==hs)T3.pl.head.scale.setScalar(hs);
  if(o.party&&Math.random()<dt*.6){const c=T3.chars&&Object.values(T3.chars).filter(c=>c&&!c.mach&&c.g&&c.g.visible);if(c&&c.length){const p=c[(Math.random()*c.length)|0];if(!(p.cheer>0))p.cheer=1.2}}
}
{const _t=v55Tick;v55Tick=function(dt){_t(dt);try{partyTick(dt)}catch(e){console.warn('fête',e)}}}
/* confettis à chaque carte posée en mode fête */
{const _pc=playCard;playCard=function(pi,idx,t){const r=_pc.apply(this,arguments);if(r&&O().party&&pi===0){try{confetti(36)}catch(e){}}return r}}

/* ---------- duels : l'animation de carte adverse suit la vitesse choisie ---------- */
{const _sc=showcase;showcase=function(id,dur){return _sc(id,(dur||1000)*(window.DUEL_SPEED||1))}}

/* ---------- correctif audit : deck auto qui respecte une courbe de coût ---------- */
const _ad=autoDeck;
autoDeck=function(){
  const copies=[];COLL.forEach(id=>{for(let i=0;i<Math.min(owned(id),maxCopies(id));i++)copies.push(id)});
  if(copies.length<=DECK)return _ad();
  const val=id=>{const c=CARDS[id];let v=RORD.indexOf(c.r)*.9+Math.random()*1.2;
    if(c.t==='u'){v+=((c.a||0)+(c.h||0)-(2*c.c+1))*.8;(c.kw||[]).forEach(k=>v+=k==='rupture'?1.2:k==='rapide'||k==='garde'?.6:.5)}
    if(c.play&&c.play.length)v+=.8;return v};
  /* cases de coût : 1-2 h, 3 h, 4 h, 5 h, 6 h et + */
  const B=[[0,2,7],[3,3,6],[4,4,5],[5,5,4],[6,99,3]];
  const out=[],cnt={},take=id=>{if((cnt[id]||0)>=Math.min(owned(id),maxCopies(id)))return false;cnt[id]=(cnt[id]||0)+1;out.push(id);return true};
  const sorted=[...new Set(copies)].sort((a,b)=>val(b)-val(a));
  for(const [lo,hi,n] of B){let k=0;for(const id of sorted){if(k>=n)break;const c=CARDS[id].c;if(c<lo||c>hi)continue;while(k<n&&take(id))k++}}
  const units=out.filter(id=>CARDS[id].t==='u').length;
  if(units<14)for(const id of sorted){if(out.length>=DECK)break;if(CARDS[id].t==='u'&&CARDS[id].c<=5)take(id)}
  for(const id of sorted){if(out.length>=DECK)break;take(id)}
  return out.slice(0,DECK)};

/* ---------- équilibrage : le Jury de soutenance construit un vrai deck ----------
   (avant, son deck était tiré au hasard : un joueur avec une grosse collection
   le battait presque à tous les coups) */
const _aid=aiDeck;
aiDeck=function(o){if(!o||o.k!==2)return _aid(o);
  const pool=COLL.filter(id=>o.rar.includes(CARDS[id].r));const val=id=>{const c=CARDS[id];let v=RORD.indexOf(c.r)*.9+Math.random()*1.5;
    if(c.t==='u'){v+=((c.a||0)+(c.h||0)-(2*c.c+1))*.8;(c.kw||[]).forEach(k=>v+=k==='rupture'?1.2:.6)}if(c.play&&c.play.length)v+=.8;return v};
  const sorted=pool.filter(id=>CARDS[id].t!=='f').sort((a,b)=>val(b)-val(a));const out=[],cnt={};
  const take=id=>{if((cnt[id]||0)>=maxCopies(id))return false;cnt[id]=(cnt[id]||0)+1;out.push(id);return true};
  for(const [lo,hi,n] of [[0,2,7],[3,3,6],[4,4,5],[5,5,4],[6,99,3]]){let k=0;for(const id of sorted){if(k>=n)break;const c=CARDS[id].c;if(c<lo||c>hi)continue;while(k<n&&take(id))k++}}
  for(const id of sorted){if(out.length>=DECK)break;take(id)}
  return shuffle(out.slice(0,DECK))};

/* ---------- correctif audit : la collection s'ouvre sur tes cartes ---------- */
{let first=true;const _rc=renderColl;renderColl=function(){if(first){first=false;try{if(COLL.some(id=>owned(id)))cf.own=true}catch(e){}}return _rc.apply(this,arguments)}}

apply();
{const _l=load;load=function(){const r=_l.apply(this,arguments);try{apply()}catch(e){}return r}}
})();
