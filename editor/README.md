# Raptor Home Design — alpha 0.4

Téléchargez `index.html` (Download raw file) et ouvrez-le dans Chrome, Edge ou Firefox sur un PC avec WebGL. Aucun serveur ni compte requis. L'éditeur fonctionne hors ligne.

## Nouveaux gestes d'édition (alpha 0.4)

- Glisser-déposer un meuble depuis le catalogue sur la vue 2D (un clic puis un clic sur le plan reste possible).
- Sélectionner un meuble, le déplacer en le glissant, puis tirer l'un des quatre carrés pour changer sa largeur et sa profondeur. Maj conserve les proportions. Tirer le rond vert pour le faire pivoter ; Maj applique un pas de 15°. Les boutons ±90° et les flèches du clavier donnent un réglage rapide.
- Les pièces ont également des poignées de redimensionnement, les murs manuels des extrémités déplaçables. Un panneau de dimensions numériques reste disponible.
- Activer/désactiver l'aimant en haut : les coins des pièces et extrémités de murs proches s'alignent sur les axes existants. La grille se règle séparément (libre au centimètre, 5, 10, 25, 50 cm). Les murs obliques ne sont pas automatiquement projetés sur toute leur longueur.
- Centrer réajuste la vue après une modification ; le plan ne se recentre plus lors des déplacements.
- Pour remettre le navigateur à zéro, exporter le projet puis ouvrir en navigation privée ou supprimer le brouillon local `raptor-home-draft-v1`.

## Première maison
- **Nouveau** : créer un plan vide (exportez d'abord le projet actuel).
- **Pièce** : glisser sur le plan 2D (max. 30 m par côté).
- **Mur** : cliquer sur deux extrémités. **Porte / Fenêtre** : cliquer près du mur.
- **Catalogue** : 34 modèles originaux simplifiés, filtrables par nom. Cliquer sur un modèle, puis dans le plan.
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
