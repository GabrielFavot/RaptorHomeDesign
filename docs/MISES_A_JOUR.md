# Mises à jour et notifications

## Suivre le développement dès maintenant

Sur le dépôt GitHub : **Watch → Custom → Releases → Apply**. Vous recevrez les annonces de releases via les paramètres de notifications de votre compte GitHub. Les issues et discussions ne seront pas ajoutées à cette sélection par défaut.

- [Versions et notes de publication](https://github.com/Inter-Raptor/RaptorHomeDesign/releases)
- [Changelog](../CHANGELOG.md)
- [Documentation GitHub sur les notifications](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications)

## Éditeur autonome (prévu)

Un bouton de vérification des mises à jour consultera les versions publiées. Il affichera la version installée, la version proposée et les notes de changement. Installation manuelle ou confirmée, jamais de mise à jour silencieuse. Les projets pourront rester entièrement hors ligne ; la vérification sera facultative.

## Module Home Assistant (prévu)

Une fois l'intégration publiée et installée via HACS, ses versions compatibles seront distribuées en releases du dépôt de l'intégration. HACS fournira une entité de mise à jour et les notifications correspondantes. Une sauvegarde de la maison et des associations sera recommandée avant mise à niveau.

[Documentation HACS sur les entités de mise à jour](https://www.hacs.dev/docs/use/entities/update/).

## Publication par les mainteneurs

Les futures versions logicielles suivront une numérotation sémantique. Avant publication : tests, vérification des migrations, changelog, artefacts et compatibilité. Puis créer un tag Git et publier une release GitHub avec les changements et les instructions de mise à jour.

Ne pas publier un numéro de version installable pour une simple documentation. À ce stade, le dépôt est en conception et ne fournit aucun paquet logiciel.
