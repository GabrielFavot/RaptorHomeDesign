# Carte Home Assistant — alpha 0.3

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

- Rotation, zoom, vue jour/nuit, éclairages reproduisant l'état, la luminosité et la couleur RGB si l'entité les fournit ; jusque huit sources actives. Volets reproduisant la position reçue. Les modèles précédents restent utilisables.
- Commandes directes des éclairages, prises/interrupteurs, ventilateurs, input_boolean et volets compatibles. Confirmation avant coupure des prises/interrupteurs, ventilateurs et input_boolean. Pour les autres appareils, ouverture de la fenêtre native de détails si les commandes sont autorisées.
- Entités introuvables, inconnues ou indisponibles : commandes désactivées. Aucun service appelé automatiquement, en aperçu de configuration, en lecture seule ou si la connexion est signalée perdue.
- Vue 2D de secours pour les appareils sans WebGL (simplifiée, sans ombres dynamiques).
- Aucun accès root et aucun appel externe. Les autorisations du compte HA restent applicables.

## Développement

`node card/build.cjs` génère le bundle autonome et la démonstration depuis les maillages de l'éditeur et le code de la carte. `node tests/card.cjs` vérifie le contrat de configuration, le rendu des données, les associations, les services autorisés et les gardes de sécurité avec un faux DOM/WebGL/HA. L'intégration à l'interface réelle de Home Assistant, HACS et les performances du Raspberry Pi restent à tester.

## Documentation de référence

- [Home Assistant — cartes personnalisées](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card/)
- [HACS — dépôts Dashboard](https://www.hacs.xyz/docs/publish/plugin/)
