const QL=n=>{const c=COLL.map(i=>CARDS[i]).find(x=>x.n===n);const l=c.look;return{coat:l.coat,hs:l.hs,hc:l.hc,seed:n}};
const SAT=(x,y,lbl,W=100,H=75,c)=>`<div class="rlab ${c?'':'dark'}" style="left:${x/W*100}%;top:${y/H*100}%;${c?'color:'+c:''}">${lbl}</div>`;
const MAPS={
 iut:{name:'Département GMP · intérieur',svg:()=>svgIUT(),labels:()=>ROOMS.map(r=>`<div class="rlab" style="left:${r.x+1}%;top:${(r.y+1.6)/75*100}%;color:${r.c}">${r.n}</div>`).join(''),
   npcs:()=>[...NPCS_IUT,...teacherNPCs('iut'),...(ST?ST.studs.iut:[])],decor:DECOR_IUT,exits:[{x:50,y:73,r:3.5,to:'hall',spawn:{x:18,y:40},label:'Hall'},{x:96.5,y:71,r:2.2,to:'cachee',spawn:{x:50,y:50},label:'???',hidden:true}],start:{x:50,y:66}},
 campus:{name:'Quartier de la Fleuriaye · Carquefou',W:200,H:150,svg:()=>svgCampus(),
   labels:()=>CAMPUS_BLD.map(b=>SAT(b.x+1,b.y+2.4,b.n,200,150,b.c)).join('')+SAT(20,90.5,'Avenue du Pr Jean Rouxel',200,150)+SAT(106,40,'Boulevard Ampère',200,150)+SAT(128,82,'Rue Thomas Edison',200,150)+SAT(8,11,'Allée des Renaudières',200,150)
     +SAT(124,24,'Rue Léonard de Vinci',200,150)+SAT(166,24,'Route de Sucé',200,150)+SAT(8,50,'Parking de l’IUT',200,150)+SAT(108,76,'Rond-point de la Fleuriaye',200,150)+SAT(8,31,'Parc des Renaudières',200,150)+SAT(124,57,'Parking Super U',200,150)+SAT(20,134,'Marais de l’Étang Hervé',200,150)+SAT(146,124,'Centre aquatique (chantier)',200,150)+SAT(64,30,'Jardin de la Fleuriaye',200,150)
     +`<div class="busstop" style="left:${80/2}%;top:${92/150*100}%">🚌 « Fleuriaye » · 75 · 85 · E5</div><div class="maptag">Plan d'après les adresses et coordonnées GPS réelles</div>`,
   npcs:()=>[megNPC('campus'),...teacherNPCs('campus')],decor:DECOR_CAMPUS,
   exits:[{x:72,y:96.5,r:2.5,to:'hall',spawn:{x:90,y:66},label:'IUT',zone:[16,98,64,12]},{x:7,y:96.5,r:2.5,to:'ru',spawn:{x:50,y:66},label:'RU',zone:[1,98,13,14]},{x:167,y:51,r:2.5,to:'food',spawn:{x:50,y:66},label:'CarqueFood',zone:[160,36,14,14]},
     {x:69,y:65,r:2.5,to:'theatre',spawn:{x:50,y:66},label:'Théâtre',zone:[56,46,26,18]},{x:139,y:53,r:2.5,to:'store',spawn:{x:24,y:100},label:'Super U',zone:[122,34,34,18]},{x:2.5,y:14,r:3,to:'guinguette',spawn:{x:90,y:40},label:'Port-Jean · Erdre'}],start:{x:72,y:92}},
 hall:{name:'Hall de l\'IUT · atrium',W:180,svg:()=>svgHall(),labels:()=>SAT(1,4,'Coursives',180)+SAT(60,2,'Grande verrière',180)+SAT(104,30,'Accueil',180)+SAT(18,62,'Espace détente',180)+SAT(140,62,'Expo projets',180),
   npcs:()=>[...teacherNPCs('hall'),{id:'kass',n:'Kassandra',x:146,y:40,...QL('Kassandra')},{id:'mich',n:'Michel',x:156,y:46,...QL('Michel')},...(ST?ST.studs.hall:[])],decor:DECOR_HALL,
   exits:[{x:90,y:73,r:3.5,to:'campus',spawn:{x:72,y:92},label:'Sortie'},{x:9,y:40,r:3.5,to:'iut',spawn:{x:50,y:66},label:'Département GMP'},{x:171,y:40,r:3.5,to:'atelier',spawn:{x:50,y:66},label:'Halle techno'},{x:138,y:9,r:3.5,to:'ru',spawn:{x:12,y:40},label:'RU · par la verrière'},{x:150,y:73,r:3.5,to:'mrc',spawn:{x:50,y:62},label:'MRC League'}],start:{x:90,y:66}},
 atelier:{name:'Halle technologique · atelier',svg:()=>svgAtelier(),labels:()=>SAT(44,2,'Stockage vertical')+SAT(70,2,'Cellules robotisées')+SAT(4,2,'Usinage')+SAT(4,40,'Métrologie')+SAT(32,54,'Créatelier'),
   npcs:()=>[...teacherNPCs('atelier'),...machNPCs()],decor:DECOR_ATELIER,exits:[{x:50,y:73,r:3.5,to:'hall',spawn:{x:164,y:40},label:'Hall'}],start:{x:50,y:66}},
 ru:{name:'Restaurant universitaire La Fleuriaye',svg:()=>svgRU(),labels:()=>SAT(30,1.2,'Self-service')+SAT(80,29,'Caisse')+SAT(2,30,'Verrière')+SAT(36,66,'Tri des plateaux'),
   npcs:()=>[{id:'ru',n:'Richard, chef du CROUS',x:50,y:17,coat:'#e2e8f0',seed:'Richard CROUS',hs:0,hc:'#5b5b5b',extra:TOQUE},
     {id:'crous1',n:'Collègue du self',x:28,y:17,coat:'#e2e8f0',seed:'Crous Annie',hs:5,hc:'#7a4a26',extra:CHARL},{id:'crous2',n:'Collègue des desserts',x:72,y:17,coat:'#e2e8f0',seed:'Crous Nadia',hs:5,hc:'#141414',extra:CHARL},
     {id:'crous3',n:'Collègue de la caisse',x:85,y:40,coat:'#e11d48',seed:'Crous Sylvie',hs:3,hc:'#b5772e'},{id:'stag',n:'Le stagiaire du CROUS',x:64,y:58,coat:'#e11d48',seed:'stagiaire crous',hs:2},...(ST?ST.studs.ru:[])],
   decor:[{card:'Plateau du RU',x:40,y:26,w:8}],exits:[{x:50,y:73,r:3.5,to:'campus',spawn:{x:7,y:92},label:'Sortie'},{x:4,y:40,r:3.5,to:'hall',spawn:{x:138,y:16},label:'IUT · verrière'}],start:{x:50,y:66}},
 food:{name:'CarqueFood · halle à manger',svg:()=>svgFood(),labels:()=>['Burgers','Pizzas','Crêpes','Poké'].map((t,i)=>SAT(6+i*24,3,t)).join(''),
   npcs:()=>[{id:'carquefood',n:'Le patron du CarqueFood',x:50,y:22,coat:'#ea580c',seed:'Patron CarqueFood'},{id:'foodfan',n:'Un habitué',x:22,y:52,coat:'#2563eb',seed:'habitue'}],
   decor:[{card:'Le CarqueFood',x:40,y:30,w:20}],exits:[{x:50,y:73,r:3.5,to:'campus',spawn:{x:167,y:55},label:'Sortie'}],start:{x:50,y:66}},
 theatre:{name:'Théâtre de la Fleuriaye',svg:()=>svgTheatre(),labels:()=>SAT(44,3,'Scène'),
   npcs:()=>[{id:'regie',n:'Le régisseur',x:50,y:18,coat:'#7c3aed',seed:'regisseur'}],decor:[],exits:[{x:50,y:73,r:3.5,to:'campus',spawn:{x:69,y:69},label:'Sortie'}],start:{x:50,y:66}},
 mrc:{name:'MRC League · salle de combat',svg:()=>svgMRC(),labels:()=>SAT(42,1.2,'MRC LEAGUE')+SAT(74,46,'Paris'),
   npcs:()=>{const f=mrcPair();return[{id:'book',n:'Le bookmaker',x:80,y:54,coat:'#16181d',seed:'bookmaker mrc',hs:0,tie:true,gl:true},{id:'refmrc',n:"L'arbitre",x:50,y:16,coat:'#f8fafc',seed:'arbitre mrc',hs:0,tie:true},
     {id:'recA',n:'Tableau des records',x:22,y:5,board:1},{id:'recB',n:'Tableau des records',x:78,y:5,board:1},{id:'suaps',n:'Coach du SUAPS',x:22,y:58,coat:'#0ea5e9',seed:'coach suaps',hs:6,topT:'polo',pants:'#16181d',pantsT:'jogging'},{id:'mrcA',sid:f[0],n:SN(CARDS[f[0]])+' (coin rouge)',x:43,y:30,coat:'#dc2626',seed:CARDS[f[0]].n,gloves:'#dc2626',fight:1,topT:'nu',build:.98+((statsOf(f[0])||{phy:60}).phy-50)/330,pantsT:'short',pants:'#991b1b',shoesT:'nus'},{id:'mrcB',sid:f[1],n:SN(CARDS[f[1]])+' (coin bleu)',x:57,y:30,coat:'#2563eb',seed:CARDS[f[1]].n,gloves:'#2563eb',fight:-1,topT:'nu',build:.98+((statsOf(f[1])||{phy:60}).phy-50)/330,pantsT:'short',pants:'#1e3a8a',shoesT:'nus'},...(ST?ST.studs.mrc:[])]},
   decor:[{card:'Gants de boxe',x:10,y:44,w:7}],exits:[{x:50,y:73,r:3.5,to:'hall',spawn:{x:150,y:66},label:'Hall'}],start:{x:50,y:62}},
 cachee:{name:'??? · salle cachée',svg:()=>svgCachee(),labels:()=>SAT(40,2,'Tysma Boy Fan Zone'),
   npcs:()=>[{id:'matys',n:'Matys',x:50,y:30,coat:MATYS().coat,seed:MATYS().seed,hs:1,phones:true}],
   decor:[{card:'Manette de jeu',x:20,y:44,w:7},{card:'Lumières RGB',x:78,y:44,w:7},{card:'La bouteille de Matys',x:60,y:30,w:5}],exits:[{x:50,y:73,r:3.5,to:'iut',spawn:{x:94,y:66},label:'Sortir'}],start:{x:50,y:50}},
 bk:{name:'Burger King',svg:()=>svgBK(),labels:()=>SAT(30,1.2,'Comptoir')+SAT(4,22,'Bornes')+SAT(70,40,'Salle')+SAT(4,56,'Parking'),
   npcs:()=>[megNPC('bk'),{id:'bkcrew',n:'Équipier du comptoir',x:40,y:17,coat:'#dc2626',seed:'equipier bk',hs:1,extra:PCAP.replace(/#1e3a8a/g,'#dc2626').replace(/#facc15/g,'#f59e0b')},{id:'bkcrew2',n:'Équipière en cuisine',x:62,y:17,coat:'#dc2626',seed:'equipiere bk',hs:5},...(ST?ST.studs.bk:[])],
   decor:[{card:'Menu burger-frites',x:30,y:2,w:8},{card:'Borne de commande',x:4,y:26,w:7}],exits:[],start:{x:50,y:62}},
 bourg:{name:'Centre de Carquefou',svg:()=>svgBourg(),labels:()=>SAT(4,2,'Mairie')+SAT(40,2,'Boulangerie')+SAT(70,2,'Presse')+SAT(44,34,'Place')+SAT(80,40,'Pharmacie'),
   npcs:()=>[megNPC('bourg'),{id:'boul',n:'La boulangère',x:46,y:18,coat:'#f8fafc',seed:'boulangere',hs:5},{id:'papi',n:'Le papi du banc',x:28,y:44,coat:'#78716c',seed:'papi carquefou',hs:0,hc:'#d4d4d4',gl:true},{id:'velo',n:'La cycliste',x:72,y:56,coat:'#16a34a',seed:'cycliste',helmet:true},...(ST?ST.studs.bourg:[])],
   decor:[{card:'Centre de Carquefou',x:60,y:40,w:8}],exits:[],start:{x:50,y:62}},
 guinguette:{name:'La Cabane de Port-Jean · guinguette',svg:()=>svgGuinguette(),labels:()=>SAT(2,2,"L'Erdre")+SAT(46,4,'La Cabane')+SAT(78,26,'Vignes')+SAT(8,52,'Base nautique')+SAT(50,46,'Scène'),
   npcs:()=>[megNPC('guinguette'),{id:'serveur',n:'Le serveur de la Cabane',x:52,y:24,coat:'#a16207',seed:'serveur cabane',hs:2},{id:'musicien',n:'La chanteuse du concert',x:58,y:52,coat:'#be185d',seed:'chanteuse',hs:3},
     {id:'kayak',n:'Le moniteur de kayak',x:18,y:46,coat:'#0ea5e9',seed:'moniteur kayak',hs:1},...(()=>{const c=STUDENTS.find(c=>c.stu.nom.startsWith('HENRY'));return c?[{id:c.id,n:c.stu.pre,x:36,y:30,coat:GRP_COL[c.stu.g],seed:c.n,bottle:'vodka'}]:[]})(),{id:'flic1',n:'Policier',x:80,y:52,coat:'#1e3a8a',seed:'policier un',pcap:true,hs:0},{id:'flic2',n:'Policière',x:84,y:56,coat:'#1e3a8a',seed:'policiere deux',pcap:true,hs:5},...(ST?ST.studs.guinguette:[])],
   decor:[{card:'Concert à la guinguette',x:52,y:40,w:8}],exits:[{x:97,y:40,r:3,to:'campus',spawn:{x:7,y:14},label:'Allée des Renaudières · IUT'}],start:{x:70,y:62}},
 tournoi:{name:'Tournoi des GMP · gymnase',svg:()=>svgTournoi(),labels:()=>SAT(40,1.2,'Tableau du tournoi')+SAT(4,22,'Tribune')+SAT(76,22,'Buvette'),
   npcs:()=>[megNPC('tournoi'),{id:'arbitre',n:'Arbitre du tournoi',x:50,y:20,coat:'#16181d',seed:'arbitre tournoi',hs:0,tie:true},...TOUR.map((t,i)=>({id:'tour'+i,n:t.n,x:30+i*20,y:44,coat:t.c,seed:t.n,hs:i*2%6,goggles:true})),...(ST?ST.studs.tournoi:[])],
   decor:[{card:'Tournoi des GMP',x:44,y:2,w:10}],exits:[],start:{x:50,y:62}},
 store:{name:'Supermarché',svg:()=>svgStore(),labels:()=>['Frais','Épicerie','Boissons','Bricolage','Hygiène'].map((t,i)=>SAT(8+i*18,3,t)).join('')+SAT(66,52,'Caisses')+SAT(1,44,'Crêpes Whaou')+SAT(36,44,'Red Bull')+SAT(84,20,'Caresse Antillaise'),
   npcs:()=>[{id:'cashier',n:'La caisse',x:76,y:62,coat:'#dc2626',seed:'caisse'},{id:'brico',n:'Rayon bricolage',x:74.5,y:30,coat:'#16a34a',seed:'brico'},...(ST?ST.studs.store:[])],
   decor:[{card:'Crêpes Whaou !',x:2,y:46,w:9},{card:'Canette de Red Bull',x:38,y:46,w:7},{card:'Caresse Antillaise',x:86,y:22,w:8}],exits:[{x:20,y:73,r:3.5,to:'campus',spawn:{x:139,y:57},label:'Sortie'}],start:{x:20,y:66}},
};
const PIECES=['p_A3','p_B3','p_C3','p_D3'];
let ST=null;
const MAP=()=>MAPS[ST.map];

function stS(){const s=S.story||(S.story={won:{},pos:{x:50,y:66},intro:0,cafe:0});if(!s.posm)s.posm={iut:s.pos||{x:50,y:66},campus:{x:72,y:92}};if(!s.map)s.map='iut';if(s.cv!==21){s.cv=21;s.posm.campus={x:72*1.8,y:92*1.8}}if(!s.tw)s.tw={};return s}
function piecesFound(){const s=stS();return ['tech','cao','lean','maths'].filter(k=>s.won[k]).length}

function npcScript(id){
  const s=stS(),w=s.won,np=piecesFound();
  if(id.startsWith('tour')&&TOUR[+id.slice(4)]){const i=+id.slice(4),t=TOUR[i],r=s.tour||0;
    if(i<r)return{lines:[`Bien joué, ${t.n} s'incline. Bonne suite de tournoi !`]};
    if(i>r)return{lines:[`On se retrouve en ${t.r.toLowerCase()}… si tu y arrives.`]};
    return{lines:[`${t.r} du Tournoi des GMP. ${t.n} contre Nantes !`,"Que le meilleur deck gagne."],duel:t.k};}
  if(id.startsWith('t:')){
    const name=id.slice(2);const lines=TEACH_LINES[name]||["Bonjour !","Un duel ?"];
    const won=s.tw[name];
    return{lines:won?[lines[0],"Encore toi ! Une revanche ?"]:lines,duel:'t:'+name,again:!!won};
  }
  switch(id){
    case 'deleg':
      if(!s.intro)return{lines:[
        "Salut ! Bienvenue au département GMP de l'IUT de Nantes, campus de la Fleuriaye.",
        "Ici, l'année ne commence vraiment qu'après les quatre épreuves de la rentrée : quatre profs à battre aux cartes.",
        "C'est une vieille tradition du département. Chaque prof te remet une pièce gravée A, B, C ou D, et la dernière épreuve, c'est Pierre Malige.","Et entre nous… cette année, tout le monde est tendu. Il paraît que la halle technologique est menacée. Les profs veulent voir si la nouvelle promo a du niveau.",
        "Épreuve A : le technicien d'atelier. B : la salle CAO. C : la salle orga. D : les maths, dans l'amphi.",
        "Les profs du département sont dans leurs salles ici, mais aussi dans le hall, la halle techno et dehors. Chacun te donne sa carte si tu le bats. Le hall est par la porte du bas.",
        "ZQSD pour marcher, glisse pour regarder autour de toi (sur téléphone, touche le sol pour avancer). Ton téléphone (touche T) contient tes boosters, ton deck et ton journal. Tiens, un booster pour te lancer !"],
        end:()=>{s.intro=1;S.free++;save();toast('+1 booster gratuit')}};
      if(w.cheffe)return{lines:["Tu as passé toutes les épreuves de la rentrée. Toute la promo GMP3 te doit un café.","Va défier les autres profs pour compléter ta collection !"]};
      return{lines:[`Épreuves de la rentrée réussies : ${np}/4.`,np<4?"Continue, les profs t'attendent dans leurs salles.":"Les quatre ! Fonce au bureau de la direction, Pierre Malige t'attend."]};
    case 'tech':return duelScript('tech',["Ah, l'épreuve d'atelier ! La pièce A, je la remets à ceux qui savent jouer.","Lunettes sur le nez, et montre-moi ce que vaut ton deck."],["Revanche ? Toujours partant."]);
    case 'cao':return duelScript('cao',["L'épreuve de CAO : un assemblage contraint à 100 %, et un duel.","Tu la veux ? Bats-moi en duel."],["Une revanche ?"]);
    case 'lean':return duelScript('lean',["L'épreuve d'organisation. Attendre, c'est du Muda : on joue tout de suite.","Un duel en flux tiré. Si tu gagnes, la pièce C est à toi."],["On refait un Kaizen ?"]);
    case 'maths':return duelScript('maths',["L'épreuve de maths. Plus redoutable qu'une intégrale double.","Gagne ce duel, et la pièce D est à toi."],["Encore un exercice ?"]);
    case 'rdm':return duelScript('rdm',["Je ne fais pas partie des épreuves de la rentrée.","Mais si tu veux savoir où la poutre casse, c'est ici. Duel bonus."],["La poutre tient toujours. Une autre ?"]);
    case 'cheffe':
      if(np<4)return{lines:["Les épreuves de la rentrée, c'est ce qui me dit si une promo est prête.",`Tu n'en as réussi que ${np} sur 4. Reviens quand tu les auras toutes.`]};
      return duelScript('cheffe',["Les quatre épreuves… Impressionnant.","La dernière, c'est moi. Et j'ai besoin d'étudiants solides : la halle passe un audit dans quelques semaines."],["Tu veux encore me défier ? Très bien."]);
    case 'ru':{
      const ok=Date.now()-(s.ru||0)>30*60*1000;
      if(ok&&s.izly>0)return{lines:["Bonjour ! Moi c'est Richard, chef de cuisine du CROUS.","Aujourd'hui : poisson pané, purée, et un booster en dessert. Je débite ton Izly.","Bon appétit !"],end:()=>{s.ru=Date.now();s.izly--;S.free++;save();toast(`+1 booster · il te reste ${s.izly} repas sur Izly`)}};
      if(ok)return{lines:["Bonjour ! Moi c'est Richard, chef de cuisine du CROUS.","Ah… ta carte Izly n'a pas de crédit. Va voir le stagiaire à l'entrée, il va t'arranger ça."]};
      return duelScript('richard',["Tu as déjà mangé, toi ! Pas de deuxième dessert.","Mais si tu veux, on fait un duel en attendant le prochain service. Si tu gagnes, je te donne ma carte."],["Une revanche entre deux services ?"]);}
    case 'matys':{
      if(!s.cachee){return{lines:["Chut ! Ferme la porte… Personne ne connaît cette salle.","Bienvenue dans la fan zone de Tysma Boy. Moi, c’est Matys, mais ici on m’appelle Tysma Boy.","Je suis sur GTA depuis 6 heures. Mission presque finie, juste trois étoiles de recherche…","La bouteille à côté de la chaise ? Pas le temps de faire pause. Ne pose pas de questions."],end:()=>{s.cachee=1;['La Salle cachée','Lumières RGB','La bouteille de Matys'].forEach(nm=>{const id=COLL.find(i=>CARDS[i].n===nm);if(id)S.col[id]=(S.col[id]||0)+1});save();toast('Salle découverte : cartes « La Salle cachée » et « Lumières RGB »');renderStory()}}}
      return duelScript('matys',["Pause manette. Tu veux m'affronter aux cartes ?","Si tu gagnes, je te signe un poster de Tysma Boy."],["Revanche ? Je relance GTA juste après."]);}
    case 'refmrc':return{lines:["Bienvenue à la MRC League !","MMA amical : gants ouverts, frappes debout, amenées au sol et soumissions. Dès que ça tape, j'arrête tout.","Les paris, c'est avec le bookmaker, à droite du ring."]};
    case 'recA':case 'recB':return{lines:['Les records de la MRC League : victoires et séries de victoires.'],end:()=>setTimeout(openRecords,60)};
    case 'suaps':return{lines:['Salut ! Coach du SUAPS, le service des sports de la fac.','Muscu, cardio, lutte, boxe… Chaque élève peut s’entraîner une fois par jour pour gagner des stats.'],choices:[{t:'Entraîner un élève (15 🎟)',go:()=>({lines:['Allez, on choisit qui transpire aujourd’hui !'],end:()=>setTimeout(openSuaps,60)})},{t:'Plus tard',go:()=>({lines:['La salle est ouverte tous les jours.']})}]};
    case 'mrcA':case 'mrcB':{const f=mrcPair(),c=CARDS[f[id==='mrcA'?0:1]];return{lines:[`Moi c'est ${c.stu.pre}, groupe ${c.stu.g}. ${id==='mrcA'?'Coin rouge':'Coin bleu'} !`,`⚔ ${c.a} · ❤ ${c.h}. Mise sur moi chez le bookmaker, tu ne le regretteras pas.`]};}
    case 'bkcrew':return{lines:["Bienvenue ! Sur place ou à emporter ?","Menu burger-frites pour 30 ⚙️ : tu commences ton prochain duel avec 1 carte et 3 ECTS de plus."],choices:[{t:'Menu · 30 ⚙️',ok:()=>(S.pts||0)>=30&&!(S.buffs||{}).menu,go:()=>{S.pts-=30;S.buffs=S.buffs||{};S.buffs.menu=1;const cid=COLL.find(i=>CARDS[i].n==='Menu burger-frites');if(cid&&!s.bkCard){s.bkCard=1;S.col[cid]=(S.col[cid]||0)+1}save();return{lines:["Et voilà ! Bon appétit.","(Bonus « Menu » actif pour ton prochain duel.)"]}}},{t:'Juste regarder',go:()=>({lines:["Pas de souci, la borne est là si besoin."]})}]};
    case 'bkcrew2':return{lines:["Attention, c'est chaud !","Les frites sortent toutes les 3 minutes, comme un cycle machine."]};
    case 'boul':return{lines:["Bonjour ! Une baguette ?","Les étudiants de l'IUT passent tous les midis. Tiens, une viennoiserie offerte."],end:()=>{if(!s.boul){s.boul=1;S.pts=(S.pts||0)+15;const cid=COLL.find(i=>CARDS[i].n==='Boulangerie du bourg');if(cid)S.col[cid]=(S.col[cid]||0)+1;save();toast('+15 ⚙️ et la carte Boulangerie du bourg')}}};
    case 'papi':return{lines:["Ah, un étudiant de la Fleuriaye !","De mon temps, on usinait sans commande numérique. Et on était contents."]};
    case 'velo':return{lines:["Je vais à Port-Jean par les bords de l'Erdre.","La Mégane, c'est plus rapide, mais moins joli."]};
    case 'serveur':{const ok=Date.now()-(s.guing||0)>30*60*1000;
      if(ok)return{lines:["Bienvenue à la Cabane de Port-Jean !","Installe-toi au bord de l'Erdre. Cadeau de la maison : un booster."],end:()=>{s.guing=Date.now();S.free++;const cid=COLL.find(i=>CARDS[i].n==='La Cabane de Port-Jean');if(cid&&!s.guingCard){s.guingCard=1;S.col[cid]=(S.col[cid]||0)+1}save();toast('+1 booster')}};
      return{lines:["Repasse tout à l'heure, il y a du monde ce soir !"]};}
    case 'musicien':return{lines:["Le concert commence au coucher du soleil.","Une chanson pour les GMP ? « Tolérance, ô ma tolérance… »"]};
    case 'kayak':return{lines:["La base nautique propose de la voile et du canoë-kayak.","Gilet obligatoire. C'est ton EPI sur l'eau !"]};
    case 'flic1':return{lines:["Bonsoir. Contrôle de routine.","C'est la Mégane d'Amaury ? Papiers en règle, phares OK. Bonne soirée, et pas de vitesse au retour."],end:()=>{if(!s.flic){s.flic=1;const cid=COLL.find(i=>CARDS[i].n==='Contrôle de police');if(cid)S.col[cid]=(S.col[cid]||0)+1;save();toast('Carte « Contrôle de police » obtenue')}}};
    case 'flic2':return{lines:["On surveille la soirée, tout se passe bien.","Si tu reprends la route, c'est un conducteur sobre qui conduit !"]};
    case 'arbitre':{const r=s.tour||0;
      if(r>=3)return{lines:["Champions ! Le trophée est à Nantes.","Une nouvelle édition commence : tu peux remettre ton titre en jeu."],end:()=>{s.tour=0;save();renderStory()}};
      return{lines:["Bienvenue au Tournoi des GMP !","Trois matchs à élimination directe : quart, demi, finale. Une défaite et tu es éliminé.",`Prochain match : ${TOUR[r].r} contre ${TOUR[r].n}. Va voir ton adversaire !`]};}
    case 'crous1':return{lines:["Bonjour ! Frites ou haricots verts ?","…Les deux ? Bon, d'accord, mais ne le dis pas à Richard."]};
    case 'crous2':return{lines:["Aujourd'hui en dessert : tarte aux pommes ou yaourt.","Et pour les GMP qui ont bien usiné, un booster !"]};
    case 'crous3':return{lines:[s.izly>0?`Ton compte Izly est crédité : il te reste ${s.izly} repas.`:"Ta carte Izly est vide, mon grand. Le stagiaire peut te la recharger.","Passe ta carte sur la borne, et bon appétit !"]};
    case 'stag':{
      if(s.izly>0)return{lines:["Salut ! T'as bien crédité ton compte Izly ?",`… Oui, c'est bon, il te reste ${s.izly} repas. Bon appétit !`]};
      const recharge=()=>({lines:["Je te recharge 3 repas pour 40 🎟. Ça te va ?"],choices:[{t:'Recharger · 40 🎟',ok:()=>S.t>=40,go:()=>{S.t-=40;s.izly=(s.izly||0)+3;const cid=COLL.find(i=>CARDS[i].n==='Compte Izly crédité');if(cid&&!s.izlyCard){s.izlyCard=1;S.col[cid]=(S.col[cid]||0)+1}save();return{lines:["C'est bon, ton compte Izly est crédité de 3 repas !","Tu peux aller voir Richard au self."]}}},{t:'Plus tard',go:()=>({lines:["Pas de souci, je suis là toute la journée."]})}]});
      return{lines:["Salut ! Je suis le stagiaire du CROUS.","T'as bien crédité ton compte Izly ?"],choices:[{t:'Oui, bien sûr !',go:()=>({lines:["Hmm… ta carte affiche 0,00 €.","Ce n'est pas grave, ça arrive à tout le monde.",...recharge().lines],choices:recharge().choices})},{t:'Euh… non',go:recharge}]};}
    case 'kass':{
      if(!s.kass)return{lines:["Coucou ! Moi c'est Kassandra, je suis en QLIO, juste à côté de chez vous.","Tiens, un petit cadeau pour bien commencer ta journée : un booster !"],end:()=>{s.kass=1;S.free++;const cid=COLL.find(i=>CARDS[i].n==='Kassandra');if(cid)S.col[cid]=(S.col[cid]||0)+1;save();toast('+1 booster et la carte Kassandra')}};
      return{lines:["Tu as vu Michel ? Il est juste là, il est trop sympa.","Si tu nous mets tous les deux sur ton établi, on devient super forts !"]};}
    case 'mich':{
      if(!s.mich)return{lines:["Salut ! Michel, QLIO. Les GMP, vous êtes nos voisins préférés.","Je t'ai gardé des points d'atelier, prends-les !"],end:()=>{s.mich=1;S.pts=(S.pts||0)+30;const cid=COLL.find(i=>CARDS[i].n==='Michel');if(cid)S.col[cid]=(S.col[cid]||0)+1;save();toast('+30 ⚙️ et la carte Michel')}};
      return{lines:["Toujours en forme ?","Si tu as besoin d'un coup de main en logistique, tu sais où me trouver."]};}
    case 'carquefood':return duelScript('carquefood',["Bienvenue au CarqueFood, la halle à manger de la Fleuriaye !","Ici, le plat du jour se gagne. Bats-moi en duel et tu repars avec la carte Mythique de la maison."],["Une revanche entre deux burgers ?"]);
    case 'foodfan':return{lines:["Le midi, tous les GMP sont ici.","Il paraît que le patron a une carte Mythique… mais il ne la lâche pas facilement."]};
    case 'regie':return duelScript('regie',["Silence, on répète ! … Ah, un étudiant de l'IUT ?","Un duel sur scène ? Le public adore. Gagne, et je t'offre deux boosters."],["Rappel ! On rejoue la scène ?"]);
    case 'brico':return{lines:["Visserie, perceuses, colle… tout ce qu'il faut pour le Créatelier.","Mais les vrais outils, c'est à l'atelier de l'IUT qu'on les trouve."]};
    case 'cashier':return{lines:["Bonjour ! Vous avez la carte du magasin ?","Promo étudiante du jour : un booster pour 80 🎟."],shop:true};
    case 'cafet':{
      const ok=Date.now()-(s.cafe||0)>30*60*1000;
      if(ok)return{lines:["Un café, un croissant… et un booster, offert par la maison !","Paraît qu'il y a une porte bizarre au fond de la cafét', dans le coin…"],end:()=>{s.cafe=Date.now();S.free++;save();toast('+1 booster gratuit')}};
      const m=Math.ceil((30*60*1000-(Date.now()-s.cafe))/60000);
      return{lines:[`Le prochain booster offert, c'est dans ${m} min.`]};}
    default:{const st=CARDS[id];if(st&&st.stu)return{lines:studentLines(st)};return{lines:['…']}}
  }
}
function duelScript(k,before,again){const w=stS().won;return w[k]?{lines:again,duel:k,again:true}:{lines:before,duel:k}}
function studentLines(c){
  const s=c.stu,mate=s.mate?SN(CARDS[s.mate]):null,st=statsOf(c.id)||{};if(!S.talk)S.talk={};const n=S.talk[c.id]=(S.talk[c.id]||0)+1;const rnd=k=>hsh(c.id+'|'+n+'|'+k);const pick=(a,k)=>a[rnd(k)%a.length];
  const hi=pick([`Salut, moi c'est ${s.pre} ! Groupe ${s.g}.`,`Yo ! ${s.pre}, du groupe ${s.g}.`,`Hey, ça va ? Moi c'est ${s.pre}.`,`Oh, salut ! ${s.pre}, enchanté·e.`,`Tiens, re ! C'est ${s.pre}.`],'h');
  const best=SKEYS.map(([k,l])=>[k,l,st[k]||0]).sort((a,b)=>b[2]-a[2])[0];
  const T=[
    `Ce week-end je descends au Bouffay, il paraît que le Tiki Bar fait des cocktails de fou.`,`Le RU ce midi c'était correct… enfin, pour le prix, on va pas se plaindre.`,
    `Tu as vu la queue au Super U à 12 h 10 ? On aurait dit un contrôle de maths.`,`J'ai raté le busway ce matin, j'ai couru comme jamais. Mes stats de VIT ont dû monter.`,
    `La matrice diagonale, c'est la seule matrice qui ne m'a jamais trahi·e.`,`Les partiels approchent… je révise en écoutant de la musique, ça compte ?`,
    `Tu mises sur qui ce soir à la MRC League ? Moi j'ai un petit billet sur le coin rouge.`,`Mon point fort ? ${best?best[1]:'le mental'} à ${best?best[2]:'100'}. Je te laisse imaginer le reste.`,
    `Je vais au SUAPS demain, il paraît que le coach fait souffrir mais ça paye.`,`Tu as entendu ? Certains partent en Erasmus en Malaisie. J'hésite, il fait chaud là-bas.`,
    `Le stage chez Novatics, ça fait rêver pas mal de monde dans la promo.`,`Hier soir FC Nantes à la Beaujoire, ambiance de malade.`,
    `La machine à café du hall m'a encore volé 50 centimes.`,`Quelqu'un a vu les clés de la Mégane d'Amaury ? Il les laisse toujours sur la roue.`,
    `Ce soir c'est soirée jeux, tu viens ? On fait un tournoi de cartes, avec les vraies règles cette fois.`,`J'ai trop envie d'aller aux Machines de l'Île ce week-end, le Grand Éléphant c'est culte.`,
    `Il pleut encore sur Carquefou… Nantes, quoi.`,`J'ai commencé la salle, je vise un 80 en PHY d'ici la fin du semestre.`,
    `Le Lieu Unique fait une expo en ce moment, ça a l'air sympa.`,`En TP de fabrication, j'ai cassé un foret. On ne parle pas de ça.`,
    `La SAE avance… lentement, mais elle avance.`,`On se fait un kebab après les cours ? C'est moi qui choisis la sauce.`,
    `J'ai fait une nuit blanche sur un rapport, je suis un zombie aujourd'hui.`,`Ma série du moment, je la regarde en vitesse x1,5. Gain de temps, logique d'ingénieur.`,
    `Le prochain qui me parle de tolérances H7/g6 avant 9 h, je le retiens.`,`Tu joues à quoi en ce moment ? Moi je suis bloqué·e à un boss depuis trois jours.`,
    `J'ai vu un héron au bord de l'Erdre ce matin. Moment de paix avant les maths.`,`Si tu veux un conseil pour les combats : ne sous-estime jamais un lutteur.`,
    st.style?`On me dit que mon style c'est « ${st.style} ». Je prends ça comme un compliment.`:`Je suis plutôt du genre calme. Sauf dans l'octogone.`,
  ];
  const lines=[hi,pick(T,'a')];
  if(rnd('c')%3===0)lines.push(pick([`Notre pièce, c'est la ${s.pz}. ${c.fl.split('·').slice(2).join('·').trim()}`,mate?`Si tu me poses à côté de ${mate} sur ton établi, on devient bien plus forts.`:"J'ai usiné ma pièce en solo. Pas peu fier·e."],'p'));
  else{let b=pick(T,'b');if(b===lines[1])b=T[(T.indexOf(b)+5)%T.length];lines.push(b)}
  return lines}

