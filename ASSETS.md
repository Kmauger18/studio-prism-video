# Actifs — film BTP Studio Prism

Référence visuelle : `docs/storyboard-reference.jpg` (8 plans).
Actifs récupérés le 2026-12-15 depuis https://studio-prism.com/ et https://archiplan.studio-prism.com/.

## ✅ Récupérés (originaux, non retouchés)

### `public/logos/`
| Fichier | Source | Taille | Remarque |
|---|---|---|---|
| `studio-prism.png` | studio-prism.com/assets/img/studio-prism.png | 128×144, PNG transparent | **Basse définition** — voir « À fournir » |
| `archiplan-512.png` | archiplan…/assets/icon-512.png | 512×512, fond blanc | Icône d'app (manifest PWA) |
| `archiplan-icon.svg` | archiplan…/assets/favicon.svg | SVG contenant un PNG 256×256 | Pas un vrai vectoriel |
| `archiplan-icon-rounded.svg` | studio-prism.com/assets/img/apps/archiplan.svg | idem, coins arrondis | Utilisé dans le film |
| `archiphase.svg` | studio-prism.com/assets/img/apps/archiphase.svg | idem | Non utilisé (hors périmètre) |
| `archivision-lockup.webp` | studio-prism.com/assets/img/archivision.webp | 1408×768 | Bloc-marque « Architecture en réalité augmentée » sur fond dégradé clair |

### `public/captures/`
| Fichier | Contenu | Utilisé |
|---|---|---|
| `archiplan-produit.webp` (1774×887) | Logo ARCHIPLAN + interface plan/3D | réserve |
| `archivision-produit.webp` (1774×887) | Logo ArchiVision + visionneuse 3D | Plan 4 |
| `prism-3d.webp` (1376×768) | Bannière Prism 3D | Plan 6 |
| `prism-app.webp`, `prism-game.webp`, `archiphase.webp`, `archivision.webp` | Bannières univers / produits | réserve |
| `site-accueil.png`, `site-archivision.png`, `site-bim-xr.png`, `site-fabrication.png` | Captures 1920×1080 des pages du site | réserve |
| `archiplan-intro.png` | Écran d'ouverture animé d'ARCHIPLAN (logo en cours de tracé) | réserve |

### `public/fonts/`
`inter-latin-wght-normal.woff2` — Inter variable, auto-hébergée par le site (SIL OFL).

## ⚠️ À fournir / exporter manuellement

1. **Logo Studio Prism en haute définition** (SVG idéalement, sinon PNG ≥ 1024 px, fond transparent).
   Le PNG du site ne fait que 128×144 : le film l'agrandit au plus ×1,75 dans la conclusion pour rester net.
   Déposer en `public/logos/studio-prism.svg`, puis mettre à jour `logos.studioPrism` dans `src/theme/assets.ts` (chemin + dimensions).
2. **Logos ARCHIPLAN et ArchiVision « bloc-marque » détourés** (symbole + nom, fond transparent, SVG).
   Le site ne publie que l'icône ARCHIPLAN et un bloc-marque ArchiVision sur fond clair : aucun logo ArchiVision seul (`apps/archivision.svg` renvoie 404).
3. **Captures de l'éditeur ARCHIPLAN connecté** (plans 2 et 3). L'éditeur est derrière l'authentification
   et ses bibliothèques viennent de CDN externes : capture impossible ici. À faire dans ton navigateur, en 1920×1080 (ou 2×) :
   - `captures/archiplan-editeur-2d.png` : vue plan 2D avec cotes visibles
   - `captures/archiplan-vue-3d.png` : même projet en 3D
   - `captures/archiplan-export-ifc4.png` : dialogue d'export IFC4
   - en vidéo, idéalement : un enregistrement d'écran du tracé → `clips/plan2-archiplan-trace-2d.mp4`
4. **Visionneuse ArchiVision avec une maquette IFC4 réelle** (coupe, isolation, mesure) → plan 4.

## 🎬 Plans vidéo attendus dans `public/clips/` (storyboard)

Détection automatique : dès qu'un fichier est déposé sous ce nom exact, le plan l'utilise à la place de sa maquette provisoire. Format conseillé : MP4 H.264, 1920×1080, 30 fps, sans son, au moins aussi long que le plan.

| Fichier | Plan | Durée | Brief |
|---|---|---|---|
| `plan1-chantier-tablette.mp4` | 1 · Le défi du terrain | 9 s | Chantier réel, révision de plans sur tablette |
| `plan2-archiplan-trace-2d.mp4` | 2 · ARCHIPLAN tracé 2D | 11 s | Enregistrement d'écran : plans structurés, cotes dynamiques |
| `plan3-bim-ifc4-volumes.mp4` | 3 · Modélisation BIM | 10 s | Maquette IFC4 en volumes 3D à l'écran |
| `plan4-archivision-tablette.mp4` | 4 · ArchiVision | 10 s | Navigation tactile, mesures, coupes |
| `plan5-xr-in-situ.mp4` | 5 · Réalité augmentée | 9 s | Tablette sur site, bâtiment projeté in situ |
| `plan6-impression-3d.mp4` | 6 · Impression 3D | 9 s | Impression de la maquette en volume |
| `plan7-maquette-en-main.mp4` | 7 · Maquette en main | 8 s | Validation physique de la maquette |

Sans rush, les plans 2, 3, 4 et 6 affichent une maquette provisoire (graphismes + visuels officiels) ; les plans 1, 5 et 7 affichent un carton « PLAN À TOURNER / GÉNÉRER ».

> Note : la réalité augmentée est annoncée par le site comme une étape de la feuille de route d'ArchiVision. Le texte du plan 5 le précise, pour ne pas la présenter comme une fonction déjà livrée.
