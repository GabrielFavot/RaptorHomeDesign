# Getting started · Raptor Home Design

[English](#english) · [Français](#français) · [Deutsch](#deutsch) · [Español](#español) · [Italiano](#italiano)

**Public alpha 0.15.** This guide uses real screenshots of the public, fictional demo. The screenshots and original editor are in French. You can also try the experimental [multilingual studio](https://inter-raptor.github.io/RaptorHomeDesign/editor/multilingual.html), which translates the main controls and common catalogue labels. Advanced labels and the Home Assistant card still need translation. No ChatGPT account, subscription, API key or AI service is needed. HACS installation is experimental, not yet certified. Keep your existing dashboards.

## English

### 1. Open the studio

[**Launch the web editor**](https://inter-raptor.github.io/RaptorHomeDesign/editor/index.html) — nothing to install. Alternatively, download the raw `editor/index.html` file from GitHub and open it locally in a modern browser.

![Real 2D studio with the fictional sample home](raptor-guide-editor.jpg)

- Left: construction tools and furniture catalogue.
- Centre: your floor plan. Use **Plan 2D** or **Maquette 3D** (3D model).
- Right: properties and list of objects.
- If WebGL is unavailable, the studio remains usable in 2D. Use a WebGL-enabled browser for 3D and fixed-image export.

### 2. Make your own home

1. Click **Exemples** to learn on a sample, or **Nouveau** to start a new home.
2. Select **Pièce** (Room) and draw a room on the grid. Add **Mur** (Wall), **Porte** (Door) and **Fenêtre** (Window).
3. Select a furniture item in the catalogue and place it in the plan. Drag to move it. Use the handles or the right-hand properties to set its width, depth, height, rotation, colour and elevation (in metres).
4. Turn **Aimant actif** off if you need precise, free placement. Use **Tester les appareils** for local simulation.

![Real properties of a selected sofa; adjust its dimensions and individual colours](raptor-guide-properties.jpg)

### 3. Save your project

Click **Exporter** and keep the downloaded `.raptorhome` file on your computer. Reopen it later with **Ouvrir**. This file is your editable home, not a Home Assistant backup.

### 4. Install the Home Assistant card (experimental)

Prerequisites: a working Home Assistant installation, permission to edit dashboards, and HACS already installed for the easiest route.

1. Back up your HA configuration. Create a separate test dashboard in **Settings → Dashboards**.
2. Use [**Open Raptor Home Design in HACS**](https://my.home-assistant.io/redirect/hacs_repository/?owner=Inter-Raptor&repository=RaptorHomeDesign&category=plugin) to open the custom repository directly on your own Home Assistant instance (requires HACS). If the link cannot open it, use the manual alternative: in HACS, open the menu for custom repositories. Add `https://github.com/Inter-Raptor/RaptorHomeDesign` and select **Dashboard** (called Plugin in some versions).
3. Find **Raptor Home Design**, download it if offered, then reload the browser. The distribution is `dist/RaptorHomeDesign.js`. If HACS refuses the repository or cannot find the module, stop and use the [manual alternative](../card/README.md#méthode-manuelle-alternative); do not remove an existing resource.
4. Edit your test dashboard, choose **Add card** and look for **Raptor Home Design**. Import your `.raptorhome` project in the card editor.

### 5. Connect your home

In the card configuration, select an object and choose its real HA entity from the search list. For example, select a lamp and search for the appropriate light. Leave decorative furniture unbound. Never guess which physical sensor corresponds to an object. Save; check that readings match HA. Enable controls only after checking the associations, and test with a harmless lamp.

### 6. Choose the render mode

- **3D interactive:** rotation and zoom, needs WebGL.
- **Fixed images:** best for a wall tablet with limited graphics power. In the studio, use **Exporter HA fixe**, then select one or four angles. Prefer embedded/self-contained export for a small project if offered; import the exported project into your card. For larger projects the ZIP method requires copying its folder into HA's `www` directory; see the [detailed card guide](../card/README.md).
- **Automatic:** uses the available render/fallback.

Changes to furniture in fixed mode need a fresh image export. Keep the editable original before generating the fixed version. Do not put private photos or secrets in HA's `www` directory; its files may be accessible without authentication.

**No SSH is necessary for the normal HACS + 3D workflow if HACS installs successfully.** If the visual editor is missing or the card shows an error, keep your original dashboard untouched and report the HA version, browser, card version and error in [Issues](https://github.com/Inter-Raptor/RaptorHomeDesign/issues). Never post tokens or private configuration.

## Français

1. [**Ouvrir le studio en ligne**](https://inter-raptor.github.io/RaptorHomeDesign/editor/index.html). Aucun compte ni installation. Si WebGL est indisponible, le plan 2D fonctionne encore.
2. Cliquer sur **Exemples** pour apprendre ou **Nouveau** pour partir de zéro. Dessiner une pièce, un mur, une porte et une fenêtre avec les outils de gauche. Choisir les meubles dans le catalogue et les placer dans le plan.
3. Sélectionner un meuble pour modifier ses dimensions, couleur, rotation et élévation dans les propriétés à droite. Désactiver l'aimant si besoin. **Tester les appareils** simule les états, sans agir chez vous.
4. Cliquer sur **Exporter** et conserver le fichier `.raptorhome`. **Ouvrir** permet de le modifier plus tard.
5. Dans Home Assistant, sauvegarder sa configuration et créer un tableau de bord de test. Dans HACS (déjà installé), ajouter le dépôt personnalisé `https://github.com/Inter-Raptor/RaptorHomeDesign`, catégorie Dashboard/Plugin. Télécharger Raptor Home Design si proposé et actualiser la page. HACS reste expérimental ; si cela échoue, suivre le [guide manuel](../card/README.md).
6. Modifier le tableau de test → Ajouter une carte → Raptor Home Design. Importer le fichier `.raptorhome`. Associer chaque objet à sa véritable entité HA avec la recherche visuelle. Enregistrer et vérifier les valeurs avant d'autoriser les commandes. Ne pas deviner les associations.
7. Choisir 3D interactive (WebGL), images fixes pour tablette (export **Exporter HA fixe**, puis import), ou automatique. Le ZIP fixe nécessite une copie dans `www` ; préférer l'export autonome pour un petit plan. Réexporter après tout changement de géométrie.
8. En cas d'erreur, conserver son dashboard actuel et décrire le problème dans les Issues sans données privées.

Les deux captures réelles de l'éditeur se trouvent dans la section anglaise. Aucun abonnement ChatGPT, ni SSH pour le parcours HACS + 3D lorsque l'installation HACS fonctionne.

## Deutsch

1. [**Web-Editor öffnen**](https://inter-raptor.github.io/RaptorHomeDesign/editor/index.html). Kein Konto und keine Installation erforderlich. Ohne WebGL ist der 2D-Plan weiterhin nutzbar.
2. Wählen Sie **Exemples** (Beispiele) oder **Nouveau** (Neu). Zeichnen Sie Räume, Wände, Türen und Fenster. Wählen und platzieren Sie Möbel aus dem Katalog. Rechts lassen sich Maße, Farbe, Drehung und Höhe einstellen; bei Bedarf das Raster deaktivieren.
3. **Tester les appareils** simuliert Geräte ohne echte Befehle. Mit **Exporter** eine `.raptorhome`-Datei speichern; mit **Ouvrir** erneut öffnen.
4. In Home Assistant eine Sicherung und ein Test-Dashboard erstellen. In einer vorhandenen HACS-Installation das benutzerdefinierte Repository `https://github.com/Inter-Raptor/RaptorHomeDesign` als Dashboard/Plugin hinzufügen. Karte herunterladen, wenn angeboten, und Browser neu laden. HACS ist experimentell; bei Fehlern siehe [manuelle Anleitung](../card/README.md).
5. Im Test-Dashboard eine Raptor Home Design-Karte hinzufügen, die Projektdatei importieren und den Objekten die richtigen HA-Entitäten zuweisen. Werte prüfen, erst danach Steuerung aktivieren.
6. 3D benötigt WebGL. Für ein Wandtablet **Exporter HA fixe** wählen und die erzeugte Projektdatei importieren. Beim ZIP-Export müssen Dateien in `www` kopiert werden; nach Änderungen neu exportieren.
7. Bestehende Dashboards nicht ersetzen, solange der Test fehlschlägt. Keine Zugangsdaten veröffentlichen. Keine ChatGPT-Nutzung erforderlich.

Die echten Screenshots stehen im englischen Abschnitt.

## Español

1. [**Abrir el editor web**](https://inter-raptor.github.io/RaptorHomeDesign/editor/index.html). Sin cuenta ni instalación. Si WebGL no está disponible, utiliza el plano 2D.
2. Selecciona **Exemples** (Ejemplos) o **Nouveau** (Nuevo). Dibuja habitaciones, paredes, puertas y ventanas. Coloca muebles desde el catálogo y ajusta dimensiones, color, rotación y altura en el panel derecho. Desactiva el imán si necesitas precisión.
3. **Tester les appareils** simula dispositivos sin enviar órdenes reales. Pulsa **Exporter** para guardar el archivo `.raptorhome`; **Ouvrir** permite volver a abrirlo.
4. Haz una copia de seguridad de Home Assistant y crea un panel de prueba. En HACS, ya instalado, añade el repositorio personalizado `https://github.com/Inter-Raptor/RaptorHomeDesign` con categoría Dashboard/Plugin. Descarga la tarjeta si aparece y recarga el navegador. HACS es experimental; si falla, consulta [la instalación manual](../card/README.md).
5. Añade la tarjeta Raptor Home Design al panel de prueba, importa el proyecto y vincula cada objeto a la entidad HA correcta mediante la búsqueda. Comprueba los estados antes de activar controles.
6. La vista 3D requiere WebGL. En una tableta, usa **Exporter HA fixe** para imágenes fijas e importa el proyecto generado. La opción ZIP requiere copiar los archivos en `www`. Vuelve a exportar después de modificar el plano.
7. Conserva el panel anterior hasta completar las pruebas. No publiques credenciales ni datos privados. No necesitas ChatGPT.

Las capturas reales están en la sección en inglés.

## Italiano

1. [**Apri l'editor web**](https://inter-raptor.github.io/RaptorHomeDesign/editor/index.html). Non servono account o installazioni. Se WebGL non è disponibile, usa la pianta 2D.
2. Scegli **Exemples** (Esempi) o **Nouveau** (Nuovo). Disegna stanze, muri, porte e finestre. Posiziona i mobili dal catalogo e modifica dimensioni, colore, rotazione e altezza nelle proprietà a destra. Disattiva la griglia magnetica se necessario.
3. **Tester les appareils** simula i dispositivi senza inviare comandi reali. Con **Exporter** salva il file `.raptorhome`; usa **Ouvrir** per riaprirlo.
4. Esegui un backup di Home Assistant e crea una dashboard di prova. In HACS, già installato, aggiungi il repository personalizzato `https://github.com/Inter-Raptor/RaptorHomeDesign` nella categoria Dashboard/Plugin. Scarica la scheda se disponibile e ricarica il browser. HACS è sperimentale; in caso di errore consulta [l'installazione manuale](../card/README.md).
5. Aggiungi la scheda Raptor Home Design alla dashboard di prova, importa il progetto e associa ciascun oggetto alla corretta entità HA tramite la ricerca. Controlla gli stati prima di abilitare i comandi.
6. La visualizzazione 3D richiede WebGL. Per un tablet a parete usa **Exporter HA fixe** e importa il progetto generato. L'esportazione ZIP richiede la copia dei file in `www`; riesporta dopo le modifiche.
7. Conserva la dashboard precedente fino al termine dei test. Non pubblicare credenziali o dati privati. ChatGPT non è necessario.

Le schermate reali sono nella sezione inglese.
