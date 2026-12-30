![Raptor Home Design — du plan 2D à la maquette 3D, puis à l’éclairage du soir](docs/media/demo.gif)

# Raptor Home Design

**Dessinez votre intérieur en 2D, explorez-le en 3D et préparez votre tableau de bord Home Assistant.**

Dans la maison de démonstration, déplacez le canapé, faites pivoter la maquette et passez en mode **Soirée**. Le lampadaire éclaire le salon. Tout se passe dans votre navigateur, sans compte ni serveur.

**[Télécharger l’éditeur](https://github.com/Inter-Raptor/RaptorHomeDesign/raw/refs/heads/main/editor/index.html) · [Télécharger la démo de la carte](https://github.com/Inter-Raptor/RaptorHomeDesign/raw/refs/heads/main/card/preview.html) · [Voir les nouveautés](CHANGELOG.md)**

> **Alpha 0.15** · Les démonstrations simulent les appareils. La carte et l’installation via HACS restent à valider sur une installation réelle.

## Votre première pièce

1. Ouvrez [le fichier HTML de l’éditeur](editor/index.html) téléchargé dans Chrome, Edge ou Firefox avec WebGL activé.
2. Choisissez **Plan 2D**. Tracez une pièce ou modifiez la maison fournie. Placez les portes, les fenêtres et les meubles parmi **233 modèles**.
3. Passez en **Maquette 3D**. Ajustez les dimensions et les matériaux, puis testez les éclairages et les volets.
4. Cliquez sur **Exporter** pour enregistrer votre projet dans un fichier `.raptorhome`.

![L’éditeur avec son catalogue à gauche, la maison de démonstration au centre et les propriétés à droite](docs/media/studio.jpg)

[Guide de l’éditeur](editor/README.md) · [Importer un plan coté en JSON](docs/PLAN-JSON.md) · [Exemple de plan](examples/plan-ia.json)

## Du plan au tableau de bord

L’idée est de toucher la lampe du salon sur le plan pour la commander. Ouvrez d’abord la [démo autonome](card/preview.html) pour essayer les commandes avec des appareils fictifs.

Pour tester la carte sur une copie de votre tableau de bord, importez le projet et associez les objets aux entités Home Assistant. Choisissez le rendu selon votre écran.

| Rendu | Usage |
| --- | --- |
| 3D interactive | Faites pivoter la maison pour voir derrière un mur. |
| Vue fixe | Gardez le même angle sur une tablette murale, sans WebGL. |
| Quatre vues fixes | Changez de côté par quarts de tour avec des images précalculées. |

Pour les vues fixes, utilisez **Exporter HA fixe** dans l’éditeur. Il prépare les fonds jour et nuit ainsi que les calques des appareils.

**[Installer et configurer la carte](card/README.md)**

## Participer à l’alpha

Quel objet manque dans votre pièce ? [Proposez un modèle ou signalez un problème](https://github.com/Inter-Raptor/RaptorHomeDesign/issues). Pour un bug, précisez votre navigateur, le mode de rendu et les étapes pour le reproduire. Masquez vos identifiants domotiques et vos données personnelles sur les captures.

## Documentation

- [Guide de démarrage et installation prévue](docs/DEMARRAGE.md)
- [Architecture et format de fichier](docs/ARCHITECTURE.md)
- [Direction artistique et catalogue](docs/DESIGN.md)
- [Feuille de route](ROADMAP.md)
- [Mises à jour et notifications](docs/MISES_A_JOUR.md)
- [Journal des changements](CHANGELOG.md)
- [Contribuer](CONTRIBUTING.md) · [Sécurité](SECURITY.md)

## Suivre le projet

Cliquez sur **Watch → Custom → Releases** en haut de ce dépôt pour recevoir les annonces de nouvelles versions. Les futures versions installables seront publiées dans [Releases](https://github.com/Inter-Raptor/RaptorHomeDesign/releases).

Les idées, retours et problèmes peuvent être déposés dans [Issues](https://github.com/Inter-Raptor/RaptorHomeDesign/issues).

## Licence

MIT — [voir la licence](LICENSE). Les modèles, textures et autres ressources devront également être accompagnés de licences compatibles.

Projet communautaire indépendant, non affilié à Home Assistant ou HACS.

<details>
<summary>Notes des versions précédentes et détails des exemples</summary>

### Import de plans cotés (alpha 0.6)

Dans l'éditeur, utilisez **Importer un plan JSON** pour coller un plan produit par une IA, vérifier les dimensions puis importer les sols, murs et ouvertures. Voir [le format et la consigne IA](docs/PLAN-JSON.md) et [l'exemple JSON](examples/plan-ia.json). Le bouton **Démo** recharge la maison de démonstration après confirmation ; exportez votre projet avant de la remplacer.


### Alpha 0.7

Désactivez l'aimant pour manipuler librement les objets même avec une grille visible. Les propriétés du projet distinguent les murs extérieurs et intérieurs ; chaque mur automatique peut être ajusté. Les fenêtres disposent d'appuis réglables et les objets d'une option de placement sur un rebord. Les coupes obliques suivent la caméra ; les modes mansarde restent permanents.


### Alpha 0.8 — Exemples intégrés

Le bouton **Exemples** propose une maison classique ou un appartement ouvert simplifié, entièrement modifiables. L'appartement contient un séjour, un bureau, une cuisine, une buanderie, des WC, un escalier et du mobilier générique. Il ne contient aucune liaison domotique réelle. Le projet est aussi disponible sous forme de [fichier .raptorhome](examples/appartement-ouvert.raptorhome).


### Alpha 0.9 — Collection créateur

25 nouveaux modèles inspirés du mobilier contemporain bois et métal : fauteuil papillon, bureau encastré, piano, cuisine noire, parcours muraux pour chats, suspensions, décoration et buanderie. Chaque modèle est une géométrie 3D originale et paramétrique. Le catalogue totalise 60 modèles. Le deuxième exemple, **L’appartement du créateur**, utilise cette collection et ne contient aucune liaison domotique réelle.


### Alpha 0.10 — Mobilier sur mesure et écrans

74 modèles, dont escalier quart tournant dans les deux sens, meuble mural avec niche de bureau, meuble synthé/vinyle, bar, tabouret, écran mural, mini-borne arcade, réfrigérateur américain, plaque, chauffe-eau, sèche-linge, spot et moniteur. Les appareils peuvent être empilés par élévation ou placement sur support. Le mode Tester les appareils simule les écrans allumés/éteints ; la carte affiche aussi les états HA compatibles. L’exemple 2 demeure une maquette stylisée et approximative sans associations domotiques réelles.


### Alpha 0.11 — Relevé coté V2

L’exemple 2 est révisé selon les dimensions mesurées : enveloppe intérieure, cloisons, poutre, mobilier et appareils. Nouveau double quart tournant schématique, lave-vaisselle, grand meuble à composition asymétrique et trame de carrelage de 34,7 cm. 76 modèles. Les implantations et mesures non confirmées restent indicatives ; aucun plan d’exécution, photographie ni association HA réelle n’est publié.


### Alpha 0.12 — Appartement V2.2

Dans **Exemples**, ouvrir **L’appartement du créateur**. **Soirée** simule un éclairage chaud et les écrans en local. **Rétablir** revient à l’état lumineux précédent. Aucun ordre domotique n’est envoyé par l’éditeur.

Trois colonnes de 60 cm, meuble de 507 cm et dégagement de 66 cm à côté du canapé. L’escalier de 274 cm est représenté sur 271 cm pour absorber provisoirement les 3 cm d’écart. Le raccord de 12 cm près du mur porteur et les positions non mesurées restent à vérifier. La coupe automatique et les appuis tiennent compte de l’épaisseur des murs. Les tests de données et de carte sont simulés, le rendu a été inspecté sous OpenGL ES hors navigateur.


### Alpha 0.13 — Sous-escalier

Le double quart tournant intègre un rangement compact à trois façades, ouvert côté bureau. La finition et les poignées sont personnalisables. La découpe décorative est simulée et les proportions des tiroirs sont indicatives.


### Alpha 0.15 — Trois rendus, étages et textures

Depuis le studio, **Exporter HA fixe** crée les fonds jour/nuit et calques de lumière, écran ou volet pour une vue ou quatre angles successifs. Les PNG locaux sont calculés une seule fois : la carte en mode fixe n'utilise aucun WebGL. Le mode 3D libre est toujours disponible, ainsi que l'affichage des fenêtres fantômes et des murs personnalisés. Les étages se configurent séparément dans Home Assistant. Le catalogue contient 233 modèles originaux. Les photos/GIF importés sont redimensionnés et stockés dans le projet ; les GIF utilisent une image fixe en mode léger. L'exemple public ne contient pas d'identifiants domotiques réels.

Tests du modèle, de la carte simulée, des calques et des étages réussis. Vérification navigateur et Home Assistant réel encore nécessaire. Voir [le guide d'installation et les modes](card/README.md).

</details>
