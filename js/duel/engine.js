/* =========================================================
   MOTEUR DE JEU
   ========================================================= */
let G=null,UID=0;
const BOARD_MAX=6;
function aiDeck(o){
  let pool=COLL.filter(id=>o.rar.includes(CARDS[id].r)&&(!o.fam||o.fam.includes(CARDS[id].f)));
  if(pool.length<30)pool=pool.concat(COLL.filter(id=>o.rar.includes(CARDS[id].r)&&!pool.includes(id)).slice(0,40));
  const units=shuffle(pool.filter(id=>CARDS[id].t==='u')),spells=shuffle(pool.filter(id=>CARDS[id].t!=='u'));
  const out=[];const add=(list,n)=>{let i=0;while(out.length<n&&i<list.length*2){const id=list[i%list.length];if(out.filter(x=>x===id).length<maxCopies(id))out.push(id);i++}};
  add(units,16);add(spells,DECK);add(units,DECK);return shuffle(out);
}
function mkPlayer(name,av,deck,ai){return{name,av,hp:30,max:30,mana:0,maxMana:0,deck:shuffle(deck),hand:[],board:[],fat:0,ai}}
function startGame(k){
  if(typeof k!=='number'&&!k)return;
  if(S.deck.length!==DECK){S.deck=completeDeck(S.deck);save();toast('Deck complété automatiquement')}
  const o=typeof k==='number'?OPP[k]:k;
  G={p:[mkPlayer('Toi','🧑‍🔧',S.deck,false),mkPlayer(o.n,o.av,aiDeck(o),true)],cur:0,over:false,opp:o,sel:null,pend:null,busy:false,log:'La partie commence. Bonne chance !'};
  G.rule=ruleToday();const RU=G.rule;G.p.forEach(p=>{if(RU.mana)p.maxMana+=RU.mana;if(RU.hp){p.hp=p.max=RU.hp}});
  const bf=S.buffs||{};G.buffs=bf;S.buffs={};save();
  if(bf.crepe){G.p[0].hp=G.p[0].max=35}
  if(bf.menu){G.p[0].hp+=3;G.p[0].max+=3}
  for(let i=0;i<3+(bf.redbull?1:0)+(bf.menu?1:0)+(RU.draw||0);i++)draw(0,true);for(let i=0;i<4+(RU.draw||0);i++)draw(1,true);
  if(bf.redbull)G.p[0].maxMana=1;
  const bl=[bf.crepe&&'Crêpes Whaou (35 ECTS)',bf.redbull&&'Red Bull (+1 h, +1 carte)',bf.caresse&&'Caresse Antillaise (+50 % tickets)',bf.menu&&'Menu burger (+3 ECTS, +1 carte)'].filter(Boolean);if(bl.length)G.log='Bonus actifs : '+bl.join(' · ');if(RU.m||RU.mana||RU.draw||RU.hp)G.log=`📜 Règle du jour : ${RU.n} — ${RU.d}`+(bl.length?' · '+G.log:'');
  G.ret=(typeof PH!=='undefined'&&PH.open)||document.querySelector('#story.on')?'story':'menu';G.hist=[];log(G.log);go('game');startTurn(0);
  if(!S.duelHelp){S.duelHelp=1;save();setTimeout(openDuelHelp,600)}
}
const P=i=>G.p[i];
const alive=u=>u.hp>0&&!u.dead;
const has=(u,k)=>u.kw.includes(k);
function log(t){G.log=t;(G.hist=G.hist||[]).push({t,pi:G.cur,turn:G.turn||1});if(G.hist.length>80)G.hist.shift()}
function fx(key,txt,cls=''){(G.fx=G.fx||[]).push({key,txt,cls})}
function draw(pi,silent){
  const p=P(pi);
  if(!p.deck.length){p.fat++;p.hp-=p.fat;fx('h'+pi,'-'+p.fat);if(!silent)log(`${p.name} : deck vide, −${p.fat} ECTS (fatigue)`);return}
  const id=p.deck.pop();
  if(p.hand.length>=10){if(!silent)log(`Main pleine : ${CARDS[id].n} part au rebut`);return}
  p.hand.push(id);
}
function mkUnit(id){const d=CARDS[id];return{uid:++UID,id,atk:d.a,hp:d.h,max:d.h,kw:[...(d.kw||[])],ready:false,frozen:false}}
function summon(pi,id){
  const p=P(pi);if(p.board.length>=BOARD_MAX)return null;
  const un=mkUnit(id);un.ready=has(un,'rapide');un.fresh=true;p.board.push(un);terrApply(pi,un);ruleApply(un);return un;
}
function refsOf(ctx,to){
  const me=ctx.pi,en=1-me,E=P(en).board.filter(alive),A=P(me).board.filter(alive);
  const U=(u,pi)=>({u,pi}),H=pi=>({hero:true,pi});
  if(to.startsWith('aTag:')){const t=to.slice(5);return A.filter(u=>CARDS[u.id].tag===t).map(u=>U(u,me))}
  if(to.startsWith('aFam:')){const f=to.slice(5);return A.filter(u=>CARDS[u.id].f===f).map(u=>U(u,me))}
  switch(to){
    case 'T':return ctx.target?[ctx.target]:[];
    case 'rE':return E.length?[U(rnd(E),en)]:[];
    case 'rE2':return shuffle(E).slice(0,2).map(u=>U(u,en));
    case 'rEH':{const l=[...E.map(u=>U(u,en)),H(en)];return[rnd(l)]}
    case 'aE':return E.map(u=>U(u,en));
    case 'aEH':return[...E.map(u=>U(u,en)),H(en)];
    case 'aU':return[...A.map(u=>U(u,me)),...E.map(u=>U(u,en))];
    case 'aALL':return[...A.map(u=>U(u,me)),...E.map(u=>U(u,en)),H(me),H(en)];
    case 'oU':return[...A.filter(u=>u!==ctx.src).map(u=>U(u,me)),...E.map(u=>U(u,en))];
    case 'H':return[H(en)];
    case 'mH':return[H(me)];
    case 'rA':{const l=A.filter(u=>u!==ctx.src);return l.length?[U(rnd(l),me)]:[]}
    case 'aA':return A.map(u=>U(u,me));
    case 'oA':return A.filter(u=>u!==ctx.src).map(u=>U(u,me));
    case 'self':return ctx.src&&alive(ctx.src)?[U(ctx.src,me)]:[];
    case 'weak':{if(!E.length)return[];const m=E.reduce((a,b)=>b.atk<a.atk||(b.atk===a.atk&&b.hp<a.hp)?b:a);return[U(m,en)]}
    case 'strong':{if(!E.length)return[];const m=E.reduce((a,b)=>b.atk>a.atk||(b.atk===a.atk&&b.hp>a.hp)?b:a);return[U(m,en)]}
  }return[];
}
const COND={'atk<=2':u=>u.atk<=2,'atk<=3':u=>u.atk<=3,'hp<=3':u=>u.hp<=3,'hp<=2':u=>u.hp<=2,'atk>hp':u=>u.atk>u.hp,'hp<=4':u=>u.hp<=4,'garde':u=>u.kw.includes('garde')};
function damage(ref,n,src){
  if(n<=0)return 0;
  if(ref.hero){P(ref.pi).hp-=n;fx('h'+ref.pi,'-'+n,'shake');return n}
  const un=ref.u;if(!alive(un))return 0;
  if(has(un,'bouclier')){un.kw=un.kw.filter(k=>k!=='bouclier');fx('u'+un.uid,'Bouclier','y');return 0}
  un.hp-=n;fx('u'+un.uid,'-'+n,'shake');
  if(src&&src.uid&&has(src,'rupture'))un.hp=Math.min(un.hp,0);
  return n;
}
function heal(pi,n){const p=P(pi);const v=Math.min(n,p.max-p.hp);if(v>0){p.hp+=v;fx('h'+pi,'+'+v,'g')}}
function buffU(un,a,h){un.atk+=a;un.hp+=h;un.max+=h;if(a||h)fx('u'+un.uid,`+${a}/+${h}`,'g')}
function doAction(a,ctx){
  const [k]=a,me=ctx.pi;
  switch(k){
    case 'dmg':refsOf(ctx,a[2]).forEach(r=>damage(r,a[1],ctx.src));break;
    case 'heal':heal(me,a[1]);break;
    case 'hurt':P(me).hp-=a[1];fx('h'+me,'-'+a[1],'shake');break;
    case 'draw':for(let i=0;i<a[1];i++)draw(me);break;
    case 'buff':refsOf(ctx,a[3]).forEach(r=>{if(r.u)buffU(r.u,a[1],a[2])});break;
    case 'set':refsOf(ctx,a[3]).forEach(r=>{if(r.u){r.u.tb=null;r.u.atk=a[1];r.u.hp=r.u.max=a[2];fx('u'+r.u.uid,a[1]+'/'+a[2],'g')}});break;
    case 'kw':refsOf(ctx,a[2]).forEach(r=>{if(r.u){if(!has(r.u,a[1]))r.u.kw.push(a[1]);if(a[1]==='rapide'&&!r.u.att&&!r.u.frozen&&G.cur===me)r.u.ready=true}});break;
    case 'sum':for(let i=0;i<a[2];i++)summon(me,'t_'+a[1]);break;
    case 'sumBuff':{const un=summon(me,'t_'+a[1]);if(un)buffU(un,a[2],a[3]);break}
    case 'sumR':{const list=a[1]==='puzzle'?PUZZLE_IDS:STUDENT_IDS;for(let i=0;i<a[2];i++)summon(me,rnd(list));break}
    case 'mana':P(me).mana+=a[1];break;
    case 'maxm':P(me).maxMana=Math.min(10,P(me).maxMana+a[1]);break;
    case 'kill':refsOf(ctx,a[1]).forEach(r=>{if(r.u){r.u.hp=0;r.u.dead=true;fx('u'+r.u.uid,'✖')}});break;
    case 'killIf':{let l=refsOf(ctx,a[2]==='rE'?'aE':a[2]).filter(r=>r.u&&COND[a[1]](r.u));if(a[2]==='rE')l=l.length?[rnd(l)]:[];l.forEach(r=>{r.u.hp=0;r.u.dead=true});break}
    case 'frz':refsOf(ctx,a[1]).forEach(r=>{if(r.u){r.u.frozen=true;r.u.ready=false;fx('u'+r.u.uid,'❄','y')}});break;
    case 'poly':{const en=1-me;P(en).board=P(en).board.map(x=>alive(x)?mkUnit('t_copeau'):x);P(en).board.forEach(u=>terrApply(en,u));break}
    case 'swap':{const t=ctx.target&&ctx.target.u;if(t){const z=t.atk;t.atk=t.hp;t.hp=t.max=z}break}
    case 'atk1':{const t=ctx.target&&ctx.target.u;if(t){t.atk=1;fx('u'+t.uid,'ATQ 1','y')}break}
    case 'rnd':for(let i=0;i<a[1];i++)if(P(me).hand.length<10)P(me).hand.push(rnd(COLL));break;
    case 'rndF':{const l=COLL.filter(id=>CARDS[id].f===a[1]);for(let i=0;i<a[2];i++)if(P(me).hand.length<10)P(me).hand.push(rnd(l));break}
    case 'rndL':for(let i=0;i<a[2];i++)if(P(me).hand.length<10)P(me).hand.push(rnd(STUDENT_IDS));break;
    case 'atkDown':refsOf(ctx,a[2]).forEach(r=>{if(r.u){r.u.atk=Math.max(0,r.u.atk-a[1]);fx('u'+r.u.uid,'-'+a[1]+' ATQ','y')}});break;
    case 'swapAll':P(1-me).board.filter(alive).forEach(t=>{const z=t.atk;t.atk=t.hp;t.hp=t.max=z});break;
    case 'selfdmg':{const t=ctx.target;if(t&&t.u)damage(t,t.u.atk,null);break}
    case 'rndR':{const l=COLL.filter(id=>CARDS[id].r===a[1]);for(let i=0;i<a[2];i++)if(P(me).hand.length<10)P(me).hand.push(rnd(l));break}
    case 'withName':{const s=ctx.src;const m2=P(me).board.find(x=>alive(x)&&CARDS[x.id].n===a[1]&&x!==s);if(s&&m2){buffU(s,a[2],a[3]);buffU(m2,a[2],a[3]);log(`Duo : ${CARDS[s.id].n} & ${a[1]} !`)}break}
    case 'addNamed':{const id=COLL.find(i=>CARDS[i].n===a[1]);if(id&&P(me).hand.length<10)P(me).hand.push(id);break}
    case 'drawIf':if(P(me).board.filter(alive).length>=a[1])draw(me);break;
    case 'bpa':{const s=ctx.src;const n=P(me).board.filter(alive).length-1;if(s&&n>0)buffU(s,n,n);break}
    case 'clone':{const t=ctx.target&&ctx.target.u;if(t){const c=summon(me,t.id);if(c){c.atk=t.atk;c.hp=t.hp;c.max=t.max;c.kw=[...t.kw];c.tb=null;c.tkw=null;terrApply(me,c);c.ready=has(c,'rapide')}}break}
    case 'binome':{const s=ctx.src;const m=P(me).board.find(x=>alive(x)&&x.id===a[1]&&x!==s);if(s&&m){buffU(s,2,2);buffU(m,2,2);log(`Binôme réuni : ${CARDS[s.id].n.split(' ')[0]} & ${CARDS[m.id].n.split(' ')[0]} !`)}break}
  }
}
function run(acts,ctx){for(const a of acts||[]){doAction(a,ctx);cleanup();if(G.over)return}}
function cleanup(){
  let guard=0;
  while(guard++<30){
    const deaths=[];
    G.p.forEach((p,pi)=>{p.board.forEach(un=>{if(un.hp<=0||un.dead)deaths.push({un,pi})});p.board=p.board.filter(un=>un.hp>0&&!un.dead)});
    if(!deaths.length)break;
    deaths.forEach(({un,pi})=>{if(pi===1)qProg('kill');const d=CARDS[un.id];if(d.death)d.death.forEach(a=>doAction(a,{pi,src:un}))});
  }
  checkWin();
}
function checkWin(){
  if(G.over)return;
  const a=P(0).hp<=0,b=P(1).hp<=0;
  if(a||b){G.over=true;const g0=G;setTimeout(()=>{if(G===g0)endGame(!a&&b)},700)}
}
function playCard(pi,idx,target){
  const p=P(pi),id=p.hand[idx],d=CARDS[id];
  if(d.c>p.mana)return false;
  if(d.t==='u'&&p.board.length>=BOARD_MAX)return false;
  p.mana-=d.c;p.hand.splice(idx,1);
  if(d.t==='u'){const un=summon(pi,id);log(`${p.name} pose ${d.n}`);run(d.play,{pi,src:un,target})}
  else if(d.t==='f'){playTerrain(pi,id);log(`${p.name} installe le terrain ${d.n}`)}
  else{log(`${p.name} utilise ${d.n}`);run(d.play,{pi,src:null,target})}
  sfx('card',.8);if(pi===0&&!p.ai){qProg('play');qProg('play_f:'+d.f);if(d.stu)qProg('stu');if(d.t==='f')qProg('terr')}
  cleanup();return true;
}
function tauntsOf(pi){return P(pi).board.filter(u=>alive(u)&&has(u,'garde'))}
function attack(pi,un,ref){
  if(!un.ready||un.atk<=0||!alive(un)||(ref.u&&!alive(ref.u)))return;sfx('punch',.55);
  const an=CARDS[un.id].n;
  if(ref.hero){
    const n=damage(ref,un.atk,un);log(`⚔ ${an} attaque ${P(ref.pi).name} : −${n} ECTS`);
    if(has(un,'vol')&&n)heal(pi,n);
  }else{
    const t=ref.u,tn=CARDS[t.id].n;
    const n=damage(ref,un.atk,un);const back=damage({u:un,pi},t.atk,t);
    if(has(un,'vol')&&n)heal(pi,n);if(has(t,'vol')&&back)heal(ref.pi,back);
    const res=[t.hp<=0||t.dead?`${tn} détruite`:'',un.hp<=0||un.dead?`${an} détruite`:''].filter(Boolean);
    log(`⚔ ${an} attaque ${tn}${n?` (−${n})`:' (bloqué par le bouclier)'}${res.length?' · '+res.join(', '):''}`);
  }
  un.ready=false;un.att=true;cleanup();
}
function startTurn(pi){
  if(!G||G.over)return;
  if(pi===0)G.turn=(G.turn||0)+1;
  G.cur=pi;G.sel=null;G.pend=null;const p=P(pi);
  p.maxMana=Math.min(10,p.maxMana+1);p.mana=p.maxMana;
  p.board.forEach(un=>{un.fresh=false;un.att=false;un.ready=!un.frozen});
  draw(pi);if(p.terr&&CARDS[p.terr].terr.sot)run(CARDS[p.terr].terr.sot,{pi,src:null});cleanup();
  flash(pi===0?'À toi !':'Tour adverse');
  render();
  if(p.ai&&!G.over)aiTurn();
}
function endTurn(){
  if(G.over)return;
  const pi=G.cur,p=P(pi);
  [...p.board].forEach(un=>{if(alive(un)){const d=CARDS[un.id];if(d.eot)run(d.eot,{pi,src:un})}});
  p.board.forEach(un=>un.frozen=false);
  cleanup();render();if(G.over)return;
  const g0=G;setTimeout(()=>{if(G===g0)startTurn(1-pi)},pi===0?350:500);
}
function flash(t){const e=document.createElement('div');e.className='turnflash';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),1150)}

/* =========================================================
   IA
   ========================================================= */
function usefulSpell(d,pi){
  const me=P(pi),en=P(1-pi),eU=en.board.filter(alive).length,aU=me.board.filter(alive).length;
  let any=false;
  for(const a of d.play||[]){
    const to=String(a[a.length-1]);
    if(a[0]==='mana'){const rest=me.hand.filter(id=>id!==d.id);if(rest.some(id=>CARDS[id].c>me.mana-d.c&&CARDS[id].c<=me.mana-d.c+a[1]))any=true;continue}
    if(a[0]==='hurt'){if(me.hp<=12)return false;continue}
    if(a[0]==='heal'){if(me.hp<me.max-2)any=true;continue}
    if(a[0]==='poly'||a[0]==='swapAll'){if(eU>=2)any=true;continue}
    if(to.startsWith('aTag:')||to.startsWith('aFam:')){if(refsOf({pi},to).length)any=true;continue}
    if(['aE','rE','rE2','strong'].includes(to)&&!eU)continue;
    if(['aA','rA','oA'].includes(to)&&!aU)continue;
    if(to==='aU'||to==='aALL'){if(eU>aU)any=true;continue}
    if(a[0]==='frz'&&to==='rE'){if(en.board.some(u=>alive(u)&&!u.frozen))any=true;continue}
    if(a[0]==='kw'&&['rA','aA'].includes(to)){if(me.board.some(u=>alive(u)&&!has(u,a[1])))any=true;continue}
    if(a[0]==='killIf'){if(en.board.some(u=>alive(u)&&COND[a[1]](u)))any=true;continue}
    any=true;
  }
  return any;
}
function validTargets(pi,d){
  const me=P(pi),en=P(1-pi),out=[];
  const tg=d.tg,f=d.tgf?COND[d.tgf]:()=>true;
  if(tg==='E'||tg==='EU'||tg==='U')en.board.filter(alive).filter(f).forEach(u=>out.push({u,pi:1-pi}));
  if(tg==='E')out.push({hero:true,pi:1-pi});
  if(tg==='AU'||tg==='U')me.board.filter(alive).forEach(u=>out.push({u,pi}));
  return out;
}
function aiTarget(pi,d,smart){
  const v=validTargets(pi,d);if(!v.length)return null;
  if(!smart)return rnd(v);
  const a=d.play[0],en=1-pi;
  const enemyU=v.filter(r=>r.u&&r.pi===en),allyU=v.filter(r=>r.u&&r.pi===pi),hero=v.find(r=>r.hero);
  const byAtk=l=>[...l].sort((x,y)=>y.u.atk-x.u.atk||y.u.hp-x.u.hp);
  if(a[0]==='dmg'){
    const n=a[1];
    if(hero&&P(en).hp<=n)return hero;
    const k=byAtk(enemyU.filter(r=>r.u.hp<=n&&!has(r.u,'bouclier')));if(k.length)return k[0];
    if(hero)return hero;
    return enemyU.length?byAtk(enemyU)[0]:null;
  }
  if(a[0]==='frz'){const c=enemyU.filter(r=>!r.u.frozen);return c.length?byAtk(c)[0]:null}
  if(a[0]==='atk1'){const c=enemyU.filter(r=>r.u.atk>1);return c.length?byAtk(c)[0]:null}
  if(a[0]==='atkDown')return enemyU.length?byAtk(enemyU.filter(r=>r.u.atk>0).length?enemyU.filter(r=>r.u.atk>0):enemyU)[0]:null;
  if(['kill','selfdmg'].includes(a[0]))return enemyU.length?byAtk(enemyU)[0]:null;
  if(a[0]==='swap'){const c=enemyU.filter(r=>r.u.atk>r.u.hp);return c.length?byAtk(c)[0]:null}
  if(a[0]==='kw'&&a[1]==='bouclier'){const c=allyU.filter(r=>!has(r.u,'bouclier'));return c.length?byAtk(c)[0]:null}
  if(a[0]==='kw'&&a[1]==='rapide'){const c=allyU.filter(r=>!r.u.ready&&!r.u.att&&!r.u.frozen);return c.length?byAtk(c)[0]:null}
  if(a[0]==='kw'){const c=allyU.filter(r=>!has(r.u,a[1]));return c.length?(a[1]==='garde'?[...c].sort((x,y)=>y.u.hp-x.u.hp):byAtk(c))[0]:null}
  return allyU.length?byAtk(allyU)[0]:null;
}
function aiPickPlay(smart){
  const me=P(1);
  let idx=me.hand.map((id,i)=>i).filter(i=>CARDS[me.hand[i]].c<=me.mana);
  idx=smart?idx.sort((a,b)=>CARDS[me.hand[b]].c-CARDS[me.hand[a]].c):shuffle(idx);
  for(const i of idx){
    const d=CARDS[me.hand[i]];
    if(d.t==='u'){if(me.board.length>=BOARD_MAX)continue;
      if(d.play&&d.play.some(a=>a[0]==='kill'&&a[1]==='oU')){if(P(0).board.length<=me.board.length)continue}
      return{i,target:null}}
    if(d.t==='f'){if(me.terr===me.hand[i])continue;const T=d.terr;const fake=me.board.filter(alive).filter(un=>terrMatch(T,un)).length+me.hand.filter(h=>CARDS[h].t==='u'&&terrMatch(T,{id:h,kw:CARDS[h].kw||[]})).length;if(!T.sot&&fake<1)continue;if(me.terr&&smart&&fake<2)continue;return{i,target:null}}
    if((d.play||[]).length&&d.play.every(x=>['sum','sumBuff','sumR','clone','hurt'].includes(x[0]))&&me.board.length>=BOARD_MAX)continue;
    if(d.tg){const t=aiTarget(1,d,smart);if(!t)continue;return{i,target:t}}
    if(!usefulSpell(d,1))continue;
    return{i,target:null};
  }
  return null;
}
function aiPickAttack(smart){
  const me=P(1),en=P(0);
  const att=me.board.filter(u=>alive(u)&&u.ready&&u.atk>0).sort((a,b)=>b.atk-a.atk);
  if(!att.length)return null;
  const taunts=tauntsOf(0),eu=en.board.filter(alive);
  const un=att[0];
  if(!smart){
    const opts=taunts.length?taunts.map(u=>({u,pi:0})):[...eu.map(u=>({u,pi:0})),{hero:true,pi:0}];
    return{un,ref:rnd(opts)};
  }
  const total=att.reduce((s,u)=>s+u.atk,0);
  if(!taunts.length&&total>=en.hp)return{un,ref:{hero:true,pi:0}};
  if(taunts.length){
    const kill=taunts.filter(t=>un.atk>=t.hp&&!has(t,'bouclier'));
    const t=(kill.length?kill:taunts).sort((a,b)=>a.hp-b.hp)[0];
    return{un,ref:{u:t,pi:0}};
  }
  const good=eu.filter(e=>(un.atk>=e.hp||has(un,'rupture'))&&!has(e,'bouclier')&&(e.atk<un.hp||has(un,'bouclier'))).sort((a,b)=>b.atk-a.atk);
  if(good.length)return{un,ref:{u:good[0],pi:0}};
  const trade=eu.filter(e=>(un.atk>=e.hp||has(un,'rupture'))&&!has(e,'bouclier')&&e.atk>=un.atk+2).sort((a,b)=>b.atk-a.atk);
  if(trade.length)return{un,ref:{u:trade[0],pi:0}};
  return{un,ref:{hero:true,pi:0}};
}
async function aiTurn(){
  const g0=G,dead=()=>G!==g0||!G||G.over;
  G.busy=true;render();await sleep(900);if(dead())return;
  const smart=G.opp.smart;let g=0;
  while(g++<14&&!dead()){const o=aiPickPlay(smart);if(!o)break;await showcase(P(1).hand[o.i],1150);if(dead())return;playCard(1,o.i,o.target);render();await sleep(450)}
  while(g++<40&&!dead()){const o=aiPickAttack(smart);if(!o)break;await animAttack(1,o.un,o.ref);if(dead())return;await sleep(420)}
  if(dead())return;
  await sleep(300);if(dead())return;G.busy=false;endTurn();
}


