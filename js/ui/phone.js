/* ===================== ACCUEIL : la ville en mouvement derrière ===================== */
function menuScene(){const bg=$('#menuBg');if(!bg||!document.querySelector('#menu.on'))return;
  if(typeof THREE==='undefined'||stS().v2d||!init3D()){bg.classList.remove('live');return}
  try{const s=stS();if(!ST||ST.map!=='campus'||T3.map!=='campus'){const keep=s.map,kp=s.posm&&s.posm.campus;s.map='campus';ST=null;openStory();s.map=keep;if(kp)s.posm.campus=kp;else if(s.posm)delete s.posm.campus}
    T3.menu=true;T3.active=true;bg.appendChild(T3.r.domElement);bg.classList.add('live');if(T3.map!=='campus'){T3.force=true;build3D()}applyTOD(true);resize3D();if(!T3.raf)T3.raf=requestAnimationFrame(tick3D)}catch(e){console.warn('menu bg',e);bg.classList.remove('live')}}
function menuLeave(){if(!T3)return;T3.menu=false;const bg=$('#menuBg');if(bg)bg.classList.remove('live');if(T3.cam.fov===42){T3.cam.fov=38;T3.cam.updateProjectionMatrix()}if(T3.pl)T3.pl.g.visible=true}

/* ===================== TÉLÉPHONE ===================== */
const PH={open:false,app:null,moved:null};
const PH_APPS_SCREENS=['booster','collection','deck','rules','play'];
const APPI={
 booster:['Boosters','linear-gradient(140deg,#f97316,#e11d48)','<path d="M6 3h12l1 3-1 15H6L5 6z" fill="#fff"/><path d="M5 6h14" stroke="#e11d48" stroke-width="1.6"/><path d="M12 9.5l1.3 2.7 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4z" fill="#f97316"/>'],
 play:['Duel','linear-gradient(140deg,#7c3aed,#db2777)','<path d="M5 4l8 8M19 4l-8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M10 15l-5 5M14 15l5 5" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>'],
 collection:['Collection','linear-gradient(140deg,#0ea5e9,#14b8a6)','<rect x="3" y="4" width="8" height="7" rx="1.5" fill="#fff"/><rect x="13" y="4" width="8" height="7" rx="1.5" fill="#fff" opacity=".8"/><rect x="3" y="13" width="8" height="7" rx="1.5" fill="#fff" opacity=".8"/><rect x="13" y="13" width="8" height="7" rx="1.5" fill="#fff"/>'],
 deck:['Mon deck','linear-gradient(140deg,#16a34a,#0d9488)','<rect x="7" y="3" width="11" height="15" rx="2" fill="#fff" opacity=".6" transform="rotate(10 12 12)"/><rect x="6" y="5" width="11" height="15" rx="2" fill="#fff"/><path d="M9 10h5M9 13h5" stroke="#16a34a" stroke-width="1.6" stroke-linecap="round"/>'],
 quests:['Défis','linear-gradient(140deg,#f59e0b,#f97316)','<circle cx="12" cy="12" r="8" fill="#fff"/><circle cx="12" cy="12" r="5" fill="#f97316"/><circle cx="12" cy="12" r="2" fill="#fff"/>'],
 journal:['Quêtes','linear-gradient(140deg,#a16207,#ca8a04)','<rect x="5" y="3" width="13" height="18" rx="2" fill="#fef3c7"/><path d="M8 8h7M8 11h7M8 14h5" stroke="#a16207" stroke-width="1.5" stroke-linecap="round"/>'],
 look:['Tenue','linear-gradient(140deg,#ec4899,#8b5cf6)','<path d="M8 3l-5 3 2 4 2-1v11h10V9l2 1 2-4-5-3c-.5 1.5-2 2.4-4 2.4S8.5 4.5 8 3z" fill="#fff"/>'],
 mrclive:['MRC Live','linear-gradient(140deg,#7f1d1d,#111827)','<circle cx="12" cy="12" r="8" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#ef4444"/>'],
 records:['Records MRC','linear-gradient(140deg,#111827,#dc2626)','<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#facc15"/><rect x="10.5" y="13" width="3" height="4" fill="#facc15"/><rect x="7.5" y="17" width="9" height="3" rx="1" fill="#fff"/>'],
 settings:['Réglages','linear-gradient(140deg,#64748b,#334155)','<circle cx="12" cy="12" r="6.5" fill="#fff"/>'+[0,45,90,135,180,225,270,315].map(a=>`<rect x="10.6" y="2.2" width="2.8" height="4" rx=".8" fill="#fff" transform="rotate(${a} 12 12)"/>`).join('')+'<circle cx="12" cy="12" r="2.6" fill="#475569"/>'],
 rules:['Règles','linear-gradient(140deg,#2563eb,#1e40af)','<path d="M4 5c3-1 5-1 8 1v14c-3-2-5-2-8-1z" fill="#fff"/><path d="M20 5c-3-1-5-1-8 1v14c3-2 5-2 8-1z" fill="#fff" opacity=".8"/>'],
 save:['Sauvegarde','linear-gradient(140deg,#0f766e,#115e59)','<path d="M5 4h11l3 3v13H5z" fill="#fff"/><rect x="8" y="4" width="7" height="5" fill="#0f766e"/><rect x="8" y="13" width="8" height="5" rx="1" fill="#0f766e"/>'],
 home:['Accueil','linear-gradient(140deg,#f26b1d,#7c3aed)','<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="#fff"/>']};
function phoneBadges(){const s=S&&S.free||0;let qn=0;try{const q=qState();qn=q.list.filter(x=>x.done&&!x.cl).length+(q.login?0:1)}catch(e){}const d=$('#phDot');const n=s+qn;if(d){d.textContent=n;d.classList.toggle('on',n>0)}return{booster:s,quests:qn}}
function phoneHomeHTML(){const b=phoneBadges();const now=new Date();const hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');const jours=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  const uniq=COLL.filter(id=>owned(id)).length;
  return `<div class="wid"><div><b>${hh}</b><small>${jours[now.getDay()]} ${now.getDate()} · Carquefou</small></div><div class="wr">🎟 ${S.t} tickets<br>${uniq}/${NTOT} cartes<br>${S.free?S.free+' booster'+(S.free>1?'s':'')+' gratuit'+(S.free>1?'s':''):'booster dans '+freeLeft()}</div></div>`+
   Object.entries(APPI).map(([k,[n,bg,svg]])=>`<button class="app" data-app="${k}"><span class="ai" style="background:${bg}"><svg viewBox="0 0 24 24">${svg}</svg></span>${n}${b[k]?`<b class="ab">${b[k]}</b>`:''}</button>`).join('')}
function phoneTick(){if(!PH.open)return;const c=$('#phClock');const now=new Date();if(c)c.textContent=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');const t=$('#phTix');if(t)t.textContent='🎟 '+S.t;tixAll()}
setInterval(phoneTick,5000);
function openPhone(){if(document.pointerLockElement)document.exitPointerLock();if(PH.open||!document.querySelector('#story.on')||(ST&&(ST.dlg||ST.cine))||T3&&T3.fight)return;PH.open=true;if(ST){ST.phone=true;ST.keys={};ST.tx=null}
  $('#phHome').innerHTML=phoneHomeHTML();$('#phone').classList.add('on');$('#phBack').classList.add('on');$('#phone').setAttribute('aria-hidden','false');phoneTick();sfx('card')}
function closePhone(instant){if(!PH.open)return;phoneHomeScreen();PH.open=false;if(ST)ST.phone=false;$('#phone').classList.remove('on','app-on');$('#phBack').classList.remove('on');$('#phone').setAttribute('aria-hidden','true');phoneBadges()}
function phoneRestore(){if(PH.moved){const sec=PH.moved;sec.classList.remove('on','inphone');document.body.insertBefore(sec,$('#phBack'));PH.moved=null}}
function phoneHomeScreen(){phoneRestore();PH.app=null;$('#phone').classList.remove('app-on');$('#phHome').innerHTML=phoneHomeHTML()}
function phoneShowApp(title,el){phoneRestore();$('#phTitle').textContent=title;const body=$('#phAppBody');body.innerHTML='';if(el)body.appendChild(el);$('#phone').classList.add('app-on');tixAll()}
function phoneOpenScreen(id){const sec=$('#'+id);if(!sec)return;const title={booster:'Boosters',collection:'Collection',deck:'Mon deck',rules:'Règles',play:'Duel'}[id];phoneShowApp(title,null);PH.app=id;PH.moved=sec;sec.classList.add('on','inphone');$('#phAppBody').appendChild(sec);sec.scrollTop=0;
  ({play:renderPlay,booster:()=>{PK=null;renderBooster()},collection:renderColl,deck:renderDeck})[id]?.()}
function phoneSettings(){const d=document.createElement('div');d.className='ph-set';const s=stS();const rows=()=>{const L={auto:'Heure réelle',day:'Jour',dusk:'Coucher de soleil',night:'Nuit'};d.innerHTML=`
  <button data-s="tod">Heure du jour <span>${L[s.tod||'auto']}</span></button><button data-s="gfx">Graphismes <span>${gfxHigh()?'Haute qualité ✨':'Rapide ⚡'}</span></button>
  <button data-s="wx">Météo <span>${({auto:'Auto',sun:'Soleil',rain:'Pluie'})[s.wx||'auto']||'Auto'}</span></button><button data-s="v2d">Vue <span>${s.v2d?'2D':'3D'}</span></button><button data-s="fp">Caméra <span>${s.fp===0?'3e personne':'1re personne'}</span></button><button data-s="mute">Son <span>${S.mute?'Coupé':'Activé'}</span></button>`};rows();
  d.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=b.dataset.s;if(k==='tod')$('#sTod').click();if(k==='gfx')$('#sGfx').click();if(k==='wx')$('#sWx').click();if(k==='v2d'){closePhone(true);$('#s3d').click();return}if(k==='mute'){S.mute=!S.mute;save()}if(k==='fp'){s.fp=s.fp===0?1:0;save();if(T3){T3.pitch=0;if(T3.active&&ST){T3.force=true;build3D()}}}rows()});return d}
function phoneLaunch(k){sfx('card');
  if(PH_APPS_SCREENS.includes(k))return phoneOpenScreen(k);
  if(k==='settings')return phoneShowApp('Réglages',phoneSettings());
  if(k==='quests')return openQuests();if(k==='journal')return openQuestLog();if(k==='records')return openRecords();if(k==='mrclive')return openMrcLive();if(k==='save')return openSaveBox();
  if(k==='look'){closePhone(true);return $('#sLook').click()}
  if(k==='home'){closePhone(true);return $('#sBack').click()}}
$('#phHome').addEventListener('click',e=>{const b=e.target.closest('[data-app]');if(b)phoneLaunch(b.dataset.app)});
$('#phAppBack').onclick=()=>{if(PH.app==='booster'&&PK){PK=null;renderBooster();return}phoneHomeScreen()};
$('#phBar').onclick=()=>{if($('#phone').classList.contains('app-on'))phoneHomeScreen();else closePhone()};
$('#phBack').onclick=()=>closePhone();$('#phBtn').onclick=e=>{e.stopPropagation();PH.open?closePhone():openPhone()};
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;if($('#modal').classList.contains('on'))return;
  if((e.key==='t'||e.key==='T')&&document.querySelector('#story.on')){e.preventDefault();e.stopImmediatePropagation();PH.open?closePhone():openPhone()}
  else if(e.key==='Escape'&&PH.open){e.preventDefault();e.stopImmediatePropagation();if($('#phone').classList.contains('app-on'))phoneHomeScreen();else closePhone()}},true);

/* ---------- icônes : les emojis de l'interface sont remplacés par de petites illustrations SVG ---------- */
const ICO={
 tk:'<path d="M2.5 7.5A1.5 1.5 0 0 1 4 6h16a1.5 1.5 0 0 1 1.5 1.5v2.2a2.3 2.3 0 0 0 0 4.6v2.2A1.5 1.5 0 0 1 20 18H4a1.5 1.5 0 0 1-1.5-1.5v-2.2a2.3 2.3 0 0 0 0-4.6z" fill="#f26b1d"/><path d="M15.5 6.5v11" stroke="#fff" stroke-width="1.2" stroke-dasharray="1.6 1.4"/><path d="M8.6 9.2l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" fill="#fff"/>',
 gear:'<circle cx="12" cy="12" r="7.2" fill="#94a3b8"/>'+[0,45,90,135,180,225,270,315].map(a=>`<rect x="10.4" y="1.8" width="3.2" height="4" rx=".8" fill="#94a3b8" transform="rotate(${a} 12 12)"/>`).join('')+'<circle cx="12" cy="12" r="3" fill="#f1f5f9"/>',
 spark:'<path d="M10 2l1.6 5.4L17 9l-5.4 1.6L10 16l-1.6-5.4L3 9l5.4-1.6z" fill="#facc15"/><path d="M18 13l.8 2.2 2.2.8-2.2.8L18 19l-.8-2.2-2.2-.8 2.2-.8z" fill="#fb923c"/>',
 bolt:'<path d="M13.5 2L5 13.5h6L9.5 22 19 9.5h-6.2z" fill="#facc15" stroke="#ca8a04" stroke-width="1"/>',
 rain:'<path d="M7 15a4.5 4.5 0 1 1 1.2-8.8A5.5 5.5 0 0 1 18.5 8 3.6 3.6 0 0 1 18 15z" fill="#e2e8f0" stroke="#94a3b8"/><path d="M8 17.5l-1 3M12 17.5l-1 3M16 17.5l-1 3" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>',
 scroll:'<rect x="5" y="4" width="13" height="16" rx="2" fill="#fde68a" stroke="#b45309"/><path d="M8 8.5h7M8 11.5h7M8 14.5h5" stroke="#b45309" stroke-width="1.2" stroke-linecap="round"/><circle cx="5.5" cy="5.5" r="2" fill="#f59e0b"/><circle cx="17.5" cy="18.5" r="2" fill="#f59e0b"/>',
 shirt:'<path d="M8 3l-5 3 2 4 2-1v11h10V9l2 1 2-4-5-3c-.5 1.5-2 2.4-4 2.4S8.5 4.5 8 3z" fill="#f26b1d" stroke="#c2410c" stroke-width=".9"/>',
 sun:'<circle cx="12" cy="12" r="4.6" fill="#facc15"/>'+[0,45,90,135,180,225,270,315].map(a=>`<rect x="11.2" y="1.6" width="1.6" height="3.4" rx=".8" fill="#f59e0b" transform="rotate(${a} 12 12)"/>`).join(''),
 dusk:'<path d="M4 16a8 8 0 0 1 16 0z" fill="#fb923c"/><path d="M2 16h20M5 19.5h14" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round"/>',
 moon:'<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.5 7 7 0 0 1-5-13.5z" fill="#fde68a" stroke="#ca8a04"/>',
 hills:'<circle cx="17" cy="7" r="2.6" fill="#facc15"/><path d="M2 19l6-8 4 5 3-3 7 6z" fill="#16a34a"/><path d="M2 19l6-8 2 2.5-3 5.5z" fill="#15803d"/>',
 swords:'<path d="M4 3l9 9M20 3l-9 9" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/><path d="M11 14l-5 5M13 14l5 5" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/><path d="M8 13l3 3M16 13l-3 3" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2" fill="#f59e0b"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#92400e" stroke-width="2"/><circle cx="12" cy="15.5" r="1.6" fill="#92400e"/>',
 up:'<path d="M3 18l6-6 4 3 7-8" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 6h5v5" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>',
 down:'<path d="M3 6l6 6 4-3 7 8" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 18h5v-5" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>',
 fire:'<path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-3 1.5-4.5 2.5-6 .3 2 1.2 3 2.2 3.4C11 8 11.2 5 12 2z" fill="#f97316"/><path d="M12 12c.6 2 2.5 2.5 2.5 4.6a2.5 2.5 0 0 1-5 0c0-1.6 1.2-2.6 2.5-4.6z" fill="#facc15"/>',
 trophy:'<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#facc15" stroke="#ca8a04"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" fill="none" stroke="#ca8a04" stroke-width="1.5"/><rect x="10.5" y="13" width="3" height="4" fill="#ca8a04"/><rect x="7.5" y="17" width="9" height="3" rx="1" fill="#92400e"/>',
 dumbbell:'<rect x="2" y="8" width="3.5" height="8" rx="1" fill="#475569"/><rect x="18.5" y="8" width="3.5" height="8" rx="1" fill="#475569"/><rect x="5.5" y="6.5" width="2.6" height="11" rx="1" fill="#64748b"/><rect x="15.9" y="6.5" width="2.6" height="11" rx="1" fill="#64748b"/><rect x="8" y="11" width="8" height="2" fill="#94a3b8"/>',
 glove:'<path d="M6 10a6 6 0 0 1 12-1v5a5 5 0 0 1-5 5H9a3 3 0 0 1-3-3z" fill="#dc2626"/><path d="M6 13a3 3 0 0 1 4 0" fill="none" stroke="#991b1b" stroke-width="1.5"/><rect x="8" y="18.5" width="9" height="3" rx="1" fill="#f8fafc"/>',
 target:'<circle cx="12" cy="12" r="9" fill="#dc2626"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#dc2626"/>',
 skip:'<path d="M4 5l8 7-8 7zM12 5l8 7-8 7z" fill="currentColor"/>',
 spk:'<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 mute:'<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 arena:'<ellipse cx="12" cy="15" rx="10" ry="5" fill="#7c3aed"/><ellipse cx="12" cy="13" rx="7" ry="3" fill="#a78bfa"/><path d="M4 9l2 4M20 9l-2 4M12 5v3" stroke="#facc15" stroke-width="1.6" stroke-linecap="round"/>'};
const EMO2ICO=[['🎟️','tk'],['🎟','tk'],['⚙️','gear'],['⚙','gear'],['✨','spark'],['⚡','bolt'],['🌦️','rain'],['🌦','rain'],['📜','scroll'],['👕','shirt'],['☀️','sun'],['☀','sun'],['🌇','dusk'],['🌙','moon'],['🏞️','hills'],['🏞','hills'],['⚔️','swords'],['⚔','swords'],['🔒','lock'],['📈','up'],['📉','down'],['🔥','fire'],['🏆','trophy'],['💪','dumbbell'],['🏋️','dumbbell'],['🥊','glove'],['🎯','target'],['⏭','skip'],['🔊','spk'],['🔇','mute'],['🏟','arena']];
const EMO_RE=new RegExp('('+EMO2ICO.map(([e])=>e.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');const EMO_MAP=Object.fromEntries(EMO2ICO);
function icoHTML(k){return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`}
function iconize(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;if(!p||p.closest&&p.closest('svg,script,style,textarea,input,.noico'))return NodeFilter.FILTER_REJECT;EMO_RE.lastIndex=0;return EMO_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
  const list=[];while(w.nextNode())list.push(w.currentNode);list.forEach(n=>{const frag=document.createDocumentFragment();n.nodeValue.split(EMO_RE).forEach(part=>{if(!part)return;if(EMO_MAP[part]){const s=document.createElement('span');s.className='icw';s.innerHTML=icoHTML(EMO_MAP[part]);frag.appendChild(s)}else frag.appendChild(document.createTextNode(part.replace(/️/g,'')))});n.parentNode.replaceChild(frag,n)})}
(function(){let busy=false;const run=muts=>{if(busy)return;busy=true;try{for(const mu of muts){if(mu.type==='characterData'){const n=mu.target;EMO_RE.lastIndex=0;if(n.parentNode&&EMO_RE.test(n.nodeValue))iconize(n.parentNode)}else mu.addedNodes.forEach(n=>{if(n.nodeType===1)iconize(n);else if(n.nodeType===3&&n.parentNode)iconize(n.parentNode)})}}finally{busy=false}};
  const start=()=>{iconize(document.body);new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true})};if(document.body)start();else addEventListener('DOMContentLoaded',start)})();
