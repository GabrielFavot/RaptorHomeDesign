# Importer un plan coté depuis une IA (alpha 0.6)
 
Aucun programme externe n'est exécuté. Le format est uniquement du JSON. Dans l'éditeur, cliquez sur **Importer un plan JSON → Copier la consigne IA**, transmettez la consigne et votre dessin coté à votre IA, puis collez le résultat. Cliquez sur **Vérifier**, puis sur **Importer le plan**. L'import remplace le projet courant après confirmation ; exportez-le auparavant. Le bouton Ouvrir accepte également un fichier JSON du même format.
 
[Exemple prêt à importer](../examples/plan-ia.json).
 
## Convention
 
- format = `raptor-plan-v1`, units = `cm`, `mm` ou `m`. Une unité commune pour toutes les mesures. Conversion interne en mètres.
- X vers la droite, Z vers le bas sur le plan, par rapport à une origine commune. Les cotes des pièces et segments sont prises sur l'axe des murs, non à l'intérieur fini.
- `rooms` contient des rectangles de sol : id unique, name, x, z (coin nord-ouest), width, depth. Facultatifs : floor (wood, woodwide, tile, tilelarge, checker, stone, carpet, plain), floorColor, wallColor (#RRGGBB), autoWalls (true par défaut).
- `walls` contient des segments explicites : id unique, from: [x,z], to: [x,z], height et thickness facultatifs (défauts 2,55 m et 0,15 m). Pour réaliser une forme irrégulière, assembler des rectangles de sol sans murs automatiques (autoWalls:false) puis déclarer le périmètre et les cloisons dans walls. Ne pas doubler les murs automatiques.
- `openings` contient les portes et fenêtres : id unique, kind (door/window), width, offset (distance jusqu'au **centre** de l'ouverture). Pour un mur automatique, utiliser room et side (north/east/south/west), offset depuis l'ouest pour les côtés nord/sud, le nord pour est/ouest. Pour un mur explicite, utiliser wall et mesurer offset depuis from.
- Un seul étage par projet pour l'instant, aucun meuble généré par ce format de construction.
 
## Validation
 
Les mesures manquantes, identifiants en double, dimensions hors limites, ouvertures débordant d'un segment ou se chevauchant sont refusés. Les murs obliques sont acceptés comme segments explicites ; les sols sont toujours des rectangles. Le format ne déduit pas lui-même les cotes d'une image : c'est l'IA extérieure qui prépare le JSON à partir des informations fournies. Vérifiez visuellement les dimensions et les ouvertures avant d'utiliser votre plan.
 
Après import, enregistrer normalement en .raptorhome : la carte Home Assistant lit ce fichier exporté.

## Épaisseur et fenêtres (alpha 0.7)

- `wallThickness: {"exterior": 40, "interior": 12}` dans un plan en centimètres fixe les épaisseurs des murs automatiques. Les murs explicites conservent leur propre `thickness`. Dans le studio, sélectionner un mur permet de régler son épaisseur individuellement.
- Pour chaque fenêtre, `sillHeight` (hauteur de l'appui), `windowHeight` (hauteur de l'ouverture), `sillOverhang` (débord de chaque côté), `sillThickness` (épaisseur de la tablette) et `sillColor` (#RRGGBB) sont facultatifs. Les mesures suivent les unités du plan.
- En mode coupe, les murs avant peuvent être abaissés ou coupés en biais ; les murs arrière restent entiers. Une mansarde permanente reste inclinée même avec les murs entiers.
- Dans les propriétés d'un meuble, choisir une fenêtre dans « Poser sur un rebord de fenêtre » règle sa position et son élévation. Ajuster ensuite ses dimensions/position si nécessaire ; pas de détection automatique de collision ou de suivi si la fenêtre est déplacée.
