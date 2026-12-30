# Architecture proposée

## Trois composants distincts

| Composant | Responsabilité | Livraison envisagée |
| --- | --- | --- |
| Éditeur autonome | Construction, catalogue, vue 3D, sauvegarde / export | Application web locale/PWA, puis paquet PC |
| Format portable | Définition des pièces, objets, effets et versions | Schéma JSON versionné, extension .raptorhome |
| Importateur + carte HA | Import, association des entités, rendu temps réel, commandes | Intégration HACS et carte Lovelace |

L'éditeur n'a pas besoin de connaître les mots de passe, adresses, réseaux ou jetons de Home Assistant. La connexion domotique est limitée à l'intégration dans Home Assistant.

Le dépôt central sera le point d'entrée de l'éditeur et des spécifications. Si l'éditeur et l'intégration ont des cycles de publication différents, l'intégration HACS disposera d'un dépôt dédié pour éviter de confondre les versions distribuées par HACS.

## État de l'alpha 0.2

L'éditeur initial est un HTML autonome JavaScript, Canvas 2D et WebGL natif sans dépendances. Les modèles sont des maillages générés localement. Le schéma 1 actuel utilise `rooms`, `walls`, `openings`, `objects` au premier niveau (un étage), et les objets acceptent `elevation` et `entity` facultatifs. Les pièces peuvent définir `wallColor` et `floorMaterial`. Le modèle conceptuel multi-étages ci-dessous reste une cible future, pas un format accepté par l'alpha.

La simulation est locale et indépendante des états HA : elle ne doit pas être confondue avec un état réel. Aucun jeton ni adresse HA n'est stocké. L'identifiant `entity` facultatif est une proposition de liaison, à vérifier lors d'un futur import.

## Alpha 0.3 : carte Home Assistant

La carte est un composant JavaScript frontend, généré par `card/build.cjs` depuis le moteur de l'éditeur et `card/runtime.js`. Le projet validé et les liaisons explicites par ID d'objet sont enregistrés dans la configuration de la carte. Pas de service backend, de stockage de jeton ou de requête à un serveur externe. Les états viennent de l'objet `hass` fourni par Home Assistant. Les commandes sont limitées à des services prédéfinis et nécessitent une action utilisateur explicite et l'activation des contrôles. Les permissions natives HA s'appliquent. Le mode de démonstration autonome injecte uniquement des états fictifs.

## Choix techniques envisagés

- TypeScript et Three.js : un vrai modèle 3D réutilisable des deux côtés.
- Caméra orthographique, éclairages dynamiques, matériaux simples, rendu adaptatif pour tablettes et Raspberry Pi.
- Éditeur avec vue 2D pour construire et vue 3D pour meubler et contrôler le rendu.
- Export JSON versionné avec dimensions en mètres, identifiants stables et références de modèles du catalogue.
- Application web hors ligne autant que possible ; distribution Windows dans une phase ultérieure, après tests.
- Côté Home Assistant : intégration avec import/gestion de projets, stockage local, carte personnalisée, états remontés par l'API HA avec les permissions de l'utilisateur connecté.

## Début de spécification du fichier

Exemple conceptuel, non encore accepté par un logiciel :

```json
{
  "schemaVersion": 1,
  "name": "Maison de démonstration",
  "units": "m",
  "floors": [
    {
      "id": "rdc",
      "name": "Rez-de-chaussée",
      "walls": [
        {"id": "wall-1", "from": [0, 0], "to": [5, 0], "height": 2.5, "thickness": 0.12}
      ],
      "objects": [
        {
          "id": "lamp-1",
          "assetId": "lighting.floor_lamp.001",
          "position": [1.5, 0, 2.0],
          "rotationY": 0,
          "interaction": {"kind": "light"}
        }
      ]
    }
  ]
}
```

Le schéma définit uniquement le modèle. Les liaisons réelles aux entités HA seront stockées séparément après import. L'alpha accepte déjà un identifiant proposé facultatif par objet, sans identifiant de connexion ni secret. Les imports seront validés, limités en taille et ne permettront pas d'exécuter de scripts arbitraires. Les chemins de fichiers externes et ressources non approuvées seront contrôlés.

## Modèle de comportement

- Lumière : intensité et couleur réelles pilotent les sources lumineuses (y compris les LED).
- Volet : position remontée par HA, animation seulement si la position est disponible.
- Capteurs : affichage de valeurs connues ; indisponible et inconnu distingués.
- Commandes : seulement les entités volontairement associées, avec prise en compte des droits et confirmations configurables.
- Panne réseau : afficher l'état indisponible plutôt que simuler une commande réussie.

## Compatibilité

Le numéro de version du fichier sera indépendant du numéro des releases. Le lecteur vérifiera sa compatibilité avant import. Les migrations seront explicites et réversibles par une sauvegarde.
