# Journal des changements

## Non publié — Alpha de développement 0.4 (30 décembre 2026)

- Glisser-déposer du catalogue (desktop et geste tactile horizontal), poignées de redimensionnement et de rotation, boutons ±90° et flèches clavier.
- Redimensionnement visuel des pièces et modification des extrémités des murs indépendants.
- Aimantation des axes de murs et pièces, activable/désactivable, grille indépendante au centimètre/5/10/25/50 cm et lignes guides.
- Caméra 2D stable pendant les manipulations ; import/export du schéma 1 inchangé.
- Tests automatisés des transformations, de l'aimantation et du placement passés avec DOM simulé ; tests de gestes sur navigateur réel encore nécessaires.

## Non publié — Alpha de développement 0.3 (30 décembre 2026)

- Première carte dashboard Home Assistant autonome, générée à partir du moteur de l'éditeur.
- Import `.raptorhome` dans le configurateur graphique, recherche d'entités HA, associations par identifiant stable conservées à la réimportation.
- Marqueurs tactiles, rotation/zoom, éclairage RGB et position de volets selon les états reçus ; vue 2D de secours.
- Commandes autorisées explicitement, désactivées en aperçu, hors connexion ou si l'entité est indisponible. Confirmation de coupure des interrupteurs/prises et ventilateurs.
- Démonstration HTML avec entités fictives, métadonnées HACS et documentation d'installation manuelle.
- Tests automatisés sur DOM/WebGL/HA simulés passés. Installation réelle, interface navigateur et performances Pi non validées.

## Non publié — Alpha de développement 0.2 (30 décembre 2026)

- 34 modèles, recherche et catégories ; nouveaux équipements RGB, WLED, volets, aspirateur, salle de bain, poutres.
- Rendu miniature affiné : parquet/carrelage, murs colorés, formes arrondies, coupe des murs intérieurs.
- Simulation locale jour/nuit avec huit sources lumineuses, couleur/intensité et position des volets.
- Élévation, duplication, sélection 3D et brouillon local.
- Préparation des associations d'entités par identifiant ou liste importée, intégrées à l'export ; aucune connexion à HA.
- Tests du modèle et du rendu EGL passés ; l'interface navigateur reste à tester.

## Non publié — Alpha de développement 0.1 (30 décembre 2026)

- Éditeur HTML autonome, plan 2D et maquette WebGL.
- Pièces, murs, portes, fenêtres et 18 modèles de mobilier paramétrables.
- Sélection, déplacement du mobilier, rotation, dimensions, couleurs et historique.
- Export/import local du fichier `.raptorhome` (schéma 1).
- Maison de démonstration fictive et tests du modèle passés ; rendu navigateur à valider.
- Importateur Home Assistant et éclairages dynamiques non implémentés.

## Non publié — Conception

- Définition du concept et du parcours utilisateur : éditeur autonome, fichier portable, importateur et carte Home Assistant.
- Direction artistique miniature 3D cosy et premières familles de meubles.
- Architecture proposée, feuille de route, documentation et suivi des futures versions.


