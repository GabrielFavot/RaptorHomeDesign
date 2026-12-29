# Guide de démarrage

> Ce guide présente le parcours prévu. Le projet est actuellement en phase de conception ; aucun téléchargement ni installation HACS fonctionnels ne sont encore disponibles.

## 1. Créer une maison dans l'éditeur

L'éditeur sera utilisable sans Home Assistant, directement dans le navigateur, avec une version Windows autonome envisagée ensuite.

1. Créer un projet vide, indiquer l'unité de mesure et choisir un étage.
2. Tracer les murs sur une grille, ajuster les dimensions des pièces et placer portes/fenêtres.
3. Ajouter des meubles depuis le catalogue. Positionner, tourner et redimensionner chaque objet.
4. Choisir les couleurs et les matériaux. Placer les sources lumineuses, y compris les bandes LED.
5. Contrôler le résultat dans la vue 3D isométrique et enregistrer le fichier.

## 2. Exporter le plan

Choisir **Exporter la maison** et obtenir un fichier `.raptorhome`. Le projet doit pouvoir être réouvert et modifié dans l'éditeur sans accès Internet.

Le fichier décrira la géométrie, les matériaux, les meubles et les points d'interaction. Les identifiants Home Assistant seront associés lors de l'import. Aucun mot de passe ou jeton ne sera exporté.

## 3. Installer l'importateur Home Assistant (prévu)

Lorsque le module sera publié, son dépôt HACS sera indiqué ici avec une procédure testée, les versions compatibles et les étapes de redémarrage si nécessaire.

Ne pas ajouter ce dépôt de conception à HACS pour l'instant.

## 4. Importer et associer les appareils

Dans le futur panneau de gestion Raptor Home Design :

- sélectionner le fichier exporté ;
- prévisualiser le plan et ses objets ;
- associer chaque point interactif à une entité existante via un sélecteur Home Assistant ;
- tester une lumière, un volet ou un autre appareil ;
- choisir les commandes autorisées et les éventuelles confirmations ;
- créer une carte pour le tableau de bord, sans modifier manuellement le YAML.

Pour les appareils réels, la carte ne doit jamais inventer un état : elle affiche l'état disponible dans Home Assistant.

## 5. Retoucher plus tard

Réouvrir le projet dans l'éditeur, enregistrer une nouvelle version, puis réimporter. L'objectif est de conserver les associations d'entités grâce aux identifiants stables des objets.

Avant une mise à jour ou une réimportation, conserver une sauvegarde exportée du projet et de ses associations.
