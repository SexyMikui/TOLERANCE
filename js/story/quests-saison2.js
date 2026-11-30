/* =====================================================================
   HISTOIRE PRINCIPALE · SAISON 2 — « LE GRAND PRIX DES IUT »
   Après l'audit, Pierre Malige inscrit le département au Grand Prix des IUT :
   concevoir, financer, fabriquer et faire courir un prototype, la Fleuriaye-01.
   8 chapitres, entre l'audit et le diplôme (le diplôme demande maintenant le Grand Prix).
   Durée visée : 5 à 7 h (duels, usinage, enquête, allers-retours dans tous les lieux).
   ===================================================================== */
(function(){
if(typeof QE2==='undefined')return;
const Q=(npc,t,q,a,ok,why,lines)=>({npc,t,quiz:{q,a,ok,why},lines:lines||[]});
const done=id=>qDone(id);

/* ---------- personnages de la saison 2 (inventés) ---------- */
QE2.npc('hall',{id:'maelle',n:'Maëlle · Radio Fleuriaye',x:40,y:58,coat:'#7c3aed',seed:'maelle radio fleuriaye',fem:true,hs:3},
 ['Radio Fleuriaye, 88.2 dans le hall et nulle part ailleurs !','J’ai une émission à boucler, tu n’aurais pas un scoop ?','Le Grand Prix des IUT, c’est LE sujet de l’année.']);
QE2.npc('atelier',{id:'noah',n:'Noah · apprenti BUT1',x:40,y:62,coat:'#0ea5e9',seed:'noah apprenti but1'},
 ['Je suis en BUT1, je découvre tout. C’est quoi une gamme d’usinage déjà ?','Le technicien m’a dit de ne jamais toucher le bouton rouge. Pourquoi il est si tentant ?','Un jour je ferai une pièce à 20/20, tu verras.']);
QE2.npc('tournoi',{id:'rival',n:'Kerian Le Bihan · IUT de Saint-Nazaire',x:66,y:58,coat:'#1e3a8a',seed:'kerian le bihan saint nazaire',show:()=>done('s2c5')},
 ['Saint-Nazaire, chantiers navals, on construit des paquebots. Vous, vous faites des puzzles.','Tu verras au Grand Prix.','Votre prototype ? Joli. Pour un porte-clés.']);
QE2.npc('bouffay',{id:'mecene',n:'Mme Rivallain · fondation industrielle',x:250,y:160,coat:'#be123c',seed:'madame rivallain mecene',fem:true,hs:12},
 ['Notre fondation soutient les jeunes ingénieurs de la région.','Un dossier clair, des chiffres, un prototype : voilà ce que j’aime.','Nantes a toujours été une ville d’industrie, vous savez.']);

const S2=[
 /* ---------- 1 ---------- */
 {id:'s2c1',n:'Ch. 1 · L’annonce du Grand Prix',giver:'cheffe',ch:'main',where:'Bureau de la direction',req:s=>done('audit'),
  intro:['L’audit est passé. La halle est sauvée. Bravo.','Mais je viens de recevoir ça : le Grand Prix des IUT. Douze départements GMP, un prototype par équipe, une course à Nantes.','Le dernier GMP de Nantes à l’avoir gagné… c’était il y a vingt-trois ans. Je veux que ce soit toi qui montes l’équipe.'],
  steps:[{npc:'deleg',t:'Annonce le Grand Prix à Eliott Bureau, le délégué (département GMP)',lines:['Le Grand Prix des IUT ?! Tu es sérieux ?','Il te faut une équipe. Va convaincre des gens de la promo : Hugo, Timothée et Marius, ils sont toujours partants.']},
   {any:['s49','s66','s61'],t:'Recrute Hugo COLLIER, Timothée PONCEL (département GMP) et Marius CHALLINE (hall de l’IUT)',lines:['Un prototype ? Une course ? Évidemment que j’en suis !']},
   {npc:'maelle',t:'Fais l’annonce sur Radio Fleuriaye avec Maëlle (hall de l’IUT)',lines:['On est en direct ! Alors, l’équipe GMP se lance dans le Grand Prix ?','*au micro* Rendez-vous dans quelques semaines pour la course. Suivez la Fleuriaye-01 sur notre antenne !']},
   {npc:'deleg',t:'Mets l’équipe à l’épreuve : un duel amical contre Eliott (département GMP)',duel:{n:'Eliott Bureau',av:'🎙️',rar:['C','PC','R'],rew:90},lines:['Avant de partir à la guerre, on vérifie que le capitaine sait jouer. Un duel ?'],win:['Ok, ok, tu es le capitaine.']},
   {npc:'cheffe',t:'Rapporte la composition de l’équipe à Pierre Malige',lines:['Quatre étudiants motivés, une radio étudiante qui en parle… C’est un bon début.','Maintenant, il faut savoir CE QU’ON construit. Va voir Tony Maurin : on commence par un cahier des charges.']}],
  rew:{t:150,free:2}},
 /* ---------- 2 ---------- */
 {id:'s2c2',n:'Ch. 2 · Le cahier des charges',giver:'lean',ch:'main',where:'Salle organisation',req:s=>done('s2c1'),
  intro:['Un prototype sans cahier des charges, c’est un brouillon qui coûte cher.','On fait ça proprement : besoin, fonctions, contraintes, critères. Comme en SAÉ, mais pour de vrai.'],
  steps:[Q('lean','Analyse du besoin avec Tony Maurin','Dans la « bête à cornes », on se demande…',['À qui rend service le produit, sur quoi il agit, et dans quel but','Combien coûte le produit et qui le fabrique','Quelle couleur et quelle forme choisir'],0,'La bête à cornes : à qui ? sur quoi ? dans quel but ? C’est le point de départ de l’analyse fonctionnelle.'),
   {npc:'t:Olivier Cardin',t:'Fais valider les contraintes de sécurité par Olivier Cardin (département GMP)',lines:['Une voiture de course étudiante… Freinage, arceau, arrêt d’urgence accessible. Je veux tout voir sur le plan.','Note bien : le pilote doit pouvoir sortir en moins de 5 secondes.']},
   {ev:'talk',n:6,auto:true,t:'Interroge des gens sur le campus pour lister leurs idées (parle à 6 personnes)'},
   Q('lean','Hiérarchise les fonctions avec Tony Maurin','Pour classer les fonctions par importance, on utilise…',['Un diagramme de Pareto ou un tri croisé','Une règle à calcul','Un tirage au sort'],0,'Tri croisé ou Pareto : on compare les fonctions deux à deux et on garde les plus importantes en tête.'),
   {npc:'lean',t:'Défends le cahier des charges face à Tony Maurin',duel:{n:'Tony Maurin',av:'📋',fam:['LEAN'],rar:['C','PC','R','E'],rew:120},lines:['Un cahier des charges, ça se défend. Prouve-le-moi.'],win:['Cahier des charges validé. Direction la salle CAO.']}],
  rew:{t:180,free:2,rand:[['R',1]]}},
 /* ---------- 3 ---------- */
 {id:'s2c3',n:'Ch. 3 · La conception',giver:'cao',ch:'main',where:'Salle CAO',req:s=>done('s2c2'),
  intro:['Le cahier des charges est clair. Maintenant on dessine : châssis, liaisons, transmission.','Esquisses, contraintes, assemblages… et on vérifie tout en simulation avant de couper le moindre copeau.'],
  steps:[Q('cao','Modélise le châssis avec Sébastien Le Loch','Pour qu’une esquisse soit « totalement contrainte », il faut…',['Que toutes ses cotes et relations fixent sa forme et sa position','Qu’elle soit en bleu','Qu’elle ait au moins dix segments'],0,'Une esquisse totalement contrainte ne peut plus bouger : chaque degré de liberté est fixé par une cote ou une relation.'),
   Q('rdm','Dimensionne le tube du châssis avec Éric Foucher (labo RDM)','Le tube travaille en flexion. Pour le rendre plus rigide sans l’alourdir, on augmente surtout…',['Son diamètre','Sa couleur','Sa température'],0,'Le moment quadratique d’un tube croît très vite avec le diamètre : un diamètre un peu plus grand rigidifie beaucoup.'),
   {own:{f:'CON',n:12},auto:true,t:'Réunis une bibliothèque de pièces : possède 12 cartes Conception différentes'},
   {npc:'rdm',t:'Le calcul RDM ne passe pas : convaincs Éric Foucher en duel',duel:{n:'Éric Foucher',av:'📐',fam:['SCI','CON'],rar:['PC','R','E'],rew:140},lines:['Coefficient de sécurité de 1,1 ? Non. On ne fait pas courir quelqu’un là-dedans. Sauf si tu me prouves le contraire.'],win:['Bon… avec le tube de 30, ça passe à 2,5. Je signe.']},
   {npc:'cao',t:'Montre la maquette numérique validée à Sébastien Le Loch',lines:['Châssis, triangles, colonne de direction, transmission : tout est contraint, tout est calculé.','On lance la mise en plan. Direction la halle techno : il va falloir usiner.']}],
  rew:{t:220,free:2,rand:[['R',1],['E',1]]}},
 /* ---------- 4 ---------- */
 {id:'s2c4',n:'Ch. 4 · Les pièces',giver:'t:Jacky Foucher',ch:'main',where:'Halle techno',req:s=>done('s2c3'),
  intro:['Les plans sont arrivés. Moyeux, porte-fusées, pignons, entretoises : il y a de quoi faire.','Mais d’abord : lunettes, chaussures de sécurité, cheveux attachés. Ici on ne rigole pas avec les EPI.'],
  steps:[Q('t:Jacky Foucher','Rappel sécurité avec Jacky Foucher','Avant de lancer un usinage, la porte de la machine doit être…',['Fermée, sinon la machine refuse de démarrer','Ouverte, pour mieux voir','Démontée'],0,'Les sécurités des carters empêchent le démarrage porte ouverte : copeaux et outils cassés peuvent être projetés.'),
   {npc:'noah',t:'Forme Noah, l’apprenti BUT1, à la gamme d’usinage (halle techno)',lines:['Une gamme, c’est l’ordre des opérations ? Ébauche, demi-finition, finition… et le contrôle !','Merci ! Je t’aide pour les pièces, promis.']},
   {npc:'t:Jacky Foucher',t:'Usine les moyeux au Tour CN avec au moins 14/20, puis reviens',need:needMach('needle',14),needLines:['Pas encore de moyeu à 14/20 au Tour CN. Prends ton temps sur les cotes.'],lines:['Moyeux dans la tolérance. Parfait.']},
   {npc:'t:Jacky Foucher',t:'Usine les porte-fusées sur la Bellotti avec au moins 14/20',need:needMach('profile',14),needLines:['Les porte-fusées doivent passer à 14/20 sur la Bellotti.'],lines:['Beau profil. On garde.']},
   {ev:'mach',n:3,npc:'noah',t:'Usine encore 3 pièces de série (n’importe quelle machine), puis va voir Noah',lines:['Trois pièces de plus ! On a tout le jeu de pièces de rechange.']},
   {npc:'t:Kévin Subrin',t:'Duel de contrôle qualité contre Kévin Subrin (halle techno)',duel:{n:'Kévin Subrin',av:'🔧',fam:['PRO'],rar:['PC','R','E'],rew:150},lines:['Avant de valider tes pièces, je les mets à l’épreuve. Et toi avec.'],win:['Pièces conformes. Tu peux assembler.']}],
  rew:{t:250,free:3,pts:40}},
 /* ---------- 5 ---------- */
 {id:'s2c5',n:'Ch. 5 · Le financement',giver:'cheffe',ch:'main',where:'Bureau de la direction',req:s=>done('s2c4'),
  intro:['Bonne nouvelle : les pièces sont faites. Mauvaise nouvelle : l’inscription, les pneus, le transport… il manque 2 000 €.','Trouve des sponsors. Novatics, les commerçants, une fondation… tout le monde peut aider.'],
  steps:[{npc:'novatics',t:'Présente le projet à Novatics (hall de l’IUT)',lines:['Un prototype étudiant avec notre logo dessus ? On prend. 500 €, et on veut une photo de l’équipe.']},
   {any:['carquefood','boul','bar1'],t:'Démarche les commerçants : CarqueFood, la boulangerie de Carquefou et le Côté Plage (Bouffay)',lines:['Allez, on met 150 € et notre autocollant sur l’aileron !']},
   {npc:'mecene',t:'Convaincs la fondation de Mme Rivallain (Nantes, Bouffay, en Mégane)',lines:['Montrez-moi ce dont vous êtes capables. Je ne finance pas sur une simple promesse.']},
   {npc:'mecene',t:'Duel d’exposé face à Mme Rivallain',duel:{n:'Mme Rivallain',av:'💼',rar:['R','E','L'],rew:160},lines:['Votre dossier tient la route. Voyons si votre stratégie aussi.'],win:['Accordé : 1 000 €. Et revenez me montrer la course.']},
   {ev:'pack',n:2,auto:true,t:'Remercie les sponsors en ouvrant 2 boosters « goodies » (tes cartes servent d’autocollants)'},
   {npc:'cheffe',t:'Rapporte le budget bouclé à Pierre Malige',lines:['2 000 € pile. Tu as un avenir dans les achats, toi.','Le prototype peut être assemblé. Les essais auront lieu au gymnase du tournoi.']}],
  rew:{t:300,free:2,rand:[['E',1]]}},
 /* ---------- 6 ---------- */
 {id:'s2c6',n:'Ch. 6 · Les essais',giver:'arbitre',ch:'main',where:'Tournoi des GMP (gymnase)',req:s=>done('s2c5'),
  intro:['Le gymnase est réservé pour vos essais. Piste en huit, chronomètre, et j’arbitre.','Une autre équipe s’entraîne aussi… Saint-Nazaire. Ils sont venus repérer le terrain.'],
  steps:[{npc:'rival',t:'Fais connaissance avec l’équipe de Saint-Nazaire (gymnase)',lines:['Kerian Le Bihan, capitaine de Saint-Nazaire. On a gagné les trois dernières éditions.','Votre prototype ? Mignon. On verra à la course.']},
   Q('maths','Calcule la vitesse maximale avec Isabelle Nicolleau (département GMP)','Roue de 0,25 m de rayon à 600 tr/min. Vitesse du véhicule ≈',['15,7 m/s (environ 56 km/h)','600 km/h','2,5 m/s'],0,'v = ω·r = (600 × 2π / 60) × 0,25 ≈ 15,7 m/s, soit environ 56 km/h.'),
   {npc:'t:Élodie Paquet',t:'Règle la transmission : usine un pignon au centre 5 axes à 14/20 minimum (halle techno)',need:needMach('gamme',14),needLines:['Le pignon doit passer à 14/20 au centre 5 axes.'],lines:['Le nouveau pignon est monté. Rapport de transmission optimisé.']},
   {npc:'tour0',t:'Essai contre la montre : bats l’équipe d’Angers (gymnase)',duel:{n:'GMP Angers',av:'🏁',rar:['R','E'],rew:150},lines:['Un essai à deux voitures ? On est partants.'],win:['Vous allez vite… pour des Nantais.']},
   {ev:'win',n:3,auto:true,t:'Peaufine les réglages : gagne 3 duels (n’importe lesquels)'},
   {npc:'arbitre',t:'Fais homologuer le prototype par l’arbitre (gymnase)',lines:['Freins : OK. Arceau : OK. Arrêt d’urgence : OK. La Fleuriaye-01 est homologuée.','Rendez-vous dans une semaine. Et méfiez-vous… la nuit, les ateliers ne sont pas toujours fermés.']}],
  rew:{t:320,free:3,rand:[['E',1]]}},
 /* ---------- 7 ---------- */
 {id:'s2c7',n:'Ch. 7 · Le sabotage',giver:'tech',ch:'main',where:'Département GMP',req:s=>done('s2c6'),
  intro:['Catastrophe. Ce matin, la Fleuriaye-01 avait une biellette de direction sciée. Proprement. À la scie à métaux.','Quelqu’un est entré dans l’atelier cette nuit. Je veux savoir qui.'],
  steps:[{npc:'noah',t:'Interroge Noah, l’apprenti, qui fermait l’atelier hier soir',lines:['J’ai fermé à 19 h, promis ! Mais… il y avait de la lumière dans la salle cachée en partant.','Et j’ai trouvé ça par terre : un badge visiteur.']},
   {any:['cafet','stag','bkcrew','flic1'],t:'Enquête : la Dame de la cafét’ (département), le stagiaire Crous (RU), l’équipe du Burger King et la police (guinguette)',lines:['*note un indice dans ton carnet*']},
   {npc:'matys',t:'Va voir Matys dans la salle cachée (département GMP, derrière une porte dérobée)',lines:['Oui, j’étais là. Mais je n’ai rien fait ! J’ai vu quelqu’un avec un blouson bleu marine… marqué « Saint-Nazaire ».','Il avait l’air de chercher la voiture. Moi je ne sors jamais d’ici, tu sais.']},
   {npc:'rival',t:'Confronte Kerian Le Bihan (gymnase du tournoi)',lines:['Tiens, le capitaine nantais. Tu fais une drôle de tête.'],choice:[{t:'L’accuser devant tout le monde',k:'s2_accuse',lines:['QUOI ?! Moi ? Je… d’accord, j’étais à l’atelier. Pour repérer. Mais je n’ai rien scié !','*il est rouge de honte* Je… je vais t’aider à trouver le vrai coupable.']},{t:'Lui demander calmement ce qu’il faisait là',k:'s2_calme',lines:['… D’accord. J’étais à l’atelier, je voulais voir votre châssis. Je n’aurais pas dû.','Mais je te jure que la biellette était déjà sciée quand je suis passé. J’ai vu une silhouette avec un casque de chantier.']}]},
   {npc:'maelle',t:'Lance un appel à témoins sur Radio Fleuriaye (hall)',lines:['*au micro* Appel à témoins : quelqu’un a vu un casque de chantier dans la halle cette nuit ?','… On a un appel ! Un auditeur a vu un type en casque de chantier se vanter au Burger King d’avoir « réglé le problème nantais ». Un ancien de l’équipe d’Angers, déjà exclu l’an dernier.','Il voulait faire accuser Saint-Nazaire. L’organisation du Grand Prix vient de le bannir. Affaire classée !']},
   {npc:'t:Sébastien Garnier',t:'Refabrique la biellette : duel de rattrapage contre Sébastien Garnier (halle techno)',duel:{n:'Sébastien Garnier',av:'⚙️',fam:['PRO','CON'],rar:['R','E','L'],rew:180},lines:['Une biellette en 24 heures ? Seulement si tu me prouves que tu tiens le rythme.'],win:['Biellette usinée, montée, contrôlée. La voiture est prête.']},
   {npc:'tech',t:'Rapporte le dénouement au technicien',lines:['Un saboteur d’Angers… Incroyable. Au moins, on sait que Saint-Nazaire joue franc jeu.','Demain, c’est la course. Repose-toi. Enfin… prépare ton deck.']}],
  rew:{t:350,free:3,rand:[['E',1],['L',1]]}},
 /* ---------- 8 ---------- */
 {id:'s2c8',n:'Ch. 8 · Le Grand Prix',giver:'arbitre',ch:'main',where:'Tournoi des GMP (gymnase)',req:s=>done('s2c7'),
  intro:['Mesdames et messieurs, bienvenue au Grand Prix des IUT !','Trois manches. Les meilleurs départements GMP de l’Ouest. Et une seule Fleuriaye-01.'],
  steps:[{npc:'tour1',t:'Manche 1 : bats GMP Le Mans (gymnase)',duel:{n:'GMP Le Mans',av:'🏎️',rar:['R','E','L'],rew:180},lines:['Le Mans, 24 heures de course dans le sang. Prêt ?'],win:['Première manche pour Nantes !']},
   {npc:'tour2',t:'Manche 2 : bats GMP Rennes (gymnase)',duel:{n:'GMP Rennes',av:'🏁',rar:['E','L'],rew:200},lines:['Rennes ne lâche jamais rien.'],win:['Deux manches à zéro !']},
   {npc:'maelle',t:'Interview express sur Radio Fleuriaye avant la finale (hall de l’IUT)',lines:['*en direct* Deux victoires ! La finale contre Saint-Nazaire, c’est dans une heure. Un message pour la promo ?','Toute la Fleuriaye est derrière toi. Vas-y !']},
   {npc:'rival',t:'FINALE : bats Kerian Le Bihan et l’IUT de Saint-Nazaire',duel:{n:'Kerian Le Bihan',av:'⚓',rar:['E','L','M'],rew:400,boss:true},lines:['On a joué franc jeu. Que le meilleur gagne. Pour de vrai, cette fois.'],win:['… Bien joué. Vraiment. Nantes mérite ce trophée.']},
   {npc:'cheffe',t:'Rapporte le trophée du Grand Prix à Pierre Malige',lines:['Vingt-trois ans. Vingt-trois ans qu’on attendait ça.','Tu as monté une équipe, trouvé l’argent, usiné, résolu un sabotage et gagné. Il ne te reste qu’une chose à faire : ton diplôme.']}],
  rew:{t:600,free:5,pts:100,rand:[['L',1],['M',1]]}},
];
QE2.add(S2);
QE2.chain(S2.map(q=>q.id));
/* le diplôme arrive maintenant après le Grand Prix */
{const d=QS.find(q=>q.id==='diplome');if(d){const r=d.req;d.req=s=>(!r||r(s))&&qDone('s2c8')}}
/* chapitres du journal */
{const _c=chapters;chapters=function(){const L=_c.apply(this,arguments);const i=L.findIndex(c=>/diplôme/i.test(c[0]));L.splice(i<0?L.length:i,0,['Le Grand Prix des IUT','Concevoir, financer, fabriquer et faire courir la Fleuriaye-01.',S2.filter(q=>qDone(q.id)).length,S2.length]);return L}}
window.S2_IDS=S2.map(q=>q.id);
})();
