/* ================= v25 : quêtes du mode histoire ================= */
const cardByName=n=>COLL.find(i=>CARDS[i].n===n);
const QS=[
 {id:'convention',n:'La convention de stage',giver:'sec1',where:'Secrétariat (IUT)',
  intro:["Bonjour ! Anne Becquard, secrétariat GMP.","Ta convention de stage n’est toujours pas signée par l’entreprise… Novatics a un recruteur dans le hall de l’IUT aujourd’hui.","Tu peux aller la lui faire signer ?"],
  steps:[{npc:'novatics',t:'Fais signer ta convention par le recruteur de Novatics (hall de l’IUT)',lines:["Une convention ? Bien sûr, on a hâte de t’accueillir en Vendée.","*signe en trois exemplaires* Voilà. Rapporte-la au secrétariat."]},
   {npc:'sec1',t:'Rapporte la convention signée à Anne Becquard (secrétariat, IUT)',lines:["Parfait, tout est signé. Je tamponne, je scanne, je classe.","Bon stage ! Et pense à remplir ton carnet de bord."]}],
  rew:{t:80,cards:['Convention de stage signée','Novatics']}},
 {id:'absence',n:'Le justificatif d’absence',giver:'sec2',where:'Secrétariat (IUT)',
  intro:["Karine Bombray, secrétariat. Tu étais absent mardi matin en TP…","Sans justificatif, c’est une absence injustifiée. Il paraît que tu aidais au RU ?","Va voir Richard, le chef du CROUS, il peut te faire une attestation."],
  steps:[{npc:'ru',t:'Demande une attestation à Richard (RU, entrée par la verrière de l’IUT)',lines:["Une attestation ? Oui, tu m’as bien aidé à décharger la livraison de poisson pané.","*écrit sur une serviette en papier* Voilà, signé Richard. C’est officiel."]},
   {npc:'sec2',t:'Rapporte l’attestation à Karine Bombray (secrétariat, IUT)',lines:["… Une serviette en papier. Bon. Signée, datée. Ça passe pour cette fois.","Absence justifiée ! Et la prochaine fois, préviens avant."]}],
  rew:{t:60,cards:['Karine Bombray']}},
 {id:'releves',n:'Les relevés de notes',giver:'sec3',where:'Secrétariat (IUT)',
  intro:["Catherine Ricou, secrétariat. J’ai trois enveloppes de relevés de notes à faire signer.","Benoît Furet, Fred Castells et Hervé Gagneul sont dehors sur le campus. Tu peux faire la tournée ?"],
  steps:[{any:['t:Benoît Furet','t:Fred Castells','t:Hervé Gagneul'],t:'Fais signer les relevés par Benoît Furet, Fred Castells et Hervé Gagneul (campus)',lines:["Des relevés ? *signe sans lire* Voilà. Dis bonjour au secrétariat."]},
   {npc:'sec3',t:'Rapporte les relevés à Catherine Ricou (secrétariat, IUT)',lines:["Les trois signatures ! Tu es plus efficace que le courrier interne.","Tiens, un petit quelque chose pour ta peine."]}],
  rew:{t:100,free:1,cards:['Catherine Ricou']}},
 {id:'courses',n:'Les courses de Kassandra',giver:'kass',req:s=>s.kass,where:'Hall de l’IUT',
  intro:["Tu passes au Super U ? On organise un goûter QLIO × GMP !","Il me faudrait des crêpes Whaou, une Red Bull et une Caresse Antillaise. Tu me les ramènes ?"],
  steps:[{npc:'kass',t:'Achète des crêpes Whaou, une Red Bull et une Caresse Antillaise au Super U, puis rapporte-les à Kassandra',need:()=>{const b=S.buffs||{};return b.crepe&&b.redbull&&b.caresse},
    needLines:["Il me manque encore des choses… Crêpes, Red Bull et Caresse Antillaise, au Super U de la Fleuriaye (caisse au fond)."],
    lines:["Génial, tout y est ! Le goûter est sauvé.","Michel te remercie aussi. Tiens, deux boosters pour la peine."],done:()=>{delete S.buffs.crepe;delete S.buffs.redbull;delete S.buffs.caresse}}],
  rew:{free:2,t:30}},
 {id:'novapiece',n:'La pièce d’essai Novatics',giver:'novatics',req:s=>s.qs&&s.qs.convention&&s.qs.convention.done,where:'Hall de l’IUT',
  intro:["Avant ton stage, on aimerait voir ce que tu sais faire.","Usine-nous une pièce à l’atelier avec au moins 14/20. Notre bureau d’études regardera ça de près."],
  steps:[{npc:'novatics',t:'Usine une pièce avec une note d’au moins 14/20 à l’atelier, puis reviens voir Novatics',need:()=>{const q=stS().qs.novapiece;return q&&q.ok},
    needLines:["Pas encore de pièce à 14/20 ? L’atelier est juste là. Prends ton temps sur les cotes."],
    lines:["*mesure au pied à coulisse* Dans les tolérances. Joli travail.","On a une place pour toi sur la ligne de conditionnement. Prends ça, c’est notre robot de palettisation."]}],
  rew:{t:120,pts:40,cards:['Robot de palettisation Novatics','Ligne de conditionnement']}},
 {id:'malaisie',n:'Le dossier Erasmus en Malaisie',giver:'sec1',req:s=>s.qs&&s.qs.convention&&s.qs.convention.done,where:'Secrétariat (IUT)',
  intro:["Tu veux partir en Malaisie ? Il faut un avis pédagogique et un dossier complet.","Va voir Isabelle Nicolleau pour l’avis, puis repasse au secrétariat."],
  steps:[{npc:'maths',t:'Demande l’avis pédagogique d’Isabelle Nicolleau (département GMP)',lines:["La Malaisie ? Excellent ! Là-bas aussi, on diagonalise des matrices.","Avis favorable, signé. Ramène ça au secrétariat."]},
   {npc:'sec1',t:'Dépose le dossier complet chez Anne Becquard',lines:["Dossier complet, avis favorable. Je l’envoie aux relations internationales.","Selamat jalan ! Ça veut dire bon voyage."]}],
  rew:{t:80,cards:['Erasmus en Malaisie','Tours Petronas']}},
 {id:'tournee',n:'La carte de fidélité du Bouffay',giver:'bar1',where:'Quartier du Bouffay (Mégane d’Amaury)',
  intro:["Salut ! Côté Plage, la pinte la moins chère du Bouffay, paraît-il.","On lance une carte de fidélité des bars du quartier. Fais-la tamponner au Tiki Bar, au Callaway et au Prohibition.","Un diabolo par bar, et tu reviens me voir !"],
  steps:[{any:['bar2','bar3','bar4'],t:'Fais tamponner ta carte au Tiki Bar, au Callaway et au Prohibition',lines:["*tamponne* Et voilà ton tampon ! Un diabolo menthe, c’est cadeau."]},
   {npc:'bar1',t:'Rapporte la carte complète au Côté Plage',lines:["Carte complète ! Tu es officiellement un habitué du Bouffay.","Prends ça, et rentre en tram, hein."]}],
  rew:{t:70,cards:['Quartier du Bouffay','Côté Plage']}},
];
const needMach=(g,n)=>()=>((stS().ev||{})['mach:'+g]||0)>=n;
const MACHN={needle:'au Tour CN',profile:'sur la Bellotti',cote:'à la fraiseuse conventionnelle',stack:'à l’impression 3D géante',gamme:'au centre d’usinage 5 axes'};
const Q=(npc,t,q,a,ok,why,lines)=>({npc,t,quiz:{q,a,ok,why},lines:lines||[]});
QS.push(
 {id:'metro',n:'Le contrôle métrologique',giver:'tech',where:'Département GMP',ch:'gmp',
  intro:["Avant de toucher une machine, on apprend à mesurer. La métrologie, c’est la base du GMP.","Je te pose une question, puis tu me prouves que tu sais tenir une cote au Tour CN."],
  steps:[Q('tech','Réponds à la question de métrologie du technicien','Pour contrôler un alésage Ø20 H7 (tolérance de 21 µm), tu prends…',['Le pied à coulisse au 1/50','Un alésomètre ou un micromètre d’intérieur','Le réglet de l’établi'],1,'Le pied à coulisse lit au 1/50 de mm : trop juste pour 21 µm. Il faut un instrument au micron.'),
   {npc:'tech',t:'Usine une pièce au Tour CN (halle techno) avec au moins 12/20, puis reviens',need:needMach('needle',12),needLines:["Pas encore de pièce à 12/20 au Tour CN. La halle techno est par le hall de l’IUT."],lines:["*passe la pièce au micromètre* Dans la tolérance. Bien.","Tu peux garder le micromètre de la promo, j’en ai un autre."]}],
  rew:{t:80,cards:['Micromètre','Rugosimètre']}},
 {id:'cotation',n:'L’ajustement H7/g6',giver:'t:Pierre de la Morinerie',where:'Département GMP',ch:'gmp',
  intro:["Sur le plan du réducteur, l’arbre et le roulement doivent s’assembler sans forcer.","On va vérifier que tu sais lire une cotation."],
  steps:[Q('t:Pierre de la Morinerie','Réponds à Pierre de la Morinerie sur les ajustements','Un ajustement H7/g6, c’est…',['Un ajustement serré, monté à la presse','Un ajustement glissant juste, avec un très léger jeu','Un ajustement incertain'],1,'L’arbre g6 est très légèrement plus petit que l’alésage H7 : la pièce glisse sans ballotter.'),
   {npc:'cao',t:'Demande à Sébastien Le Loch (salle CAO, département GMP) de vérifier la cotation ISO GPS du plan',lines:["Fais voir le plan… La référence A est bien sur l’alésage, la localisation est cohérente.","Retourne voir Pierre de la Morinerie, il a une dernière question."]},
   Q('t:Pierre de la Morinerie','Termine avec Pierre de la Morinerie (département GMP)','Sur un plan ISO GPS, le symbole ⌖ (une cible) indique…',['Une planéité','Une localisation','Une rugosité'],1,'⌖ = localisation : la position d’un élément par rapport aux références.')],
  rew:{t:90,cards:['Ajustement H7/g6','Cotation ISO GPS']}},
 {id:'bellotti',n:'La pièce de puzzle sur la Bellotti',giver:'t:Younes El Gazi',where:'Département GMP',ch:'gmp',
  intro:["Pour l’Animation Puzzle, chaque binôme usine sa propre pièce sur la Bellotti.","Parcours d’outils dans PowerMill, simulation dans NCSimul, usinage, puis une vidéo pour le prof. On y va ?"],
  steps:[{npc:'cao',t:'Prépare les parcours d’outils dans PowerMill avec Sébastien Le Loch (salle CAO)',lines:["PowerMill est ouvert. Ébauche en fraise torique, finition en fraise boule, pas de 0,2 mm.","Avant d’envoyer quoi que ce soit, on simule."]},
   Q('cao','Valide la simulation avec Sébastien Le Loch','On passe le programme dans NCSimul avant la Bellotti pour…',['Calculer le prix de la pièce','Détecter les collisions et les erreurs de trajectoire','Choisir la couleur du brut'],1,'NCSimul rejoue le programme ISO sur une machine virtuelle : collisions, surcoupes et oublis sont vus avant de casser un outil.'),
   {npc:'t:Younes El Gazi',t:'Usine la pièce sur la Bellotti (halle techno) avec au moins 12/20, puis reviens voir Younes El Gazi',need:needMach('profile',12),needLines:["La Bellotti t’attend à la halle techno. Vise au moins 12/20."],lines:["Belle pièce. Les flancs sont propres et elle s’emboîte avec celle du binôme d’à côté."]},
   {npc:'deleg',t:'Fais monter la vidéo d’usinage par le délégué de promo (département GMP)',lines:["Montage fait : plan large sur la Bellotti, gros plan sur la fraise, et la pièce qui s’emboîte à la fin.","Envoie-la à Younes, il va adorer."]},
   {npc:'t:Younes El Gazi',t:'Rends la vidéo à Younes El Gazi',lines:["Vidéo reçue. Projet validé, et la pièce rejoint le puzzle de la promo.","Tiens, tu l’as bien mérité."]}],
  rew:{t:150,free:1,cards:['La Bellotti','Vidéo virale de la Bellotti','PowerMill','NCSimul']}},
 {id:'proto',n:'SAÉ : de la maquette au prototype',giver:'cao',where:'Salle CAO',ch:'gmp',
  intro:["SAÉ 1.03 : on passe de la maquette numérique au prototype réel.","Je vérifie que ta maquette est propre, puis tu l’imprimes."],
  steps:[Q('cao','Réponds à Sébastien Le Loch sur ta maquette 3DEXPERIENCE','Dans 3DEXPERIENCE, une esquisse « contrainte à 100 % » signifie…',['Qu’elle est entièrement définie par ses cotes et contraintes','Qu’elle est verrouillée en écriture','Qu’elle est trop complexe pour être extrudée'],0,'Contrainte à 100 % : plus aucun degré de liberté, l’esquisse ne bougera pas si on modifie autre chose.'),
   {npc:'t:Hugo Noukeu',t:'Imprime le prototype sur l’impression 3D géante (halle techno, 10/20 min) puis montre-le à Hugo Noukeu (hall de l’IUT)',need:needMach('stack',10),needLines:["Pas encore de prototype ? L’impression 3D géante est au fond de la halle."],lines:["Couches régulières, pas de décollement. Le prototype tient debout !","Montre-le à Sébastien, il fera la revue de conception."]},
   {npc:'cao',t:'Présente le prototype à Sébastien Le Loch',lines:["Revue de conception validée. Tu as fait toute la chaîne numérique, de l’esquisse à la pièce."]}],
  rew:{t:100,cards:['SAÉ 1.03 De la maquette au prototype','Imprimante 3D','3DX · Extrusion']}},
 {id:'poutre',n:'La poutre console',giver:'rdm',where:'Département GMP',ch:'gmp',
  intro:["La RDM, c’est savoir où ça casse avant que ça casse.","Deux questions, puis un duel. Prêt ?"],
  steps:[Q('rdm','Première question de RDM','Poutre console encastrée, chargée au bout : où le moment fléchissant est-il maximal ?',['À l’extrémité libre','À l’encastrement','Au milieu'],1,'M = F × L : le bras de levier est maximal à l’encastrement.'),
   Q('rdm','Deuxième question de RDM','Pour réduire la flèche sans changer de matériau, le plus efficace est de…',['Augmenter la hauteur de la section','Peindre la poutre','Allonger la poutre'],0,'Le moment quadratique d’une section rectangulaire varie en h³ : doubler la hauteur divise la flèche par 8.'),
   {npc:'rdm',t:'Bats Éric Foucher en duel (département GMP)',need:()=>!!stS().won.rdm,needLines:["La théorie, c’est bien. Maintenant, bats-moi en duel !"],lines:["La poutre a tenu, et toi aussi. Bravo."]}],
  rew:{t:100,cards:['Poutre console','Moment fléchissant','Flexion simple']}},
 {id:'cinqS',n:'Chantier 5S à l’atelier',giver:'lean',where:'Département GMP',ch:'gmp',
  intro:["L’armoire à outils de la halle, c’est le chaos. On lance un chantier 5S.","Et au passage, on optimise une gamme d’usinage."],
  steps:[Q('lean','Réponds à Tony Maurin sur le 5S','Le premier S, Seiri, consiste à…',['Nettoyer','Trier et éliminer l’inutile','Standardiser'],1,'Seiri = trier. On garde ce qui sert, on évacue le reste. Ensuite viennent ranger, nettoyer, standardiser, respecter.'),
   {npc:'t:Jacky Foucher',t:'Trie l’armoire à outils avec Jacky Foucher (halle techno)',lines:["Trois fraises cassées, un mandrin sans clé et un sandwich de 2019… Ça part.","Étiquettes, ombres sur le panneau : chaque outil a sa place."]},
   {npc:'lean',t:'Optimise la gamme au centre d’usinage 5 axes (12/20 min), puis reviens voir Tony Maurin',need:needMach('gamme',12),needLines:["La gamme du 5 axes n’est pas encore à 12/20. Chaque erreur de séquence, c’est du Muda !"],lines:["Gamme propre, zéro retour en arrière."]},
   Q('lean','Dernière question de Tony Maurin','Le SMED sert à…',['Réduire le temps de changement de série','Mesurer une rugosité','Calculer un coût horaire machine'],0,'SMED : changer d’outil ou de série en moins de 10 minutes, pour produire en petites séries sans perdre de temps.')],
  rew:{t:110,cards:['Méthode 5S','SMED','Chantier Kaizen']}},
 {id:'epi',n:'Les EPI de l’atelier',giver:'t:Jacky Foucher',where:'Halle techno',ch:'gmp',
  intro:["Pas d’EPI, pas de machine. C’est la règle à la halle.","Il manque des lunettes et des gants anti-coupure : le Super U en a au rayon bricolage."],
  steps:[{npc:'brico',t:'Récupère lunettes et gants anti-coupure au rayon bricolage du Super U (campus)',lines:["Lunettes de protection, gants anti-coupure… C’est pour l’IUT ? Je te fais le tarif étudiant : gratuit."]},
   Q('t:Jacky Foucher','Rapporte les EPI à Jacky Foucher et réponds à sa question','Sur un tour conventionnel en rotation, tu dois…',['Porter des gants pour te protéger les mains','Ne jamais porter de gants près du mandrin','Garder ta blouse ouverte pour être à l’aise'],1,'Un gant peut être happé par le mandrin et entraîner la main. Lunettes oui, gants non sur une machine tournante.')],
  rew:{t:60,cards:['Lunettes de protection','Kit complet d’EPI']}},
 {id:'fraisage',n:'Mise à la cote',giver:'t:Sébastien Garnier',where:'Halle techno',ch:'gmp',
  intro:["Sur la fraiseuse conventionnelle, pas de commande numérique : tout se fait aux manivelles.","Montre-moi que tu sais approcher une cote."],
  steps:[{npc:'t:Sébastien Garnier',t:'Obtiens au moins 14/20 à la fraiseuse conventionnelle (halle techno)',need:needMach('cote',14),needLines:["Pas encore 14/20. Mesure, puis approche doucement : le jeu de la vis ne pardonne pas."],lines:["14 ou plus aux manivelles, chapeau."]},
   Q('t:Sébastien Garnier','Dernière question de Sébastien Garnier','En fraisage en avalant, par rapport au fraisage en opposition…',['Meilleur état de surface, mais il faut une machine sans jeu','C’est toujours plus dangereux','C’est interdit sur fraiseuse'],0,'En avalant, la dent attaque épais et sort fin : meilleur état de surface, mais la table peut être aspirée s’il y a du jeu.')],
  rew:{t:90,cards:['Fraisage en avalant','Fraise 2 tailles']}},
 {id:'kanban',n:'Le flux tiré QLIO × GMP',giver:'mich',req:s=>s.mich,where:'Hall de l’IUT',ch:'side',
  intro:["Projet commun QLIO × GMP : on met en place un flux tiré entre le RU, le CarqueFood et le Super U.","Récupère les trois cartes Kanban et rapporte-les-moi."],
  steps:[{any:['crous1','storeB','foodfan'],t:'Récupère les cartes Kanban au RU, au Super U et au CarqueFood',lines:["Une carte Kanban ? *la décroche du tableau* Tiens. On réapprovisionne quand elle revient."]},
   {npc:'mich',t:'Rapporte les cartes Kanban à Michel (hall de l’IUT)',lines:["Les trois cartes ! On produit seulement ce qui est consommé : zéro stock inutile.","Kassandra va être fière de nous."]}],
  rew:{t:70,cards:['Carte Kanban','Andon']}},
 {id:'partiel',n:'Le partiel de maths',giver:'maths',where:'Département GMP',ch:'gmp',
  intro:["Le partiel approche. On fait une révision express ?"],
  steps:[Q('maths','Première question d’Isabelle Nicolleau','La dérivée de sin(x) vaut…',['cos(x)','−cos(x)','tan(x)'],0,'(sin x)′ = cos x, et (cos x)′ = −sin x.'),
   Q('maths','Deuxième question d’Isabelle Nicolleau','Une matrice carrée est inversible si et seulement si…',['Son déterminant est non nul','Sa trace est nulle','Elle est symétrique'],0,'det(A) ≠ 0 ⇔ A inversible. C’est la base pour résoudre les systèmes de la matrice de rigidité.')],
  rew:{t:80,cards:['Dérivée','Matrice inversible']}},
 {id:'rapport',n:'Le rapport de stage',giver:'sec2',req:s=>s.qs&&s.qs.convention&&s.qs.convention.done,where:'Secrétariat (IUT)',ch:'stage',
  intro:["Ton rapport de stage doit être déposé avant la soutenance.","Fais-le relire par ton tuteur, entraîne-toi à l’oral, puis passe devant Pierre Malige."],
  steps:[{npc:'novatics',t:'Fais relire ton rapport par ton tuteur Novatics (hall de l’IUT)',lines:["Bon rapport. Ajoute un schéma de la ligne et chiffre les gains de cadence.","Et n’oublie pas les remerciements, ça fait toujours plaisir."]},
   {npc:'deleg',t:'Entraîne-toi à la soutenance devant le délégué de promo',lines:["Quinze minutes pile. Parle moins vite sur la partie technique, et regarde le jury.","Tu es prêt."]},
   Q('cheffe','Passe la soutenance devant Pierre Malige (bureau de la direction)','Pour commencer ta soutenance, tu présentes…',['Le contexte : l’entreprise et ta mission','Tes notes du semestre 1','Le menu du RU'],0,'On pose toujours le contexte (entreprise, service, problématique) avant les solutions techniques.')],
  rew:{t:150,free:1,cards:['Rapport de stage','Soutenance de stage','Diapo de soutenance']}},
 {id:'diplome',n:'Le diplôme du BUT GMP',giver:'cheffe',req:s=>qDone('audit'),where:'Bureau de la direction',ch:'fin',
  intro:["Les épreuves, l’audit, le Grand Prix… Il reste à valider ton diplôme.","Termine au moins six quêtes du département et bats au moins dix enseignants en duel."],
  steps:[{npc:'cheffe',t:'Termine au moins 6 quêtes, puis reviens voir Pierre Malige',need:()=>QS.filter(q=>q.id!=='diplome'&&qsS()[q.id]&&qsS()[q.id].done).length>=6,needLines:["Pas encore six quêtes terminées. Ouvre ton journal (téléphone → Quêtes) pour voir où tu en es."],lines:["Six quêtes, c’est un vrai parcours d’ingénieur… pardon, de technicien supérieur."]},
   {npc:'cheffe',t:'Bats au moins 10 enseignants en duel, puis reviens voir Pierre Malige',need:()=>Object.keys(stS().tw||{}).length>=10,needLines:["Il te faut encore battre des enseignants. Ils sont dans le département, le hall, la halle techno et sur le campus."],lines:["Dix enseignants vaincus. Le jury délibère…","… Le BUT Génie Mécanique et Productique t’est attribué. Félicitations !"]}],
  rew:{t:300,free:3,cards:['Diplôme du BUT GMP','Remise des diplômes']}}
);
QS.push(
 {id:'rush',n:'Le rush de midi',giver:'ru',where:'RU La Fleuriaye',intro:["12 h 15, la file d’attente sort du bâtiment. Toi qui fais du lean, aide-moi.","Va voir mes collègues aux desserts et à la caisse, puis le stagiaire : je veux savoir où ça bloque."],
  steps:[{any:['crous2','crous3','stag'],t:'Observe le self : parle aux desserts, à la caisse et au stagiaire du CROUS',lines:["Ici ? Les plateaux arrivent par paquets de dix, puis plus rien pendant deux minutes."]},
   Q('ru','Propose ta solution à Richard','Pour fluidifier le self, le principe lean à appliquer est…',['Le flux continu : un plateau à la fois, sans attente','Augmenter le stock de plateaux','Fermer une caisse'],0,'Le flux pièce à pièce supprime les vagues. On équilibre les postes, et la file avance à vitesse constante.')],rew:{t:60,free:1}},
 {id:'regie',n:'Le décor qui monte et qui descend',giver:'regie',where:'Théâtre de la Fleuriaye',intro:["Pour la pièce de ce soir, le décor doit monter et descendre tout seul. Il me faut un ingénieur… ou un étudiant de GMP."],
  steps:[Q('regie','Explique le mécanisme au régisseur','Pour transformer la rotation d’un moteur en mouvement de va-et-vient, on utilise…',['Un système bielle-manivelle','Un roulement à billes','Une clavette'],0,'La bielle-manivelle transforme une rotation continue en translation alternative. C’est le même principe que dans un moteur thermique.'),
   {npc:'t:Jacky Foucher',t:'Demande à Jacky Foucher (halle techno) un acier pour la bielle',lines:["Pour une bielle, du 42CrMo4 traité : solide et tenace. Je t’en mets un bout de côté."]},
   {npc:'regie',t:'Usine la pièce à la fraiseuse conventionnelle (12/20 min), puis rapporte-la au régisseur',need:needMach('cote',12),needLines:["La pièce n’est pas encore prête ? Le rideau se lève à 20 h !"],lines:["*fait tourner la manivelle* Le décor monte… et redescend ! Viens voir la pièce quand tu veux, c’est l’IUT qui régale."]}],rew:{t:90}},
 {id:'velo',n:'Le vélo de Pierre Malige',giver:'cheffe',where:'Bureau de la direction',intro:["Ma chaîne de vélo a cassé ce matin. Le chef de département doit rester exemplaire : pas question de venir en voiture.","Trouve-moi un maillon rapide, et dis-moi ce que tu sais des transmissions."],
  steps:[{npc:'brico',t:'Trouve un maillon rapide au rayon bricolage du Super U',lines:["Un maillon rapide 9 vitesses ? Dernier en stock. Pour Pierre Malige, c’est cadeau."]},
   {npc:'velo',t:'Fais vérifier le maillon par la cycliste, au centre de Carquefou',lines:["C’est le bon. Tu clipses, tu tires, c’est fermé. Dis-lui de graisser sa chaîne de temps en temps…"]},
   Q('cheffe','Rapporte le maillon à Pierre Malige','Plateau de 44 dents, pignon de 11 dents : un tour de pédalier fait tourner la roue de…',['4 tours','0,25 tour','44 tours'],0,'Rapport = 44 / 11 = 4. Grand plateau et petit pignon : la roue tourne quatre fois plus vite que le pédalier.')],rew:{t:80}},
 {id:'pagaie',n:'La pagaie cassée',giver:'kayak',where:'Guinguette de Port-Jean',intro:["Un groupe a cassé une pagaie sur l’Erdre. Il paraît que vous avez une imprimante 3D géante à l’IUT ?"],
  steps:[{npc:'cao',t:'Fais modéliser la pale de pagaie avec Sébastien Le Loch (salle CAO)',lines:["Une pale creuse avec des nervures : c’est léger et rigide. Le fichier est prêt."]},
   {npc:'kayak',t:'Imprime la pale (impression 3D géante, 8/20 min), puis apporte-la au moniteur de kayak',need:needMach('stack',8),needLines:["Pas encore de pale ? L’Erdre n’attend pas !"],lines:["Légère et solide, parfait. Reviens quand tu veux, la descente de l’Erdre est offerte."]},
   Q('kayak','Une dernière question du moniteur','Les pagaies de compétition sont en fibre de carbone surtout pour…',['Leur rigidité élevée pour une masse faible','Leur couleur noire','Leur prix bas'],0,'Le carbone a un excellent rapport rigidité/masse. En revanche, il est cher et cassant aux chocs.')],rew:{t:90}},
 {id:'petrin',n:'Le pétrin en panne',giver:'boul',where:'Centre de Carquefou',intro:["Mon pétrin chauffe et ralentit depuis ce matin. Sans pain, Carquefou va se révolter !"],
  steps:[{npc:'t:Kévin Subrin',t:'Demande conseil à Kévin Subrin (halle techno)',lines:["Un moteur qui chauffe et ralentit, c’est souvent qu’il force trop. Pose-lui la bonne question."]},
   Q('boul','Diagnostique le pétrin avec la boulangère','Un moteur qui chauffe et ralentit : on vérifie d’abord…',['La surcharge : il entraîne une charge trop lourde','La couleur du moteur','La marque de la farine'],0,'Trop de pâte, donc trop de couple résistant : le moteur glisse et chauffe. On réduit la charge et il repart.')],rew:{t:60,free:1}},
 {id:'papi',n:'Les souvenirs du papi',giver:'papi',where:'Centre de Carquefou',intro:["Moi, j’étais tourneur pendant 40 ans. Un tour parallèle, des manivelles, l’odeur de l’huile de coupe…","On m’a dit qu’aujourd’hui les tours sont commandés par ordinateur. Tu me montres ?"],
  steps:[{npc:'papi',t:'Usine une pièce au Tour CN (10/20 min) et raconte-le au papi',need:needMach('needle',10),needLines:["Alors, ce tour à commande numérique ? J’ai hâte !"],lines:["Tout seul ? Avec des programmes ? De mon temps, on comptait les graduations du vernier…","Tu sais, Benoît Furet venait parfois à l’atelier. Va lui dire bonjour de ma part."]},
   {npc:'t:Benoît Furet',t:'Passe le bonjour du papi à Benoît Furet (campus)',lines:["Le papi du banc ? Il m’a appris à affûter un outil à la meule ! Dis-lui que je passerai avec le van."]},
   {npc:'papi',t:'Retourne voir le papi',lines:["Il va passer ? Ça me fait chaud au cœur. Tiens, mon vieux pied à coulisse : il est à toi."]}],rew:{t:70,cards:['Pied à coulisse']}},
 {id:'frites',n:'Le robot à frites',giver:'bkcrew',where:'Burger King',intro:["Mon idée : un bras robot qui secoue les paniers de frites. Tu connais quelqu’un en robotique ?"],
  steps:[Q('t:Élodie Paquet','Demande à Élodie Paquet (halle techno) si c’est faisable','Un robot industriel « 6 axes », c’est un robot qui a…',['6 articulations motorisées','6 roues','6 programmes'],0,'6 axes = 6 articulations : le robot peut placer son outil dans n’importe quelle position et orientation.'),
   {npc:'bkcrew',t:'Rapporte l’avis d’Élodie à l’équipier',lines:["Faisable, mais il faut une cellule avec carter et sécurité ? Bon… je garde l’idée pour mon stage."]}],rew:{t:50}},
 {id:'scout',n:'Repérer les adversaires',giver:'arbitre',where:'Tournoi des GMP',intro:["Avant le tournoi, va saluer les autres IUT. Le fair-play, c’est la moitié de la victoire."],
  steps:[{any:['tour0','tour1','tour2'],t:'Salue les équipes d’Angers, du Mans et de Rennes',lines:["Salut Nantes ! On se retrouve en finale ?"]},{npc:'arbitre',t:'Reviens voir l’arbitre',lines:["Parfait. Maintenant, bonne chance."]}],rew:{t:60,free:1}},
 {id:'cardio',n:'Remise en forme',giver:'suaps',where:'MRC · salle de combat',intro:["Les TP debout à la halle, ça use le dos. On parle ergonomie, puis tu vas faire un tour de kayak."],
  steps:[Q('suaps','Réponds au coach','Pour soulever une charge lourde au sol, on garde…',['Le dos droit et on plie les jambes','Les jambes tendues et le dos rond','Les bras tendus loin du corps'],0,'Dos droit, charge près du corps, on pousse avec les jambes : c’est la base de l’ergonomie en atelier.'),
   {npc:'kayak',t:'Va faire un tour de kayak à la guinguette',lines:["Trois kilomètres sur l’Erdre, joli rythme ! Le coach va être content."]},{npc:'suaps',t:'Reviens voir le coach du SUAPS',lines:["Bravo. Corps sain, esprit sain, et pièces aux cotes."]}],rew:{t:60}},
 {id:'table',n:'La table bancale',giver:'serveur',where:'Guinguette de Port-Jean',intro:["Toutes les tables de la terrasse sont bancales. Les clients renversent leur verre…"],
  steps:[Q('serveur','Explique au serveur d’où vient le problème','Une table à quatre pieds bancale, c’est d’abord un défaut de…',['Planéité (les quatre pieds ne sont pas dans le même plan)','Couleur','Masse'],0,'Trois points définissent toujours un plan : le quatrième pied est en trop. On corrige la longueur des pieds, ou on fait des tables à trois pieds !'),
   {npc:'serveur',t:'Usine des cales à la fraiseuse conventionnelle (10/20 min) et rapporte-les',need:needMach('cote',10),needLines:["Les cales sont prêtes ? Il y a du monde ce soir…"],lines:["Plus une table ne bouge. Ta crêpe est offerte, et la suivante aussi."]}],rew:{t:70}},
 {id:'sono',n:'La sono de la chanteuse',giver:'musicien',where:'Guinguette de Port-Jean',intro:["Mon câble jack a lâché juste avant le concert ! Le Super U en vend peut-être ?"],
  steps:[{npc:'storeB',t:'Trouve un câble jack au Super U',lines:["Un câble jack 6,35 ? Rayon multimédia, tiens. Bon concert !"]},{npc:'musicien',t:'Rapporte le câble à la chanteuse',lines:["Tu m’as sauvé la soirée ! La prochaine chanson est pour toi."]}],rew:{t:50,free:1}},
 {id:'dossier',n:'Le dossier perdu',giver:'sec1',where:'Secrétariat (département GMP)',intro:["Un dossier de stage a disparu. Il était sur mon bureau ce matin…"],
  steps:[{any:['sec3','deleg','cafet'],t:'Cherche le dossier : Catherine Ricou, le délégué, la cafét’',lines:["Un dossier bleu ? Non… Ah si, il était sous un plateau !"]},{npc:'sec1',t:'Rapporte le dossier à Anne Becquard',lines:["Merci ! Sans lui, une convention n’aurait jamais été signée."]}],rew:{t:50}},
 {id:'cafe',n:'La machine à café',giver:'cafet',where:'Département GMP',intro:["Le broyeur de la machine à café s’use en trois mois. Un spécialiste des matériaux pourrait m’aider ?"],
  steps:[Q('t:Jacky Foucher','Demande à Jacky Foucher (halle techno)','Une meule qui s’use trop vite : il faut un matériau plus…',['Dur','Mou','Léger'],0,'La résistance à l’usure suit surtout la dureté : acier traité, carbure, céramique.'),{npc:'cafet',t:'Rapporte la solution à la cafét’',lines:["Un broyeur en acier traité, commandé ! Café offert jusqu’à la fin du semestre… ou presque."]}],rew:{t:40,free:1}},
 {id:'alternance',n:'Et l’alternance ?',giver:'t:Fred Castells',where:'Campus',ch:'stage',intro:["Tu as pensé à l’alternance en 2e année ? Vraiment, penses-y. Naval Group, par exemple…"],
  steps:[{npc:'novatics',t:'Demande conseil au recruteur Novatics (hall de l’IUT)',lines:["Un CV d’une page, tes projets de SAÉ, et une lettre qui parle de l’entreprise, pas de toi."]},
   {npc:'sec2',t:'Récupère le calendrier d’alternance au secrétariat',lines:["Voilà le calendrier : 2 semaines à l’IUT, 2 semaines en entreprise, à partir de la 2e année."]},{npc:'t:Fred Castells',t:'Rapporte tout à Fred Castells (campus)',lines:["Parfait. Tu vois, l’alternance, c’est l’avenir. Et Naval Group, penses-y."]}],rew:{t:80}},
 {id:'pression',n:'La pompe du Callaway',giver:'bar3',where:'Quartier du Bouffay',intro:["Ma tireuse n’a plus de pression. Toi qui fais de la méca, aide-moi."],
  steps:[Q('bar3','Aide le barman à régler la pression','1 bar, c’est environ…',['100 000 Pa','1 000 Pa','10 Pa'],0,'1 bar = 10⁵ Pa, à peu près la pression atmosphérique.'),{npc:'bar1',t:'Récupère un joint neuf au Côté Plage',lines:["Un joint de tireuse ? J’en ai toujours un d’avance. Dis au Callaway qu’il m’en doit un."]},{npc:'bar3',t:'Rapporte le joint au Callaway',lines:["Pression OK, plus de fuite. Merci, l’ingénieur !"]}],rew:{t:60}},
 {id:'toeic',n:'Le TOEIC technique',giver:'t:Autin Conway',where:'Hall de l’IUT',ch:'gmp',intro:["Let’s practise some technical English!"],
  steps:[Q('t:Autin Conway','First question','A « lathe » is…',['Un tour','Une fraiseuse','Une perceuse'],0,'Lathe = tour, milling machine = fraiseuse, drill = perceuse.'),Q('t:Autin Conway','Second question','On a drawing, « tolerance » means…',['L’écart admissible sur une cote','Le prix de la pièce','La matière de la pièce'],0,'Tolerance = l’écart admissible. Comme le nom du jeu !')],rew:{t:60}},
 {id:'voltaire',n:'Le Projet Voltaire',giver:'t:Sophie Gaillard',where:'Hall de l’IUT',ch:'gmp',intro:["Un rapport de stage sans faute, c’est le respect du lecteur. On s’entraîne ?"],
  steps:[Q('t:Sophie Gaillard','Question d’orthographe','Quelle phrase est correcte ?',['Les pièces que j’ai usinées','Les pièces que j’ai usiné','Les pièces que j’ai usinés'],0,'Avec avoir, le participe s’accorde avec le COD placé avant : « que » reprend « les pièces », féminin pluriel.')],rew:{t:50}},
 {id:'recherchev',n:'La RECHERCHEV',giver:'t:Sarah Oueslatti',where:'Département GMP',ch:'gmp',intro:["TP Excel ! Montre-moi que tu maîtrises la RECHERCHEV."],
  steps:[Q('t:Sarah Oueslatti','Question Excel','RECHERCHEV cherche une valeur…',['Dans la première colonne d’un tableau','Dans la dernière ligne d’un tableau','Dans un graphique'],0,'RECHERCHEV(valeur ; tableau ; n° de colonne ; FAUX) cherche dans la 1re colonne et renvoie la valeur de la colonne demandée.')],rew:{t:50}}
);
QS.push(
 {id:'nuit',n:'La nuit à la halle',giver:'tech',req:s=>!!s.won.cheffe,ch:'main',where:'Département GMP',
  intro:["Tu as entendu ? Cette nuit, la Bellotti s’est arrêtée en plein cycle. Broche bloquée, alarme, et une pièce à moitié usinée dans l’étau.","À trois semaines de l’audit, si la halle passe pour un atelier mal tenu, c’est fini. Aide-moi à comprendre ce qui s’est passé."],
  steps:[{npc:'tech',t:'Écoute le diagnostic du technicien',lines:["La broche n’est pas cassée : une bride de serrage a été oubliée dans la zone de travail. La fraise l’a percutée.","Ce n’est pas du sabotage. C’est quelqu’un qui travaillait seul, sans contrôle avant le lancement."]},
   {npc:'t:Jacky Foucher',t:'Consulte le registre des badges avec Jacky Foucher (halle techno)',lines:["Registre des accès… 21 h 52 : badge étudiant, 1re année. Lucas Morel.","Je le connais. Il est discret, il bosse beaucoup. Il est encore à l’atelier en ce moment, au fond."]},
   {npc:'lucas',t:'Parle à Lucas Morel, au fond de la halle technologique',choice:[
     {t:'« On répare ensemble. Personne n’a besoin de le savoir. »',k:'lucasCover',lines:["… Merci. Je ne sais pas comment te remercier.","Je recommence la pièce avec toi. Cette fois, on fait la check-list avant chaque cycle."]},
     {t:'« Il faut le dire à Pierre Malige. Je viens avec toi. »',k:'lucasTruth',lines:["Tu as raison. Si je me tais, quelqu’un d’autre se fera reprocher l’arrêt de la machine.","Tu viendras vraiment avec moi ? … D’accord. Allons-y avant que j’aie peur."]}],
    lines:["*Lucas range des outils, les mains qui tremblent.*","C’est moi. J’étais en retard sur ma pièce de TP, je voulais la finir avant le contrôle. Je suis venu le soir, avec mon badge.","J’ai oublié la bride dans la zone. J’ai entendu le choc… et je suis parti. J’ai honte. Je vais être exclu, c’est ça ?"]},
   {npc:'t:Younes El Gazi',t:'Refais la pièce sur la Bellotti avec Lucas (12/20 min), puis va voir Younes El Gazi',need:needMach('profile',12),needLines:["La Bellotti est réparée, mais il faut refaire la pièce proprement. 12/20 au minimum."],lines:["Pièce conforme, broche saine. Et j’ai vu que vous avez affiché une check-list de démarrage sur la machine. C’est exactement ça, la culture atelier."]},
   {npc:'cheffe',t:'Fais le point avec Pierre Malige',lines:["J’ai lu le rapport d’incident. Une erreur, une réparation, une check-list : c’est ce qu’on attend d’un atelier sérieux.","L’auditrice arrive demain. Je veux que ce soit toi qui présentes la halle."]}],
  rew:{t:200,free:2}},
 {id:'audit',n:'L’audit',giver:'cheffe',req:s=>qDone('nuit'),ch:'main',where:'Bureau de la direction',
  intro:["Hélène Verdier, du cabinet Optimax, attend dans le hall de l’IUT. Elle va décider si la halle technologique coûte trop cher.","Elle ne connaît pas l’usinage, mais elle connaît les chiffres. Réponds-lui avec des chiffres… et avec ce que tu as vécu ici."],
  steps:[Q('audit','Accueille l’auditrice dans le hall de l’IUT','Première question : comment mesurez-vous qu’une machine est bien utilisée ?',['Avec le TRS : disponibilité × performance × qualité','Au nombre d’étudiants qui passent devant','Au prix d’achat de la machine'],0,'Le TRS (taux de rendement synthétique) croise le temps où la machine tourne, sa cadence réelle et la part de pièces bonnes.',["*Hélène Verdier ouvre un classeur épais.*","Bonjour. Je vais être directe : votre halle coûte cher. Convainquez-moi."]),
   Q('audit','Deuxième question de l’auditrice','Pourquoi ne pas tout faire en simulation, sans machine réelle ?',['Parce que la simulation ne remplace ni la matière, ni les copeaux, ni l’erreur réelle','Parce que les ordinateurs sont trop chers','Parce que c’est interdit'],0,'NCSimul détecte les collisions, mais seule la machine apprend le serrage, les vibrations, l’usure d’outil… et les erreurs qu’on ne refait jamais.',["Hm. Et la simulation ? On me dit qu’elle coûte dix fois moins cher."]),
   Q('audit','Dernière question de l’auditrice','On m’a parlé d’un incident sur la Bellotti. Qu’en avez-vous fait ?',['Analyse, réparation, check-list de démarrage : l’erreur a rendu l’atelier plus sûr','On l’a caché pour ne pas vous inquiéter','Rien, ça arrive'],0,'Un incident bien traité, c’est la preuve d’un atelier vivant qui apprend : c’est la logique de l’amélioration continue.',["Dernière chose. Un incident a eu lieu la semaine dernière. Je veux votre version."]),
   {npc:'cheffe',t:'Rapporte la décision à Pierre Malige',lines:["… Elle a appelé. Avis favorable : la halle reste ouverte, avec un budget de renouvellement sur trois ans.","Elle a écrit une phrase dans son rapport : « Les étudiants y apprennent ce qu’aucun tableur ne mesure. » Merci."]}],
  rew:{t:300,free:3}}
);
QS.forEach(q=>{if(q.rew&&q.rew.cards)q.rew.cards=q.rew.cards.filter(n=>COLL.some(i=>CARDS[i].n===n))});
QS.forEach(q=>{if(!q.ch)q.ch=q.id==='novapiece'||q.id==='convention'?'stage':'side'});
function quizScript(q,st,step){const z=step.quiz;
  return{lines:[...step.lines,z.q],choices:z.a.map((t,i)=>({t,go:()=>i===z.ok?{lines:['✅ Exact ! '+z.why],end:()=>questAdvance(q,st)}:{lines:['❌ Pas tout à fait. '+z.why,'Réfléchis et reviens me voir pour retenter.']}}))}}
function questAdvance(q,st){st.st++;if(st.st>=q.steps.length){st.done=1;const out=questReward(q);setTimeout(()=>toast(`✅ Quête terminée : ${q.n} · ${out.join(', ')}`),200)}else toast(`📜 ${q.n} : ${q.steps[st.st].t}`);save();renderStory();trackRender()}
function qsS(){const s=stS();s.qs=s.qs||{};return s.qs}
function questReward(q){const out=[];const r=q.rew||{};if(r.t){S.t+=r.t;out.push(`+${r.t} 🎟`)}if(r.free){S.free+=r.free;out.push(`+${r.free} booster${r.free>1?'s':''}`)}if(r.pts){S.pts=(S.pts||0)+r.pts;out.push(`+${r.pts} ⚙️`)}
  (r.cards||[]).forEach(n=>{const id=cardByName(n);if(id){S.col[id]=(S.col[id]||0)+1;out.push(`la carte « ${n} »`)}});save();confetti(110);return out}
function questHook(id){const qs=qsS(),s=stS();let blocked=null;
  for(const q of QS){const st=qs[q.id];if(!st||st.done)continue;const step=q.steps[st.st];if(!step)continue;
    if(step.any&&step.any.includes(id)){st.got=st.got||[];if(st.got.includes(id))continue;st.got.push(id);const left=step.any.length-st.got.length;save();
      return{lines:[...step.lines,left?`(Encore ${left} à obtenir.)`:'(C’est bon, tout y est !)'],end:()=>{if(!left){st.got=[];questAdvance(q,st)}else{renderStory();trackRender()}}}}
    if(step.npc===id){if(step.need&&!step.need()){if(!blocked)blocked={lines:step.needLines};continue}
      if(step.quiz)return quizScript(q,st,step);
      if(step.choice)return{lines:step.lines,choices:step.choice.map(c=>({t:c.t,go:()=>({lines:c.lines,end:()=>{const s=stS();s.flags=s.flags||{};s.flags[c.k]=1;questAdvance(q,st)}})}))};
      return{lines:step.lines,end:()=>{step.done&&step.done();questAdvance(q,st)}}}}
  for(const q of QS){if(q.giver!==id||qs[q.id])continue;if(q.req&&!q.req(s))continue;
    return{lines:q.intro,choices:[{t:'✅ Accepter la quête',go:()=>{qs[q.id]={st:0};s.track=q.id;save();renderStory();setTimeout(trackRender,50);return{lines:[`Quête « ${q.n} » acceptée.`,`Objectif : ${q.steps[0].t}.`]}}},{t:'Plus tard',go:()=>({lines:['Pas de souci, repasse quand tu veux.']})}]}}
  return blocked}
function questBadge(id){const qs=qsS(),s=stS();for(const q of QS){const st=qs[q.id];if(st&&!st.done){const step=q.steps[st.st];if(step&&(step.npc===id||(step.any&&step.any.includes(id)&&!(st.got||[]).includes(id))))return '<b class="nb nb-quest">❓</b>'}}
  for(const q of QS)if(q.giver===id&&!qs[q.id]&&(!q.req||q.req(s)))return '<b class="nb nb-quest">❗</b>';return ''}
const PCE={tech:'le technicien d’atelier',cao:'Sébastien Le Loch',lean:'Tony Maurin',maths:'Isabelle Nicolleau'};
function qDone(id){const x=qsS()[id];return !!(x&&x.done)}
function chapters(){const s=stS(),gmp=QS.filter(q=>q.ch==='gmp');return[
 ['La rentrée','Parle au délégué de promo, dans le département GMP.',s.intro?1:0,1],
 ['Les épreuves de la rentrée','Bats les quatre enseignants qui font passer les épreuves A, B, C et D.',piecesFound(),4],
 ['Le duel de la direction','Rapporte les pièces et bats Pierre Malige.',s.won.cheffe?1:0,1],
 ['La nuit à la halle','La Bellotti s’est arrêtée en pleine nuit. Qui était là ?',qDone('nuit')?1:0,1],
 ['L’audit','Défends la halle technologique face au cabinet Optimax.',qDone('audit')?1:0,1],
 ['Le stage','Convention, pièce d’essai Novatics, rapport et soutenance.',['convention','novapiece','rapport'].filter(qDone).length,3],
 ['Le savoir-faire GMP','Métrologie, cotation, CAO, RDM, lean, usinage : les quêtes du département.',gmp.filter(q=>qDone(q.id)).length,gmp.length],
 ['La vie étudiante','Aide les gens du campus, de Carquefou, de la guinguette et du Bouffay.',QS.filter(q=>q.ch==='side'&&qDone(q.id)).length,QS.filter(q=>q.ch==='side').length],
 ['Le diplôme','Valide ton BUT GMP auprès de Pierre Malige.',qDone('diplome')?1:0,1]]}
function curObjective(){const s=stS(),qs=qsS();
  const tq=QS.find(q=>q.id===s.track&&qs[q.id]&&!qs[q.id].done);if(tq){const st=qs[tq.id];return{h:tq.n,t:tq.steps[st.st].t}}
  if(!s.intro)return{h:'La rentrée',t:'Parle au délégué de promo (département GMP)'};
  if(piecesFound()<4){const miss=['tech','cao','lean','maths'].filter(k=>!s.won[k]).map(k=>PCE[k]);return{h:`Épreuves de la rentrée · ${piecesFound()}/4`,t:`Bats ${miss.join(', ')} (département GMP)`}}
  if(!s.won.cheffe)return{h:'Le duel de la direction',t:'Bats Pierre Malige dans le département GMP'};
  for(const id of ['nuit','audit','diplome']){const q=QS.find(x=>x.id===id);if(!qs[id]&&(!q.req||q.req(s)))return{h:q.n,t:`Va voir ${({nuit:'le technicien d’atelier (département GMP)',audit:'Pierre Malige (département GMP)',diplome:'Pierre Malige (département GMP)'})[id]}`};if(qs[id]&&!qs[id].done)return{h:q.n,t:q.steps[qs[id].st].t}}
  const aq=QS.find(q=>qs[q.id]&&!qs[q.id].done);if(aq){const st=qs[aq.id];return{h:aq.n,t:aq.steps[st.st].t}}
  const nq=QS.find(q=>!qs[q.id]&&(!q.req||q.req(s)));if(nq)return{h:'Nouvelle quête',t:`${nq.n} : va voir le personnage marqué ❗ (${nq.where})`};
  return{h:'Tout est fait',t:'Complète ta collection et remets ton titre en jeu au Tournoi des GMP'}}
function trackRender(){const el=$('#objTrack');if(!el||!ST)return;const o=curObjective();const h=`<small>📍 ${o.h}</small><b>${o.t}</b>`;if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h;el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}
function openQuestLog(){const qs=qsS();const act=QS.filter(q=>qs[q.id]&&!qs[q.id].done),done=QS.filter(q=>qs[q.id]&&qs[q.id].done),todo=QS.filter(q=>!qs[q.id]);
  const tr=stS().track;
  modal(`<div class="mbox qlog"><h3>📜 Journal</h3>
   <h4>Histoire principale</h4><div class="chaps">${chapters().map(([n,d,v,mx],i)=>`<div class="chap ${v>=mx?'ok':''}"><span>${v>=mx?'✓':i+1}</span><div><b>${n}</b><small>${d}</small><i><em style="width:${Math.round(v/mx*100)}%"></em></i></div><code>${v}/${mx}</code></div>`).join('')}</div>
   <h4>Quêtes en cours</h4>
   ${act.length?act.map(q=>{const st=qs[q.id];const step=q.steps[st.st];return `<div class="qrow ${tr===q.id?'trk':''}"><div><b>${q.n}</b><small>Étape ${st.st+1}/${q.steps.length}${step.any?` · ${(st.got||[]).length}/${step.any.length}`:''}${step.quiz?' · question':''}</small><p>👉 ${step.t}</p></div><button class="btn sm" data-trk="${q.id}">${tr===q.id?'📍 Suivie':'Suivre'}</button></div>`}).join(''):'<p class="note">Aucune quête en cours. Cherche les ❗ au-dessus des personnages.</p>'}
   ${todo.length?`<h4>À découvrir</h4>${todo.map(q=>`<div class="qrow dim"><div><b>${q.req&&!q.req(stS())?'🔒 ':'❗ '}${q.n}</b><small>${q.where}</small></div></div>`).join('')}`:''}
   ${done.length?`<h4>Terminées (${done.length}/${QS.length})</h4>${done.map(q=>`<div class="qrow ok"><div><b>✓ ${q.n}</b></div></div>`).join('')}`:''}
   <div class="acts"><button class="btn" data-x>Fermer</button></div></div>`);
  document.querySelectorAll('#modal [data-trk]').forEach(b=>b.onclick=()=>{const s=stS();s.track=s.track===b.dataset.trk?null:b.dataset.trk;save();trackRender();openQuestLog()})}
{const _ns=npcScript;npcScript=function(id){const qh=questHook(id);if(!qh)return _ns(id);let nat=null;try{nat=_ns(id)}catch(e){}
  if(nat&&(nat.duel||nat.choices||nat.shop||nat.end)){const other={t:nat.duel?'⚔ Parler du duel':'💬 Autre chose',go:()=>nat};
    if(qh.choices)qh.choices.push(other);else if(!qh.end)qh.choices=[{t:'D’accord',go:()=>({lines:['À tout à l’heure !']})},other]}
  return qh}}
{const _bf=badgeFor;badgeFor=function(n,s){return questBadge(n.id)||_bf(n,s)}}
