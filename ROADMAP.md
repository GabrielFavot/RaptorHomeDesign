# Feuille de route — Raptor Home Design

Les étapes sont des objectifs et non des dates promises. Chaque étape doit être testée avant de passer à la suivante. Le projet dispose de l'alpha 0.2 de l'éditeur autonome et de l'alpha 0.3 de la carte Home Assistant (démonstration hors ligne et installation à valider). Les tests de modèle et de rendu EGL sont passés ; les validations complètes de l'interface et de Home Assistant restent à effectuer.

**Alpha disponible :** [éditeur HTML](editor/index.html) · [guide d'essai](editor/README.md). 34 modèles, export/import, simulation de luminaires et volets, préparation facultative des identifiants d'entités. Le moteur actuel est JavaScript/WebGL autonome plutôt que TypeScript/Three.js. Les cases ci-dessous restent ouvertes jusqu'à validation navigateur complète. La [carte expérimentale](card/README.md) implémente la première partie de l'étape 5 : import, association visuelle et commandes conditionnelles. [Démonstration fictive](card/preview.html).

## Étape 0 — Base du projet ✅

- [x] Dépôt public, licence MIT, README, documentation et suivi des releases.
- [x] Trois composants définis : éditeur autonome, fichier portable, importateur et carte Home Assistant.
- [x] Direction artistique : maquette 3D isométrique cosy, originale, avec formes douces et éclairage dynamique.
- [x] Premiers tickets de développement.

## Étape 1 — Prototype de construction (V0.1) · [#1](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/1)

**Priorité immédiate : une première maison construite de A à Z.**

- [ ] Initialiser l'application web locale TypeScript, moteur 3D et interface d'édition.
- [ ] Créer un modèle de données indépendant du rendu, en mètres, avec identifiants stables.
- [ ] Dessiner des murs, des pièces et des ouvertures dans une vue 2D ; régler leurs dimensions.
- [ ] Passer à la vue 3D orthographique et déplacer la caméra sans modifier la géométrie.
- [ ] Sélectionner, déplacer, tourner et supprimer les objets ; annuler/rétablir les actions.
- [ ] Prévoir les étages, poutres et escaliers sans complexifier le premier prototype.

**Validation :** créer une maison fictive de trois pièces, déplacer une ouverture et vérifier que la 2D et la 3D restent synchronisées, sans écrire de code.

## Étape 2 — Catalogue et identité visuelle (V0.1) · [#2](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/2)

- [ ] Définir les matériaux, proportions, palette de couleurs et ombres du rendu miniature cosy.
- [ ] Créer les premiers meubles originaux : canapé, table, chaises, meuble TV, cuisine, lit, radiateur, plantes et lampes.
- [ ] Créer une bibliothèque avec aperçus, recherche, catégories et glisser-déposer.
- [ ] Permettre le réglage de la taille, de la rotation et des matériaux.
- [ ] Organiser les modèles avec identifiants stables, dimensions, points d'ancrage et licences explicites.

**Validation :** meubler entièrement les trois pièces du prototype et obtenir un rendu cohérent sur PC et écran tactile.

## Étape 3 — Fichiers et sauvegarde (V0.1) · [#3](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/3)

- [ ] Établir le format `.raptorhome` JSON versionné avec schéma de validation.
- [ ] Enregistrer et rouvrir le projet en local, avec autosauvegarde et export explicite.
- [ ] Tester les changements de version, la récupération après erreur et les références aux meubles.
- [ ] Ne jamais inclure les données de connexion dans le fichier portable ; l'alpha accepte un identifiant d'entité facultatif par objet (l'intégration gérera séparément les liaisons réelles).

**Validation :** exporter le plan, fermer l'éditeur, rouvrir le fichier et retrouver la géométrie, les meubles, les matériaux et les identifiants à l'identique.

## Étape 4 — Maison vivante, sans Home Assistant (V0.2) · [#4](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/4)

- [ ] Créer un mode démonstration autonome : basculer une lampe, varier sa luminosité et changer sa couleur.
- [ ] Rendre les sources lumineuses et les ombres visibles dans la pièce ; gérer plusieurs lampes sans surcharger le rendu.
- [ ] Ajouter les bandes RGB et guirlandes WLED, puis simuler les positions des volets.
- [ ] Établir un contrat pour les états et actions : valeur réelle, indisponible, en attente, erreur.
- [ ] Tester la performance avec WebGL, niveaux de détail et mode économique sur matériel modeste.

**Validation :** contrôler des éclairages et volets fictifs, avec un résultat visuel immédiat, sans connexion ni action réelle.

## Étape 5 — Importateur et association visuelle HA (V0.3) · [#5](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/5)

- [ ] Développer une intégration Home Assistant indépendante de l'éditeur, avec import local et aperçu.
- [ ] Afficher les objets interactifs non associés et un sélecteur d'entités filtré par type, nom, domaine, pièce ou appareil.
- [ ] Permettre : cliquer sur un objet → Associer une entité → choisir → confirmer.
- [ ] Détecter les capacités réellement proposées : marche/arrêt, intensité, RGB, position ou température, par exemple.
- [ ] Stocker les associations à partir des identifiants stables des objets et permettre de les modifier ou délier.
- [ ] Garder les associations lors d'un déplacement ou d'une réimportation ; signaler les entités manquantes.
- [ ] Créer une carte Lovelace configurable graphiquement et afficher les états en direct.
- [ ] Respecter les permissions Home Assistant, laisser les commandes sensibles sous confirmation et afficher clairement les échecs.
- [ ] Préparer et tester l'installation HACS, la sauvegarde et le retour arrière.

**Validation :** importer la maison, associer une lampe, un volet et un capteur sans YAML ; vérifier leurs états puis réimporter une version modifiée sans refaire les associations.

## Étape 6 — Premier plan réel et écran tactile

- [ ] Reprendre un plan existant avec l'accord de son propriétaire, à partir de ses dimensions et références photographiques.
- [ ] Reproduire les proportions, ouvertures, meubles et éclairages utiles.
- [ ] Tester l'angle isométrique, la lisibilité et la réactivité sur un Raspberry Pi avec écran tactile.
- [ ] Tester hors connexion, reconnexion, entités indisponibles et confirmation des commandes sensibles.
- [ ] Créer une maison fictive partageable publiquement ; ne pas publier de photos ni plan privé sans autorisation.

**Validation :** le plan réel reste utilisable au quotidien, sans remplacer le Dashboard existant tant que son propriétaire n'a pas validé la copie de test.

## Étape 7 — Distribution, mises à jour et catalogue évolutif (V0.4) · [#6](https://github.com/Inter-Raptor/RaptorHomeDesign/issues/6)

- [ ] Publier l'éditeur web/PWA hors ligne et une version Windows autonome ou portable après tests.
- [ ] Publier l'intégration HACS dans un dépôt dédié si nécessaire pour séparer les versions.
- [ ] Vérifier les nouvelles versions et afficher le changelog, la compatibilité et le bouton de mise à jour.
- [ ] Laisser l'utilisateur choisir l'installation ; jamais de mise à jour silencieuse.
- [ ] Ajouter des packs de meubles, des variantes et des améliorations sans casser les projets antérieurs.
- [ ] Documentation, exemples, tutoriels et procédure de signalement des problèmes.

**Validation :** installer une ancienne version de l'éditeur et du module HA, vérifier que les nouvelles versions sont signalées, puis tester une mise à niveau avec sauvegarde.

## Étape 8 — V1.0 stable

- [ ] Stabiliser le format, la compatibilité, les migrations et le rendu.
- [ ] Tester les fonctions d'édition, imports, commandes, dégradations de réseau et performances.
- [ ] Rédiger les guides de dépannage et d'accessibilité ainsi que les notes de version.
- [ ] Publier uniquement après validation d'une version réellement installable.

## Règles à chaque étape

- L'éditeur doit fonctionner indépendamment de Home Assistant.
- Aucun YAML nécessaire pour le parcours normal, aucune clé ni mot de passe dans le projet.
- Pas de contrôle automatique des appareils sans association volontaire et action de l'utilisateur.
- Préserver les données existantes et prévoir un retour arrière.
- Ne pas présenter une fonctionnalité comme disponible tant qu'elle n'a pas été testée.
- Ajouter les nouveautés au changelog et fermer les tickets uniquement après validation.

## Propositions

Ouvrir une issue, préciser le besoin et ajouter une illustration originale si utile. Les idées sont évaluées en fonction de la simplicité d'utilisation, de la sécurité et du rendu.
