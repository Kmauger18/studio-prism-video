/**
 * Charte visuelle Studio Prism — film BTP / architecture
 * (« Solutions numériques & 3D pour l'architecture et le BTP »).
 *
 * Palette relevée dans la feuille de style officielle (studio-prism.com/css/style.css) :
 *   --nuit #071B55 · --prism #0877B9 · --cyan #1F89C5 · --turq #169999
 *   --bg-secondary #F2F7FA · --border #DCE7EF · --text-main #111827 · --text-secondary #4B5563
 * Typographie : Inter (auto-hébergée par le site, licence SIL OFL) → public/fonts/.
 */

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Secondes → frames (arrondi à l'image près). */
export const s = (seconds: number) => Math.round(seconds * FPS);

export const colors = {
  nuit: "#071B55", // bleu nuit : fonds sombres, titres
  prism: "#0877B9", // bleu Prism : accent principal, CTA
  cyan: "#1F89C5", // lignes de plan, callouts BIM
  turq: "#169999", // accent secondaire (XR, fabrication)
  turqText: "#0E7C7C", // turquoise lisible sur fond clair
  white: "#FFFFFF",
  paper: "#F2F7FA", // fond « calque » clair
  paperAlt: "#F9FAFA", // fond de l'app ARCHIPLAN
  line: "#DCE7EF", // trames, bordures
  ink: "#111827",
  muted: "#4B5563",
} as const;

/** Dégradé signature (logo prisme : nuit → bleu → turquoise). */
export const gradients = {
  prism: `linear-gradient(135deg, ${colors.nuit} 0%, ${colors.prism} 55%, ${colors.turq} 100%)`,
  night: `radial-gradient(ellipse at 30% 20%, #0B2A78 0%, ${colors.nuit} 60%, #040F33 100%)`,
  paper: `linear-gradient(180deg, ${colors.white} 0%, ${colors.paper} 100%)`,
} as const;

export const fonts = {
  family: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
} as const;

export const type = {
  kicker: { fontSize: 26, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" as const },
  h1: { fontSize: 96, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.04 },
  h2: { fontSize: 68, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.08 },
  body: { fontSize: 34, fontWeight: 400, lineHeight: 1.4 },
  label: { fontSize: 24, fontWeight: 600, letterSpacing: "0.02em" },
  caption: { fontSize: 20, fontWeight: 500, letterSpacing: "0.04em" },
} as const;

export const layout = {
  safe: 96, // marge « title safe » (5 % de 1920)
  radius: 18,
  cardShadow: "0 30px 80px rgba(7, 27, 85, 0.22), 0 6px 18px rgba(7, 27, 85, 0.12)",
} as const;

/** Courbes et durées d'animation sobres (aucun rebond « gadget »). */
export const motion = {
  fade: s(0.5),
  crossfade: s(0.6), // chevauchement entre deux scènes
  enter: s(0.8),
  stagger: s(0.25),
  spring: { damping: 200, stiffness: 120, mass: 1 }, // spring Remotion « critique », sans dépassement
} as const;

/**
 * Découpage du film calé sur le storyboard de référence (docs/storyboard-reference.jpg) :
 * 8 plans + séquence « Méthode » insérée avant la conclusion.
 * ~76 s @30 fps une fois les fondus enchaînés déduits. Ajuster `seconds` ici suffit :
 * toutes les scènes et la durée totale en découlent.
 *
 * `clip` = nom du plan vidéo attendu dans public/clips/ (tournage ou génération externe).
 */
export const sceneSpec = [
  { id: "plan1", seconds: 9, title: "Le défi du terrain", brief: "Chantier réel, révision de plans sur tablette.", clip: "plan1-chantier-tablette.mp4" },
  { id: "plan2", seconds: 11, title: "ARCHIPLAN — Tracé 2D", brief: "Plans structurés et cotes dynamiques vertes.", clip: "plan2-archiplan-trace-2d.mp4" },
  { id: "plan3", seconds: 10, title: "Modélisation BIM", brief: "Maquette numérique IFC4 en volumes 3D.", clip: "plan3-bim-ifc4-volumes.mp4" },
  { id: "plan4", seconds: 10, title: "ArchiVision — Exploration", brief: "Navigation tactile, mesures et coupes BIM.", clip: "plan4-archivision-tablette.mp4" },
  { id: "plan5", seconds: 9, title: "Réalité augmentée XR", brief: "Projection du bâtiment futur in situ.", clip: "plan5-xr-in-situ.mp4" },
  { id: "plan6", seconds: 9, title: "Impression 3D", brief: "Fabrication de la maquette physique en volume.", clip: "plan6-impression-3d.mp4" },
  { id: "plan7", seconds: 8, title: "Maquette en main", brief: "Validation physique et tangible du projet.", clip: "plan7-maquette-en-main.mp4" },
  { id: "methode", seconds: 7, title: "Méthode Studio Prism", brief: "Comprendre → Concevoir → Prototyper → Développer → Évoluer.", clip: null },
  { id: "plan8", seconds: 8, title: "Conclusion", brief: "Identité Studio Prism, appel à l'action et contact.", clip: null },
] as const;

export type SceneId = (typeof sceneSpec)[number]["id"];

export type SceneTiming = { id: SceneId; title: string; brief: string; from: number; durationInFrames: number };

/** Chaque scène démarre `crossfade` frames avant la fin de la précédente (fondu enchaîné). */
export const scenes: SceneTiming[] = (() => {
  let cursor = 0;
  return sceneSpec.map((sc, i) => {
    const durationInFrames = s(sc.seconds);
    const from = i === 0 ? 0 : cursor - motion.crossfade;
    cursor = from + durationInFrames;
    return { id: sc.id, title: sc.title, brief: sc.brief, from, durationInFrames };
  });
})();

export const TOTAL_FRAMES = scenes[scenes.length - 1].from + scenes[scenes.length - 1].durationInFrames;

export const sceneById = (id: SceneId) => {
  const sc = scenes.find((x) => x.id === id);
  if (!sc) throw new Error(`Scène inconnue : ${id}`);
  return sc;
};

export const SITE_URL = "https://studio-prism.com/";
export const SITE_LABEL = "studio-prism.com";
export const ARCHIPLAN_URL = "archiplan.studio-prism.com";
