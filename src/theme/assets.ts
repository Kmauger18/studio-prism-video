import { getStaticFiles, staticFile } from "remotion";
import { sceneSpec, type SceneId } from "./prismTheme";

/**
 * Manifeste des actifs officiels (récupérés le 2026-12-15 depuis studio-prism.com
 * et archiplan.studio-prism.com). Les dimensions intrinsèques servent à
 * conserver le ratio d'origine : aucun logo ni capture n'est jamais étiré.
 */
export type Asset = { src: string; width: number; height: number; alt: string };

const a = (path: string, width: number, height: number, alt: string): Asset => ({
  src: staticFile(path),
  width,
  height,
  alt,
});

export const logos = {
  /** Emblème prisme Studio Prism (PNG transparent, 128×144 : basse définition → voir ASSETS.md). */
  studioPrism: a("logos/studio-prism.png", 128, 144, "Logo Studio Prism"),
  /** Icône ARCHIPLAN 512×512, fond blanc. */
  archiplanIcon: a("logos/archiplan-512.png", 512, 512, "Icône ARCHIPLAN"),
  /** Icône ARCHIPLAN au format app (coins arrondis, fond transparent). */
  archiplanIconRounded: a("logos/archiplan-icon-rounded.svg", 256, 256, "Icône ARCHIPLAN"),
  /** Bloc-marque ArchiVision « Architecture en réalité augmentée » (fond clair dégradé). */
  archivisionLockup: a("logos/archivision-lockup.webp", 1408, 768, "ArchiVision — Architecture en réalité augmentée"),
} as const;

export const captures = {
  /** Visuel produit officiel : bloc-marque ARCHIPLAN + interface plan / 3D. */
  archiplanProduit: a("captures/archiplan-produit.webp", 1774, 887, "ARCHIPLAN — conception de plans et modélisation 3D"),
  /** Visuel produit officiel : bloc-marque ArchiVision + visionneuse 3D. */
  archivisionProduit: a("captures/archivision-produit.webp", 1774, 887, "ArchiVision — visionneuse de maquette"),
  /** Bannière Prism 3D (modélisation & impression 3D). */
  prism3d: a("captures/prism-3d.webp", 1376, 768, "Prism 3D — 3D modeling & visualization"),
  prismApp: a("captures/prism-app.webp", 1406, 768, "Prism App"),
  /** Captures d'écran 1920×1080 des pages du site. */
  siteAccueil: a("captures/site-accueil.png", 1920, 1080, "Accueil studio-prism.com"),
  siteArchivision: a("captures/site-archivision.png", 1920, 1080, "Page ArchiVision"),
  siteBimXr: a("captures/site-bim-xr.png", 1920, 1080, "Page Solutions BIM / XR"),
  siteFabrication: a("captures/site-fabrication.png", 1920, 1080, "Page Prototypage & impression 3D"),
  archiplanIntro: a("captures/archiplan-intro.png", 1920, 1080, "Écran d'ouverture ARCHIPLAN"),
} as const;

/**
 * Plans vidéo (public/clips/) attendus par le storyboard — noms fixés dans `sceneSpec[].clip`.
 * Détection automatique : si le fichier est présent, la scène l'utilise ; sinon elle affiche
 * sa maquette provisoire (captures officielles + graphismes), ou un carton « plan à tourner ».
 */
export const clipFor = (id: SceneId): string | null => {
  const spec = sceneSpec.find((x) => x.id === id);
  if (!spec?.clip) return null;
  const path = `clips/${spec.clip}`;
  return getStaticFiles().some((f) => f.name === path) ? staticFile(path) : null;
};
