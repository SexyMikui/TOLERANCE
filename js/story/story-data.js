/* =========================================================
   MODE HISTOIRE + EXPLORATION DU CAMPUS
   Déplacement : clic droit (ordinateur), toucher le sol (téléphone), flèches / ZQSD
   ========================================================= */
const ROOMS=[
 {id:'cao',n:'Salle CAO',x:2,y:2,w:26,h:36,c:'#2563eb'},
 {id:'dir',n:'Bureau de la direction',x:30,y:2,w:18,h:36,c:'#db2777'},
 {id:'lean',n:'Salle organisation',x:50,y:2,w:20,h:36,c:'#059669'},
 {id:'amphi',n:'Amphi A',x:72,y:2,w:26,h:36,c:'#7c3aed'},
 {id:'atelier',n:'Atelier de productique',x:2,y:52,w:34,h:21,c:'#ea580c'},
 {id:'hall',n:'Hall d\'entrée',x:38,y:52,w:24,h:21,c:'#6b7280'},
 {id:'rdm',n:'Labo RDM',x:64,y:52,w:16,h:21,c:'#7c3aed'},
 {id:'cafet',n:'Cafét\'',x:82,y:52,w:16,h:21,c:'#d97706'},
];
const DECOR_IUT=[
 {card:'Carte Kanban',x:52,y:30,w:6},{card:'Diagramme de Gantt',x:32,y:24,w:7},
 {card:'La Bellotti',x:12,y:63,w:12},{card:'Tour conventionnel',x:27,y:66,w:9},{card:'Centre d\'usinage 5 axes',x:6,y:56,w:8},
 {card:'Maquette numérique 3DEXPERIENCE',x:8,y:24,w:8},{card:'PowerMill',x:20,y:28,w:8},
 {card:'Carte Kanban',x:54,y:24,w:8},{card:'Diagramme d\'Ishikawa',x:63,y:28,w:7},
 {card:'Loi normale',x:88,y:25,w:8},{card:'Banc de traction',x:72,y:58,w:7},{card:'Café du distributeur',x:93,y:58,w:6},
];
const TOUR=[{n:'GMP Angers',c:'#16a34a',k:'tour0',r:'Quart de finale'},{n:'GMP Le Mans',c:'#2563eb',k:'tour1',r:'Demi-finale'},{n:'GMP Rennes',c:'#dc2626',k:'tour2',r:'Finale'}];
const STORY_DUELS={
 matys:{n:'Tysma Boy',av:'🎮',fam:null,rar:['PC','R','E','L'],rew:200,smart:true,card:'Tysma Boy'},
 tour0:{n:'GMP Angers',av:'🟢',fam:null,rar:['C','PC','R','E'],rew:120,smart:true},
 tour1:{n:'GMP Le Mans',av:'🔵',fam:null,rar:['PC','R','E','L'],rew:170,smart:true},
 tour2:{n:'GMP Rennes',av:'🔴',fam:null,rar:['R','E','L','M'],rew:260,smart:true,card:'Trophée du Tournoi des GMP'},
 tech:{n:"Le Technicien d'atelier",av:'🔧',fam:['PRO'],rar:['C','PC','R','E'],rew:90,smart:true,piece:'p_A3',card:"Le Technicien d'atelier"},
 cao:{n:'Sébastien Le Loch',av:'👨‍💻',fam:['CON'],rar:['C','PC','R','E'],rew:100,smart:true,piece:'p_B3',card:'Sébastien Le Loch'},
 lean:{n:'Tony Maurin',av:'🥋',fam:['LEAN'],rar:['C','PC','R','E','L'],rew:110,smart:true,piece:'p_C3',card:'Tony Maurin'},
 maths:{n:'Isabelle Nicolleau',av:'📐',fam:['SCI'],rar:['C','PC','R','E','L'],rew:120,smart:true,piece:'p_D3',card:'Isabelle Nicolleau'},
 rdm:{n:'Éric Foucher',av:'⚙️',fam:['SCI','PRO'],rar:['R','E','L'],rew:150,smart:true,card:'Éric Foucher'},
 richard:{n:'Richard, chef du CROUS',av:'👨‍🍳',fam:['CAMP'],rar:['C','PC','R','E'],rew:130,smart:true,card:'Richard, chef du CROUS'},
 carquefood:{n:'Le patron du CarqueFood',av:'🍔',fam:['CAMP'],rar:['PC','R','E','L'],rew:180,smart:true,card:'Le CarqueFood'},
 regie:{n:'Le régisseur du théâtre',av:'🎭',fam:null,rar:['C','PC','R','E'],rew:120,smart:true},
 cheffe:{n:'Pierre Malige',av:'🚲',fam:null,rar:['PC','R','E','L','M'],rew:250,smart:true,card:'Pierre Malige'},
};
const TL=(id,name,x,y)=>{const c=LIST8.concat(TEACHERS).find(t=>t.n===name)||{};const l=c.look||{};return{id,n:name,x,y,coat:l.coat||'#2563eb',seed:name,hc:l.hc,hs:l.hs,gl:l.gl,tie:l.tie}};
const NPCS_IUT=[
 {id:'deleg',n:'Le Délégué de promo',x:50,y:62,coat:'#db2777',seed:'Délégué de promo'},
 {id:'tech',n:"Le Technicien d'atelier",x:20,y:58,coat:'#ea580c',seed:"Le Technicien d'atelier",helmet:true},
 TL('cao','Sébastien Le Loch',14,14),TL('cheffe','Pierre Malige',39,14),TL('lean','Tony Maurin',58,14),TL('maths','Isabelle Nicolleau',84,14),TL('rdm','Éric Foucher',72,66),
 {id:'cafet',n:'La cafét\'',x:90,y:66,coat:'#d97706',seed:'Cafet'},
];
/* ---- les profs sur le campus ---- */
const TEACH_POS={
 "Benoît Furet":['campus',46,83],"Fred Castells":['campus',62,94],"Hervé Gagneul":['campus',92,70],"Najid Najid":['campus',60,16],
 "Sarah Oueslatti":['iut',22,30],"Pierre de la Morinerie":['iut',8,28],"Olivier Cardin":['iut',66,28],"Younes El Gazi":['iut',80,30],
 "Hugo Noukeu":['hall',40,30],"Sophie Gaillard":['hall',128,54],"Autin Conway":['hall',62,56],
 "Jacky Foucher":['atelier',50,40],"Sébastien Garnier":['atelier',24,56],"Kévin Subrin":['atelier',78,30],"Élodie Paquet":['atelier',86,46]
};
const TEACH_LINES={
 "Jacky Foucher":["Ah, un étudiant motivé ! Tu connais la différence entre une ferrite et une perlite ?","Un duel : si tu gagnes, je te confie ma carte. Elle est Mythique, fais-y attention."],
 "Éric Foucher":["Tu as vérifié le module de ton engrenage ? Et la pression de contact ?","On fait un duel, et on calcule le coefficient de sécurité après."],
 "Sébastien Garnier":["Ta pièce de puzzle est passée sur la Bellotti ? J'espère que tu as fait la simu NCSimul.","Allez, duel. Si tu gagnes, je te donne ma carte."],
 "Fred Castells":["Tu as pensé à l'alternance ? Et à Naval Group ? Vraiment, penses-y.","Un duel pour la peine. Montre-moi ton sérieux."],
 "Sébastien Le Loch":["3DEXPERIENCE n'a aucun secret pour moi. Aucun.","Tu veux ma carte ? Bats-moi. Bon courage."],
 "Kévin Subrin":["Tu as vu la cellule robotisée ? Le Teach Target, c'est tout un art.","Duel ? Mes robots sont prêts."],
 "Élodie Paquet":["Robotique avec Kévin, c'est mon quotidien. Tu as programmé ton IRB ?","Un petit duel ?"],
 "Pierre de la Morinerie":["Ton esquisse est bien contrainte ? Vérifie quand même deux fois.","Duel de conception ?"],
 "Hugo Noukeu":["Salut ! Tranquille ? Ton DDS avance ?","On se fait un duel, sans pression."],
 "Younes El Gazi":["Bonjour ! Prêt pour le prochain TD ?","Un duel pour réviser ?"],
 "Isabelle Nicolleau":["Une intégrale par parties, ça ne fait pas peur à un GMP.","Résous ce duel et ma carte est à toi."],
 "Sarah Oueslatti":["Tu maîtrises la RECHERCHEV ? Et les tableaux croisés dynamiques ?","Duel ? Je calcule tes chances dans Excel."],
 "Sophie Gaillard":["Ton portfolio est à jour ? Et le Projet Voltaire, tu en es où ?","Duel, puis on parle accord du participe passé."],
 "Autin Conway":["Hello! How are you today?","Shall we play a duel? I'll give you my card if you win!"],
 "Hervé Gagneul":["Je suis à la retraite, mais je repasse voir le labo Sanako de temps en temps.","Un duel, en anglais s'il te plaît."],
 "Pierre Malige":["Bonjour ! Tu es venu à vélo ? C'est le mieux pour venir à la Fleuriaye.","Tu connais le Créatelier ? Viens y fabriquer tes projets. Mais d'abord, un duel !"],
 "Olivier Cardin":["Le Lean, ce n'est pas qu'une méthode, c'est un état d'esprit.","Un duel en flux tiré ? Si tu gagnes, ma carte est à toi."],
 "Tony Maurin":["Tu as validé ta ceinture Lean ? La jaune, au moins ?","Duel ! On élimine le gaspillage."],
 "Benoît Furet":["Je repasse en van ! La retraite, c'est la route.","Un duel avant que je reparte ? Accroche-toi."],
 "Najid Najid":["Le… Lean… c'est… la… patience.","Un… duel… ?"],
};
const FAM_OF=n=>{const c=COLL.find(i=>CARDS[i].n===n);return c?CARDS[c].f:'CAMP'};
function teacherNPCs(map){
  return TEACHERS.filter(c=>(TEACH_POS[c.n]||[])[0]===map).map(c=>{const [,x,y]=TEACH_POS[c.n];const l=c.look;
    return{id:'t:'+c.n,n:c.n,x,y,coat:l.coat||FAM[c.f].c,seed:c.n,hc:l.hc,hs:l.hs,gl:l.gl,tie:l.tie}});
}
function teacherDuel(name){
  const c=TEACHERS.find(x=>x.n===name);const f=c.f;
  const rar=c.r==='M'?['R','E','L','M']:c.r==='L'?['PC','R','E','L']:['C','PC','R','E'];
  return{n:name,av:c.e,fam:[f],rar,rew:c.r==='M'?200:c.r==='L'?140:100,smart:true,card:name};
}
const CS=1.8;/* agrandissement du campus : le décor s’étale, les accessoires gardent leur taille */
const CAMPUS_BLD=[
 {n:'IUT de Nantes · Fleuriaye',x:16,y:98,w:64,h:10,c:'#8a2035',ht:17,f:['#ece7e1','#5b8fb9','#8a2035']},
 {n:'Halle technologique',x:82,y:100,w:18,h:28,c:'#8a2035',ht:15,f:['#d9d6d2','#7d9db8','#8a2035']},
 {n:'RU La Fleuriaye',x:1,y:98,w:13,h:14,c:'#d97706',ht:8,f:['#f2e8d5','#78a6cf','#d97706']},
 {n:'Théâtre de la Fleuriaye',x:56,y:46,w:26,h:18,c:'#7c3aed',ht:14,f:['#e8e0f5','#7c6fd6','#7c3aed']},
 {n:'Frac des Pays de la Loire',x:86,y:54,w:12,h:12,c:'#0ea5e9',ht:10,f:['#f5f7fa','#8ab8d8','#0ea5e9']},
 {n:'École de musique',x:6,y:18,w:16,h:9,c:'#db2777',ht:8,f:['#fbe7ef','#86a9d0','#db2777']},
 {n:'Château des Renaudières',x:28,y:2,w:14,h:10,c:'#a16207',ht:11,f:['#e9e1cf','#6b8aa6','#57534e'],roof:1},
 {n:'Manoir des Renaudières',x:48,y:3,w:12,h:8,c:'#a16207',ht:8,f:['#efe6d3','#6b8aa6','#57534e'],roof:1},
 {n:'Médiathèque',x:66,y:2,w:14,h:9,c:'#0891b2',ht:7,f:['#e6f4f7','#7fb2c2','#0891b2']},
 {n:'Pôle d’entreprises',x:112,y:4,w:22,h:14,c:'#475569',ht:12,f:['#e5e7eb','#6aa5d6','#475569']},
 {n:'Bureaux Fleuriaye',x:142,y:4,w:22,h:14,c:'#475569',ht:10,f:['#eceae6','#6aa5d6','#334155']},
 {n:'Super U',x:122,y:34,w:34,h:18,c:'#2563eb',ht:10,f:['#e9edf2','#6aa5d6','#2563eb']},
 {n:'CarqueFood · halle à manger',x:160,y:36,w:14,h:14,c:'#ea580c',ht:8,f:['#f3e2cf','#7fb0d8','#ea580c']},
 {n:'Pharmacie de la Fleuriaye',x:162,y:60,w:12,h:8,c:'#16a34a',ht:6,f:['#ecfdf5','#7fb0d8','#16a34a']},
 {n:'Résidence étudiante',x:120,y:94,w:14,h:22,c:'#0d9488',ht:18,f:['#e6f2ef','#7fb2c2','#0d9488']},
 {n:'Résidence Altaïr',x:142,y:94,w:14,h:20,c:'#64748b',ht:16,f:['#ece9e4','#7d9db8','#475569']},
 {n:'Résidence Aldebaran',x:164,y:94,w:14,h:22,c:'#64748b',ht:16,f:['#efe9e1','#7d9db8','#475569']},
];
const BSTYLE={'IUT de Nantes · Fleuriaye':['ribbon','#f5f2ec','#3f74a3','#8a2035',19],'Halle technologique':['cladding','#aeb8c3','#5d8fb8','#8a2035',17],'RU La Fleuriaye':['wood','#b9844f','#5d8fb8','#d97706',10],
 'Théâtre de la Fleuriaye':['curtain','#3d3a40','#6a7480','#57534e',22],'Frac des Pays de la Loire':['ribbon','#fafafa','#6fa7cf','#0ea5e9',18],'École de musique':['brick','#a8553b','#557fa8','#db2777',18],
 'Château des Renaudières':['stone','#ede2c9','#5f7f99','#57534e',19],'Manoir des Renaudières':['stone','#efe5ce','#5f7f99','#57534e',15],'Médiathèque':['wood','#c79459','#5d97b8','#0891b2',10],
 'Pôle d’entreprises':['curtain','#d4d8dd','#4b82b3','#475569',27],'Bureaux Fleuriaye':['curtain','#d9d6d0','#5a7f9e','#334155',26],'Super U':['shop','#eef1f5','#5d8fb8','#e2001a',12],
 'CarqueFood · halle à manger':['wood','#a8753f','#6aa5d6','#ea580c',10],'Pharmacie de la Fleuriaye':['shop','#f4f7f4','#6aa5d6','#16a34a',9],'Résidence étudiante':['housing','#f1f2ee','#5d8fb8','#c48a52',34],
 'Résidence Altaïr':['housing','#e9e3da','#5d8fb8','#a0703f',34],'Résidence Aldebaran':['housing','#efe9e1','#5d8fb8','#7c5a3c',34]};
const DECOR_CAMPUS=[{card:'Le van de Benoît Furet',x:52,y:79,w:8},{card:'Le vélo de Pierre Malige',x:60,y:92.5,w:5},{card:'Bus vers Carquefou',x:82,y:84,w:7}];
const DECOR_HALL=[{card:'Café du distributeur',x:158,y:16,w:6},{card:'Maquette numérique 3DEXPERIENCE',x:74,y:30,w:8},{card:'Course en Cours',x:132,y:62,w:9},{card:'Robot marcheur',x:146,y:62,w:8},{card:'Diplôme du BUT GMP',x:118,y:62,w:7},{card:'Soutenance',x:50,y:22,w:7},{card:"La Verrière de l'IUT",x:128,y:11,w:9}];
const DECOR_ATELIER=[{card:'Robot ABB IRB',x:72,y:10,w:10},{card:'Le Portique Orange',x:84,y:10,w:12},{card:'Cobot',x:74,y:52,w:8},{card:'Machine à mesurer 3D',x:8,y:44,w:10},{card:'Le Créatelier',x:34,y:58,w:10}];
const MACHINES=[
 {id:'bellotti',n:'La Bellotti',part:'Pièce de puzzle',mult:3,game:'profile',x:15,y:18},
 {id:'5axes',n:"Centre d'usinage 5 axes",part:'Roue de turbine',mult:4,game:'gamme',x:30,y:18},
 {id:'tourcn',n:'Tour CN',part:'Arbre épaulé',mult:2,game:'needle',speed:1.1,tol:[.32,.2,.12],x:13,y:34},
 {id:'fraiseuse',n:'Fraiseuse conventionnelle',part:'Bride de serrage',mult:2.5,game:'cote',x:29,y:34},
 {id:'imp3d',n:'Impression 3D géante',part:'Prototype',mult:1.5,game:'stack',x:62,y:62},
];
const machNPCs=()=>MACHINES.map(mc=>({id:'mach:'+mc.id,n:mc.n,x:mc.x,y:mc.y,mach:mc}));

const TOQUE=`<path d="M-10 -8 C-14 -22 -4 -20 -2 -20 C0 -26 8 -24 7 -19 C14 -20 13 -10 10 -8Z" fill="#fff" stroke="#1f2430" stroke-width="1.4"/><rect x="-10" y="-9" width="20" height="4" fill="#fff" stroke="#1f2430" stroke-width="1.2"/>`;
const CHARL=`<path d="M-12 -2 C-13 -17 13 -17 12 -2 C6 -5 -6 -5 -12 -2Z" fill="rgba(255,255,255,.85)" stroke="#94a3b8" stroke-width="1"/>`;
const DEST={campus:["le parking de l'IUT",{x:43,y:69}],bk:['le Burger King',{x:50,y:62}],bourg:['le centre de Carquefou',{x:50,y:62}],guinguette:['la guinguette de Port-Jean',{x:70,y:62}],tournoi:['le Tournoi des GMP',{x:50,y:62}]};
const MEG_POS={campus:{x:43,y:65},bk:{x:16,y:64},bourg:{x:14,y:64},guinguette:{x:88,y:64},tournoi:{x:14,y:64}};
const megNPC=map=>({id:'megane',n:'La Mégane d’Amaury',...MEG_POS[map],car:true,coat:'#1d4ed8',seed:'megane'});
const CARSVG=`<g transform="translate(0 6)"><path d="M-23 34 V28 Q-22 24 -15 23 L-8 15 Q-5 12 3 12 H9 Q15 13 19 20 L23 23 Q25 24 25 28 V34Z" fill="#1d4ed8" stroke="#1f2430" stroke-width="1.6"/><path d="M-6 17 Q-4 15 2 15 V22 H-11Z" fill="#bfe3f5"/><path d="M4 15 H9 Q13 16 16 22 H4Z" fill="#bfe3f5"/><circle cx="-13" cy="34" r="5" fill="#1f2430"/><circle cx="-13" cy="34" r="2" fill="#94a3b8"/><circle cx="15" cy="34" r="5" fill="#1f2430"/><circle cx="15" cy="34" r="2" fill="#94a3b8"/><rect x="21" y="25" width="4" height="2.4" fill="#facc15"/></g>`;
const PCAP=`<path d="M-11 -6 C-11 -15 11 -15 11 -6Z" fill="#1e3a8a" stroke="#1f2430" stroke-width="1.4"/><rect x="-12" y="-7" width="24" height="3" rx="1" fill="#0f172a"/><circle cx="0" cy="-10" r="2" fill="#facc15"/>`;
function drive(to){
  const [nm,sp]=DEST[to];const ov=document.createElement('div');ov.className='drive';
  ov.innerHTML=`<div class="road"></div><svg class="dcar" viewBox="-26 0 52 46">${CARSVG}</svg><p>En route vers ${nm}…</p>`;document.body.appendChild(ov);
  setTimeout(()=>{switchMap(to,{...sp})},900);setTimeout(()=>{ov.classList.add('out')},1500);setTimeout(()=>ov.remove(),2000);
}
function megScript(){
  const here=ST.map;const opts=Object.keys(DEST).filter(k=>k!==here);
  return{lines:[here==='campus'?"La Mégane d’Amaury. Il t’a laissé les clés sur la roue avant.":"La Mégane t’attend. On bouge ?","Où est-ce qu’on va ?"],
    choices:[...opts.map(k=>({t:DEST[k][0].replace(/^le |^la /,'').replace(/^./,c=>c.toUpperCase()),go:()=>({lines:[`Ceinture bouclée, direction ${DEST[k][0]} !`],end:()=>drive(k)})})),{t:'Rester ici',go:()=>({lines:["Une autre fois."]})}]};
}
const MATYS=()=>{const c=Object.values(CARDS).find(x=>x.stu&&x.stu.pre==='Matys'&&x.stu.nom==='ROUX');return{coat:c?GRP_COL[c.stu.g]:'#2563eb',seed:c?c.n:'Matys'}};
let MRC=null;
function mrcPair(){if(!MRC||!CARDS[MRC[0]]){const s=stS();const seen=s.mrcSeen||(s.mrcSeen={});const ids=shuffle(STUDENT_IDS.filter(id=>CARDS[id]));const mn=Math.min(...ids.map(id=>seen[id]||0));
    let pool=ids.filter(id=>(seen[id]||0)===mn);if(pool.length<2)pool=pool.concat(ids.filter(id=>(seen[id]||0)===mn+1));pool=shuffle(pool);const a=pool[0];const b=pool.find(id=>id!==a&&id!==s.mrcLastA&&id!==s.mrcLastB)||pool[1];
    MRC=[a,b];seen[a]=(seen[a]||0)+1;seen[b]=(seen[b]||0)+1;s.mrcLastA=a;s.mrcLastB=b;try{save()}catch(e){}}return MRC}
function SN(c){return c&&c.stu?c.stu.pre+' '+c.stu.nom.split('--')[0]:c?c.n:''}
const SUAPS_T=[['muscu','🏋️ Musculation',['fra','phy']],['cardio','🏃 Cardio',['vit']],['lutte','🤼 Lutte',['lut']],['boxe','🥊 Boxe',['tec','fra']],['def','🛡 Défense',['def']]];
function openSuaps(){const day=new Date().toDateString();if(!S.suaps)S.suaps={};let pick=(MRC&&MRC[0])||STUDENT_IDS[0],tr=null;
  const html=()=>`<div class="mbox suaps"><h3>🏟 SUAPS · entraînement</h3><p>Un entraînement par élève et par jour. Coût : 15 🎟 (tu en as ${S.t}).</p><select id="suS">${mrcOpts(pick)}</select><div class="chips">${SUAPS_T.map(([k,l])=>`<button class="chip ${tr===k?'on':''}" data-tr="${k}">${l}</button>`).join('')}</div><p class="bmsg" id="suM">${S.suaps[pick]===day?'⏳ Cet élève s’est déjà entraîné aujourd’hui.':'Choisis un entraînement.'}</p><div class="acts"><button class="btn" data-x>Fermer</button><button class="btn pri" id="suGo">S’entraîner</button></div></div>`;
  const draw=()=>{modal(html());$('#suS').onchange=e=>{pick=e.target.value;draw()};document.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{tr=b.dataset.tr;draw()});
    $('#suGo').onclick=()=>{if(!tr){toast('Choisis un entraînement');return}if(S.suaps[pick]===day){toast('Déjà entraîné aujourd’hui !');return}if(S.t<15){toast('Pas assez de tickets');return}
      S.t-=15;S.suaps[pick]=day;const T=SUAPS_T.find(x=>x[0]===tr);const st=statsOf(pick);const d={};T[2].forEach(k=>{const g=st[k]>=90?1:st[k]>=80?1+(Math.random()<.5?1:0):2+(Math.random()<.4?1:0);d[k]=g});adjStats(pick,d);qProg&&qProg('suaps');sfx('crowd',.5);
      modal(`<div class="mbox"><div style="font-size:48px">💪</div><h3>${SN(CARDS[pick])} sort de la séance</h3><p class="fprog">📈 ${fmtD(d)}<br>Note globale : ${statsOf(pick).ovr}</p><div class="acts"><button class="btn" data-x>Super</button></div></div>`)}};
  draw()}
function mrcOpts(sel){return STUDENT_IDS.filter(id=>CARDS[id]&&CARDS[id].stu).map(id=>[id,statsOf(id)]).sort((x,y)=>(y[1]?y[1].ovr:0)-(x[1]?x[1].ovr:0)).map(([id,st])=>`<option value="${id}" ${id===sel?'selected':''}>${CARDS[id].stu.pre} ${CARDS[id].stu.nom.split('--')[0]} · ${st?st.ovr:'?'}</option>`).join('')}
function openBet(){
  const [A,B]=mrcPair(),prA=mrcProb(A,B);const od=p=>Math.max(1.1,Math.round(.9/p*10)/10);const oA=od(prA),oB=od(1-prA);
  const fx=v=>String(v).replace('.',',');const s=stS();let pick=null,stake=0;
  const card=(id,o,cls,lbl)=>{const c=CARDS[id];return `<div class="bf ${cls}" data-pick="${id}"><div class="bav"><svg viewBox="-24 -18 48 60">${avatar(c.n,{x:0,y:0,coat:cls==='red'?'#dc2626':'#2563eb',goggles:false})}</svg><i>🥊</i></div><b>${c.stu.pre} ${c.stu.nom.split('--')[0]}</b><small>Groupe ${c.stu.g} · ${lbl}</small><span class="bst"><b class="bovr">${statsOf(id).ovr}</b> <span class="bform">${statsOf(id).style} · forme ${'🔥'.repeat(hsh(id+'f'+(s.mrcN||0))%4)||'—'}</span></span><span class="bstats">${SKEYS.map(([k,l])=>`<i>${l} <b>${statsOf(id)[k]}</b></i>`).join('')}</span><span class="bpct">${Math.round((id===A?prA:1-prA)*100)} % de chances de gagner</span><span class="odd">cote ${fx(o)}</span></div>`};
  modal(`<div class="mbox bet"><h3>🥊 MRC League · combat n°${(s.mrcN||0)+1}</h3><p>Combat de MMA amical (gants ouverts, arbitre, on tape quand ça serre). Les stats sur 100 décident de la cote. Choisis ton combattant et ta mise.</p>
   <div class="bfs">${card(A,oA,'red','coin rouge')}<div class="vs">VS</div>${card(B,oB,'blue','coin bleu')}</div>
   <div class="stakes">${[10,25,50,100].map(v=>`<button class="chip" data-st="${v}" ${S.t<v?'disabled':''}>${v} 🎟</button>`).join('')}</div>
   <p class="bmsg" id="bmsg">Tu as 🎟 ${S.t}. Paris gagnés : ${s.mrcW||0}.</p>
   <details class="bchoose"><summary>🎯 Choisir le combat</summary><div class="bsel"><select id="bselA">${mrcOpts(A)}</select><b>VS</b><select id="bselB">${mrcOpts(B)}</select></div><button class="btn" id="bset">Lancer ce combat</button></details><div class="acts"><button class="btn" data-x>Fermer</button><button class="btn" id="bskip">Combat suivant</button><button class="btn pri" id="bgo" disabled>Parier</button></div></div>`);
  const upd=()=>{$('#bgo').disabled=!(pick&&stake&&S.t>=stake);if(pick&&stake){const o=pick===A?oA:oB;$('#bmsg').innerHTML=`Mise ${stake} 🎟 sur <b>${CARDS[pick].stu.pre}</b> · gain possible <b>${Math.round(stake*o)} 🎟</b>`}};
  document.querySelectorAll('[data-pick]').forEach(e=>e.onclick=()=>{pick=e.dataset.pick;document.querySelectorAll('[data-pick]').forEach(x=>x.classList.toggle('on',x===e));upd()});
  document.querySelectorAll('[data-st]').forEach(e=>e.onclick=()=>{stake=+e.dataset.st;document.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',x===e));upd()});
  $('#bset').onclick=()=>{const a=$('#bselA').value,b=$('#bselB').value;if(a===b){toast('Choisis deux combattants différents');return}MRC=[a,b];if(T3)T3.force=true;closeModal();renderStory();setTimeout(openBet,80)};
  $('#bskip').onclick=()=>{s.mrcN=(s.mrcN||0)+1;MRC=null;if(T3)T3.force=true;save();closeModal();renderStory();setTimeout(openBet,80)};
  $('#bgo').onclick=()=>{if(!pick||!stake||S.t<stake)return;S.t-=stake;save();liveFight(A,B,prA,pick,stake,pick===A?oA:oB)};
}
function mrcPow(id){const st=statsOf(id);const c=CARDS[id];return st?st.ovr+(hsh(id+'f'+(stS().mrcN||0))%7)-3:c.a*1.25+c.h}
function mrcProb(A,B){return Math.min(.93,Math.max(.07,1/(1+Math.exp(-(mrcPow(A)-mrcPow(B))/11))))}
/* ===== sons (Web Audio, synthétisés) ===== */
const SFX={ctx:null,on:true};
function sfxCtx(){if(!SFX.on)return null;if(!SFX.ctx){try{SFX.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){SFX.on=false;return null}}if(SFX.ctx.state==='suspended')SFX.ctx.resume();return SFX.ctx}
function noiseBuf(ctx,dur){const b=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function sfx(kind,vol=1){if(kind==='crowd'&&typeof T3!=='undefined'&&T3&&T3.fight)T3.fight.hype=Math.max(T3.fight.hype||0,1.2*vol);const ctx=sfxCtx();if(!ctx||(S&&S.mute))return;const t=ctx.currentTime;const out=ctx.createGain();out.gain.value=.5*vol;out.connect(ctx.destination);
  const thud=(f,d,g)=>{const o=ctx.createOscillator(),e=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.4,t+d);e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(e);e.connect(out);o.start(t);o.stop(t+d)};
  const hiss=(d,fq,g,q=1)=>{const s=ctx.createBufferSource();s.buffer=noiseBuf(ctx,d);const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=fq;f.Q.value=q;const e=ctx.createGain();e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(e);e.connect(out);s.start(t)};
  if(kind==='punch'){thud(110,.16,1);hiss(.08,1800,.6,.8)}
  if(kind==='heavy'){thud(80,.3,1.3);hiss(.14,900,.9,.6)}
  if(kind==='kick'){thud(140,.12,.8);hiss(.12,2600,.8,.5)}
  if(kind==='block'){thud(220,.08,.5);hiss(.05,3200,.3)}
  if(kind==='whoosh')hiss(.18,1400,.25,.4);
  if(kind==='fall'){thud(60,.5,1.4);hiss(.3,400,.6,.5)}
  if(kind==='bell'){[880,1320].forEach((f,i)=>{const o=ctx.createOscillator(),e=ctx.createGain();o.frequency.value=f;e.gain.setValueAtTime(.35/(i+1),t);e.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(e);e.connect(out);o.start(t);o.stop(t+1.6)})}
  if(kind==='crowd'){const s=ctx.createBufferSource();s.buffer=noiseBuf(ctx,2.2);const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=700;f.Q.value=.4;const e=ctx.createGain();e.gain.setValueAtTime(.001,t);e.gain.linearRampToValueAtTime(.5,t+.25);e.gain.exponentialRampToValueAtTime(.001,t+2.2);s.connect(f);f.connect(e);e.connect(out);s.start(t)}
  if(kind==='card'){hiss(.07,4000,.25,1.2);thud(300,.06,.2)}
}
