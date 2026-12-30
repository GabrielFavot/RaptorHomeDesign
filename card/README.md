# Carte Home Assistant — alpha 0.15

**Bêta de développement : à valider sur une copie de votre dashboard.** Aucune installation automatique. Commencez par la [démonstration HTML](preview.html) (téléchargez le fichier brut puis ouvrez-le dans Chrome/Edge).

## Installer la carte (pour un test volontaire)

La carte est un composant dashboard frontend, pas une intégration Python ni un add-on. Elle réutilise la session Home Assistant ouverte, sans jeton, mot de passe, adresse externe ou serveur supplémentaire.

### HACS — dépôt personnalisé (compatibilité non encore vérifiée sur une installation réelle)

1. Dans HACS, ajouter le dépôt personnalisé `https://github.com/Inter-Raptor/RaptorHomeDesign` avec la catégorie **Dashboard** (ou **Plugin** selon version).
2. Télécharger le composant de la branche principale. Le fichier distribué est `dist/RaptorHomeDesign.js`.
3. Vérifier que HACS a enregistré sa ressource JavaScript. Recharger le navigateur.
4. Sur une **copie** du tableau de bord, ajouter une carte **Raptor Home Design**.

Si HACS refuse la branche de développement, ne pas forcer : utiliser la méthode manuelle ci-dessous ou attendre la validation de la release.

### Méthode manuelle alternative

Télécharger le fichier brut [RaptorHomeDesign.js](../dist/RaptorHomeDesign.js), le copier dans le dossier `www` de la configuration Home Assistant, enregistrer la ressource `/local/RaptorHomeDesign.js` en tant que module JavaScript depuis les ressources du dashboard, puis recharger le navigateur. Ajouter via le sélecteur de cartes ou, si nécessaire, avec le type `custom:raptor-home-design`.

Ne pas remplacer ni supprimer une carte existante avant validation ; une sauvegarde récente est recommandée. Il suffit de supprimer la carte de test et sa ressource pour revenir en arrière.

## Configurer sans YAML

1. Créer le plan dans l'[éditeur HTML](../editor/index.html), puis exporter le fichier .raptorhome.
2. Ouvrir les paramètres de la carte, importer ce fichier.
3. Choisir un objet dans la liste et rechercher une entité réelle par nom ou identifiant. Les suggestions enregistrées dans le plan nécessitent une validation explicite.
4. Les associations sont stockées dans la configuration de la carte Home Assistant, indépendamment du fichier projet. Réimporter le même projet modifié conserve les associations des identifiants d'objets inchangés.
5. Les commandes sont désactivées par défaut. Activer volontairement **Autoriser les commandes tactiles**, puis enregistrer.
6. Cliquer sur un marqueur de la maquette ou choisir un appareil dans la liste en bas ; les commandes prises en charge s'affichent en fonction des capacités signalées par Home Assistant.

## Fonctions

- Rotation, zoom, vue jour/nuit, éclairages reproduisant l'état, la luminosité et la couleur RGB si l'entité les fournit ; jusqu’à 28 sources selon le GPU. Volets reproduisant la position reçue. Les modèles précédents restent utilisables.
- Commandes directes des éclairages, prises/interrupteurs, ventilateurs, input_boolean et volets compatibles. Confirmation avant coupure des prises/interrupteurs, ventilateurs et input_boolean. Pour les autres appareils, ouverture de la fenêtre native de détails si les commandes sont autorisées.
- Entités introuvables, inconnues ou indisponibles : commandes désactivées. Aucun service appelé automatiquement, en aperçu de configuration, en lecture seule ou si la connexion est signalée perdue.
- Vue 2D de secours pour les appareils sans WebGL (simplifiée, sans ombres dynamiques).
- Aucun accès root et aucun appel externe. Les autorisations du compte HA restent applicables.

## Développement

`node card/build.cjs` génère le bundle autonome et la démonstration depuis les maillages de l'éditeur et le code de la carte. `node tests/card.cjs` vérifie le contrat de configuration, le rendu des données, les associations, les services autorisés et les gardes de sécurité avec un faux DOM/WebGL/HA. L'intégration à l'interface réelle de Home Assistant, HACS et les performances du Raspberry Pi restent à tester.

## Documentation de référence

- [Home Assistant — cartes personnalisées](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card/)
- [HACS — dépôts Dashboard](https://www.hacs.xyz/docs/publish/plugin/)

## Alpha 0.14 — trois modes et plusieurs étages

- **3D interactive** : calcul WebGL, rotation libre, zoom et changement de vue. Les fenêtres fantômes sont activables indépendamment.
- **Vue fixe, 1 angle** : image de la maquette + calques PNG recadrés, sans aucun contexte WebGL dans la carte.
- **Vue fixe, 4 angles** : même principe, mais les flèches changent l'image par quarts de tour. Le premier angle est celui choisi dans le studio. Les quatre vues sont centrées.
- **Automatique** : utilise les images fixes si le projet les contient, sinon tente la 3D. Si WebGL ne fonctionne pas, utilise les images disponibles ou le plan 2D de secours.

### Créer la version fixe

Dans le studio HTML, positionner la caméra, choisir la visibilité des murs/fenêtres, puis cliquer sur **Exporter HA fixe**. Choisir la largeur (800, 1200 ou 1600 px), un ou quatre angles, les positions de volet (5 ou 11), et choisir l'export ZIP conseillé. Le studio calcule deux fonds (jour et nuit) et les calques des objets visibles (lumières, écrans, volets). Aucune connexion requise.

Décompresser l'archive dans le répertoire `www` de Home Assistant en conservant le dossier `raptorhome-…` entier. Importer son `plan.raptorhome` depuis la configuration de la carte. Le fichier contient les références aux PNG locaux ; ils sont mis en cache par le navigateur. Le format autonome stocke directement les images PNG dans le projet et convient aux plans petits (limité à environ 13 Mo). Sur un appareil peu puissant choisir 800 px et le ZIP.

Les lumières sont compositées en 2D avec la couleur et la luminosité HA ; les positions de volet sont arrondies visuellement au pas de l'export, le curseur de commande conserve la position exacte. Les effets d'éclairage sont une approximation additive, pas un calcul d'ombres ou de réfraction en temps réel. Les GIF affichent leur première image dans les vues fixes ; la 3D peut les animer. Après une modification de la géométrie, de l'image, du mobilier ou de la caméra, réexporter les calques.

### Plusieurs niveaux

Dans l'éditeur de la carte, cliquer sur **Ajouter un étage**, le nommer et importer son fichier .raptorhome. Chaque étage peut avoir ses propres entités et ses propres vues fixes, et le menu du tableau de bord permet de changer de niveau. Le mode Automatique permet de mélanger un étage en 3D et un étage en images fixes.

### Images personnelles

Les objets Tableau mural et écrans peuvent recevoir PNG, JPEG, WebP ou GIF depuis le studio. Les images sont redimensionnées à 384 px au maximum ; les GIF sont décodés et ramenés à 192 px, jusqu'à 40 images et environ 8 secondes de lecture avec une cadence limitée. Si le décodeur d'animation n'est pas disponible, seule une image est conservée. Les données restent dans le fichier de projet. Ne distribuez pas de photos privées ou de contenus dont vous ne détenez pas les droits.


## Alpha 0.15

Type indépendant `custom:raptor-home-design-v15`. Les commandes flottantes peuvent piloter plusieurs éclairages sans rendre les luminaires visibles. Contacts, présences, caméra via détails natifs, verrouillage en lecture seule et graphique énergétique comparatif. Le mode fixe utilise également des calques de changement d'état. Les images du dossier `www` peuvent être accessibles via `/local` sans authentification : ne pas y copier de projet privé ou d'image sensible. Préférer les PNG intégrés dans la configuration du dashboard si la taille le permet. Tests supplémentaires : `node tests/advanced.cjs`.
