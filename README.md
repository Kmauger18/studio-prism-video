# Studio Prism — film BTP / architecture (Remotion)

1920×1080 · 30 fps · ~76 s (2286 frames) · 8 plans + séquence Méthode, d'après `docs/storyboard-reference.jpg`.

```bash
npm install
npm run dev        # Remotion Studio
npm run render     # → out/studio-prism-btp.mp4
npm run typecheck
```

## Structure

```
public/
  logos/      logos officiels (Studio Prism, ARCHIPLAN, ArchiVision)
  captures/   visuels produits + captures du site
  clips/      rushes vidéo par plan (détection automatique, voir ASSETS.md)
  fonts/      Inter (auto-hébergée par studio-prism.com)
src/
  theme/prismTheme.ts     palette, typographie, motion, découpage et timings des plans
  theme/assets.ts         manifeste des actifs (dimensions natives → jamais déformés), clipFor()
  theme/fonts.ts          chargement d'Inter
  components/
    PrismLogoReveal.tsx   révélation de l'emblème + studio-prism.com (+ ARCHIPLAN / ArchiVision)
    BimCallout.tsx        annotations BIM à ligne de rappel + DimensionLine (cotes)
    MethodTimeline.tsx    Comprendre → Concevoir → Prototyper → Développer → Évoluer
    FloorPlanTrace.tsx    tracé de plan 2D animé (plan 2)
    IsoBuilding.tsx       maquette en volumes isométriques par niveau (plan 3)
    primitives.tsx        FitImage, BlueprintGrid, ScreenCard, PlanMedia, PlanTitle, PrismWatermark
  compositions/StudioPrismBtpFilm.tsx   assemblage des plans avec fondus enchaînés
```

## Règles

- **Logos** : toujours via `FitImage` (calcul « contain » à partir des dimensions natives). Pas de `width` et `height` fixés en même temps sur un logo.
- **Timings** : modifier `sceneSpec[].seconds` dans `prismTheme.ts`. Les départs, chevauchements et la durée totale suivent automatiquement.
- **Palette** : celle de `studio-prism.com/css/style.css` (Nuit #071B55, Prism #0877B9, Cyan #1F89C5, Turquoise #169999).
- **Rendu en environnement sans Chrome Remotion** : ajouter `--browser-executable=<chemin chrome-headless-shell>`.

Inventaire des actifs et liste de ce qui reste à fournir : voir [`ASSETS.md`](./ASSETS.md).
