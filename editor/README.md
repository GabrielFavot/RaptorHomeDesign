# Éditeur Raptor Home Design — alpha 0.1

Téléchargez `index.html` depuis GitHub et ouvrez-le dans un navigateur moderne sur PC. Il fonctionne hors ligne avec WebGL et Canvas 2D, sans bibliothèque externe.

## Construire
- **Nouveau** : créer un plan vide (exportez votre projet précédent).
- **Pièce** : glisser sur le plan 2D pour créer un rectangle.
- **Mur** : cliquer sur deux extrémités.
- **Porte / Fenêtre** : cliquer près d'un mur.
- **Mobilier** : choisir un modèle puis cliquer sur le plan ; sélectionner et glisser pour déplacer.
- **Propriétés** : ajuster les dimensions en mètres, la couleur, la position et la rotation ; supprimer au besoin.
- **Maquette 3D** : glisser pour pivoter la caméra, molette pour zoomer.
- **Exporter / Ouvrir** : sauvegarder ou recharger un fichier .raptorhome (JSON, schéma 1, mètres).
- Annuler / rétablir : boutons ou Ctrl+Z / Ctrl+Maj+Z.

## Limites alpha
Un étage, pièces rectangulaires, modèles géométriques simples, murs en coupe automatique, sans éclairage physique ni association HA. Les ouvertures reposent sur l'identifiant du mur dérivé des dimensions ; si une pièce change de dimensions, il peut être nécessaire de replacer ses ouvertures. Uniquement sauvegarde manuelle ; pas de compte ni d'envoi réseau. Les gros projets et les appareils mobiles ne sont pas encore validés.

## Tests
`node tests/model.cjs` (depuis la racine du dépôt) vérifie le modèle, les maillages, la validation et l'historique avec DOM/WebGL simulés.
`node tests/smoke.cjs` nécessite Playwright et Chromium (variable CHROMIUM pour son chemin). Le test navigateur n'a pas pu être exécuté dans l'environnement de développement initial : le binaire Chromium était absent.
