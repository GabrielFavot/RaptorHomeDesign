# Raptor Home Design — alpha 0.15

Téléchargez `index.html` (Download raw file) et ouvrez-le dans Chrome, Edge ou Firefox sur un PC avec WebGL. Aucun serveur ni compte requis. L'éditeur fonctionne hors ligne.

## Nouveaux gestes d'édition (alpha 0.4)

- Glisser-déposer un meuble depuis le catalogue sur la vue 2D (un clic puis un clic sur le plan reste possible).
- Sélectionner un meuble, le déplacer en le glissant, puis tirer l'un des quatre carrés pour changer sa largeur et sa profondeur. Maj conserve les proportions. Tirer le rond vert pour le faire pivoter ; Maj applique un pas de 15°. Les boutons ±90° et les flèches du clavier donnent un réglage rapide.
- Les pièces ont également des poignées de redimensionnement, les murs manuels des extrémités déplaçables. Un panneau de dimensions numériques reste disponible.
- Activer/désactiver l'aimant en haut : les coins des pièces et extrémités de murs proches s'alignent sur les axes existants. La grille se règle séparément (libre au centimètre, 5, 10, 25, 50 cm). Les murs obliques ne sont pas automatiquement projetés sur toute leur longueur.
- Centrer réajuste la vue après une modification ; le plan ne se recentre plus lors des déplacements.
- Pour remettre le navigateur à zéro, exporter le projet puis ouvrir en navigation privée ou supprimer le brouillon local `raptor-home-draft-v1`.

## Nouveautés alpha 0.6

- Rotation libre ou crans permanents activables (15°, 22,5°, 45°, 90°). Maj garde les crans temporaires.
- Curseur jour/nuit en haut du plan, bouton par éclairage dans la liste et portée réglable de 0,3 à 12 m. Le rendu reste une simulation, sans ombres portées physiques.
- Huit revêtements de sol, couleurs principales et couleurs de composants sur chaises, canapés/fauteuils, lits, tables/bureaux, plantes et meubles de cuisine.
- Axes d'origine X/Z et Y vertical en 3D ; mode Déplacer 3D activable, déplacement sur le plan horizontal à hauteur constante.
- Sélectionner un mur dans la liste ou le plan, choisir coupe automatique, entier, bas ou biais dans deux sens (un réglage par identifiant de mur). Le mode Murs entiers annule temporairement les coupes.
- Le bouton + Cartouche d'informations ancre une ou plusieurs mesures à la pièce ou au meuble choisi, avec titre facultatif, valeur de démo, unité, identifiant HA, position glissable et flèche facultative. Le bouton Infos masque les cartouches, les commandes d'œil activent/désactivent chaque élément ; les meubles désactivés deviennent fantômes.
- La carte Home Assistant reprend les options et récupère les valeurs des entités déclarées dans les cartouches. Pas de commandes pour les objets désactivés, et pas de valeurs fictives dans la carte réelle.

## Première maison
- **Nouveau** : créer un plan vide (exportez d'abord le projet actuel).
- **Pièce** : glisser sur le plan 2D (max. 30 m par côté).
- **Mur** : cliquer sur deux extrémités. **Porte / Fenêtre** : cliquer près du mur.
- **Catalogue** : 74 modèles originaux simplifiés, filtrables par nom. Cliquer sur un modèle, puis dans le plan.
- **Propriétés** : nom, dimensions, couleur, position, rotation, élévation ; dupliquer/supprimer le mobilier. Les pièces peuvent avoir sol parquet, carrelage ou uni et leur propre couleur de mur.
- **3D** : glisser horizontalement pour tourner, molette pour zoomer, cliquer sur un objet pour le sélectionner. Murs intérieurs en coupe par défaut ; bouton Murs pour afficher les murs entiers.
- **Exporter / Ouvrir** : fichier .raptorhome (JSON, schéma 1, mètres) ; brouillon local si le navigateur autorise localStorage. Garder un export, car le stockage local des fichiers HTML dépend du navigateur.
- Annuler / rétablir : boutons ou Ctrl+Z / Ctrl+Maj+Z.

## Simuler la maison
1. Ouvrir la maquette 3D et activer **Tester les appareils**.
2. Sélectionner le lampadaire (cliquer dessus pour basculer son état) ou un autre éclairage dans la liste des objets.
3. Régler la luminosité et la couleur via le panneau de simulation. Basculer le bouton Jour/Nuit pour mieux voir l'effet.
4. Ajouter un volet roulant, le sélectionner et régler son degré d'ouverture.

Les modèles RGB et WLED utilisent l'effet lumineux simplifié. Jusqu'à huit sources actives dans ce rendu ; pas d'ombres portées ni d'occlusion des lumières par les murs. Les volets sont simulés par des lames, sans contrôle réel.

## Préparer les entités HA
Sélectionner un meuble, puis saisir un identifiant (ex. `light.salon`) ou coller une liste d'entités via **Charger une liste d'entités**. Accepte les identifiants séparés par des espaces/retours à la ligne, ou un tableau JSON de chaînes ou objets contenant entity_id. Ensuite choisir dans les suggestions de la zone d'identifiant. La liaison facultative est enregistrée dans le projet par identifiant d'objet. Ne saisir ni jeton ni mot de passe. Le module HA et l'importateur restent à développer.

## Limites alpha et tests
Un étage, pièces rectangulaires, mobilier géométrique stylisé. Remappage heuristique des ouvertures proches lors d'un redimensionnement ; vérifier leur position après modification. Certains objets peuvent être sélectionnés plus facilement depuis la liste que directement dans la vue 3D. Pas de sauvegarde serveur ni d'intégration HACS. Ne pas partager un projet réel avec ses identifiants d'entités sans vérifier le contenu.

`node tests/model.cjs` : tests du format, des maillages, du catalogue, des associations, des matériaux et de l'historique exécutés avec DOM/WebGL simulés. Le shader jour/nuit a été compilé et les maillages rendus hors navigateur via EGL/OpenGL ES ; images inspectées. `node tests/smoke.cjs` requiert Playwright et Chromium (le binaire manquait dans l'environnement de développement ; le test de l'interface reste à exécuter sur un navigateur réel).


### Import de plans cotés (alpha 0.6)

Dans l'éditeur, utilisez **Importer un plan JSON** pour coller un plan produit par une IA, vérifier les dimensions puis importer les sols, murs et ouvertures. Voir [le format et la consigne IA](../docs/PLAN-JSON.md) et [l'exemple JSON](../examples/plan-ia.json). Le bouton **Démo** recharge la maison de démonstration après confirmation ; exportez votre projet avant de la remplacer.


### Alpha 0.7

Désactivez l'aimant pour manipuler librement les objets même avec une grille visible. Les propriétés du projet distinguent les murs extérieurs et intérieurs ; chaque mur automatique peut être ajusté. Les fenêtres disposent d'appuis réglables et les objets d'une option de placement sur un rebord. Les coupes obliques suivent la caméra ; les modes mansarde restent permanents.


### Alpha 0.8 — Exemples intégrés

Le bouton **Exemples** propose une maison classique ou un appartement ouvert simplifié, entièrement modifiables. L'appartement contient un séjour, un bureau, une cuisine, une buanderie, des WC, un escalier et du mobilier générique. Il ne contient aucune liaison domotique réelle. Le projet est aussi disponible sous forme de [fichier .raptorhome](../examples/appartement-ouvert.raptorhome).


### Alpha 0.9 — Collection créateur

25 nouveaux modèles inspirés du mobilier contemporain bois et métal : fauteuil papillon, bureau encastré, piano, cuisine noire, parcours muraux pour chats, suspensions, décoration et buanderie. Chaque modèle est une géométrie 3D originale et paramétrique. Le catalogue totalise 60 modèles. Le deuxième exemple, **L’appartement du créateur**, utilise cette collection et ne contient aucune liaison domotique réelle.


### Alpha 0.10 — Mobilier sur mesure et écrans

74 modèles, dont escalier quart tournant dans les deux sens, meuble mural avec niche de bureau, meuble synthé/vinyle, bar, tabouret, écran mural, mini-borne arcade, réfrigérateur américain, plaque, chauffe-eau, sèche-linge, spot et moniteur. Les appareils peuvent être empilés par élévation ou placement sur support. Le mode Tester les appareils simule les écrans allumés/éteints ; la carte affiche aussi les états HA compatibles. L’exemple 2 demeure une maquette stylisée et approximative sans associations domotiques réelles.


### Alpha 0.11 — Relevé coté V2

L’exemple 2 est révisé selon les dimensions mesurées : enveloppe intérieure, cloisons, poutre, mobilier et appareils. Nouveau double quart tournant schématique, lave-vaisselle, grand meuble à composition asymétrique et trame de carrelage de 34,7 cm. 76 modèles. Les implantations et mesures non confirmées restent indicatives ; aucun plan d’exécution, photographie ni association HA réelle n’est publié.


### Alpha 0.12 — Appartement V2.2

Dans **Exemples**, ouvrir **L’appartement du créateur**. **Soirée** simule un éclairage chaud et les écrans en local. **Rétablir** revient à l’état lumineux précédent. Aucun ordre domotique n’est envoyé par l’éditeur.

Trois colonnes de 60 cm, meuble de 507 cm et dégagement de 66 cm à côté du canapé. L’escalier de 274 cm est représenté sur 271 cm pour absorber provisoirement les 3 cm d’écart. Le raccord de 12 cm près du mur porteur et les positions non mesurées restent à vérifier. La coupe automatique et les appuis tiennent compte de l’épaisseur des murs. Les tests de données et de carte sont simulés, le rendu a été inspecté sous OpenGL ES hors navigateur.


## Alpha 0.15

233 modèles originaux, anciens modèles conservés. Corps du luminaire, effet et marqueur indépendants ; bouton flottant associé à plusieurs entités, spots invisibles possibles. Contacts, présence conditionnelle, station du robot, caméras, verrouillage en lecture seule et graphique énergie comparatif dans HA. Les modèles sont des interprétations miniatures originales, pas des fichiers CAO de fabricants.
