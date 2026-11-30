# TOLÉRANCE — le TCG du BUT GMP

Jeu de cartes et exploration 3D du campus de la Fleuriaye (IUT de Nantes). Aucun outil de compilation : ouvrir `index.html` suffit (en local ou sur GitHub Pages).

## Organisation

```
index.html                 structure des écrans + liste des scripts (l'ordre compte)
css/style.css              styles historiques
css/refresh.css            refonte v70 : menus, HUD, options, guide
js/vendor/three.r128.min.js  Three.js (MIT), intégré pour jouer hors ligne
js/config.js               réglages en ligne (Firebase, mot de passe)
js/data/                   élèves et cartes
js/ui/                     dessin des cartes, téléphone
js/core/core.js            sauvegarde, utilitaires, navigation, menu
js/duel/                   moteur de duel, IA, affichage du duel
js/cards/                  boosters, collection, deck
js/story/                  histoire, cartes des lieux, PNJ, quêtes, MRC League, guide
js/3d/                     rendu 3D : personnages, bâtiments, Nantes, véhicules,
                           optimisation (fusion des décors) et ambiance
js/features/               mini-jeux, boutique, défis du jour, options
js/audio/audio.js          musique générative et bruitages (Web Audio, aucun fichier son)
js/net/                    jeu en ligne (pseudo, chat, duels entre joueurs)
js/boot.js                 démarrage (charge la sauvegarde, affiche le menu)
```

Les scripts sont des scripts classiques qui partagent leurs variables globales : un fichier peut utiliser ce qu'un fichier **précédent** déclare. Pour modifier une fonction existante depuis un fichier plus loin, le jeu utilise le motif :

```js
{const _old=maFonction;maFonction=function(){const r=_old.apply(this,arguments);/* … */return r}}
```

## Ajouts v70

- `js/3d/optimize.js` : fusionne les objets immobiles d'un même matériau (environ −25 % d'appels de dessin dans l'IUT et l'atelier) et choisit la qualité « Rapide » sur les petites machines.
- `js/3d/ambiance.js` : oiseaux, feuilles d'automne, ciel étoilé, lucioles, poussière en intérieur.
- `js/story/guide.js` : colonne de lumière et flèche vers l'objectif, « 📖 Histoire » (résumé, commandes, lexique), « ❓ Que faire ? », tutoriel de bienvenue.
- `js/features/options.js` : vitesse des duels, clavier QWERTY, mode photo, mode fête, têtes géantes, cartes holographiques, grandes cartes ; deck auto équilibré, Jury plus coriace, collection ouverte sur « Possédées ».

## Ajouts v71

- `js/audio/audio.js` : musique composée en direct selon le lieu (menu, campus de jour, nuit, intérieur, duel, boss, MRC), avec fondus et réverbération ; bruitages adoucis, sons manquants ajoutés (pièce, clic, cloche, choc, ailes) et nouveaux sons (début de tour, dégâts, soin, victoire, défaite, boosters par rareté, dialogues, pas, portes). Volumes réglables dans ⚙️ Options.
- `js/3d/access.js` : après chaque chargement de lieu, vérifie que chaque personnage, chaque porte et chaque zone est atteignable avec un passage d'au moins 80 cm ; sinon il ouvre le meuble qui bloque (jamais un mur) et trace un passage piéton au sol. Résultats consultables dans la console avec `ACCESS.log`.
