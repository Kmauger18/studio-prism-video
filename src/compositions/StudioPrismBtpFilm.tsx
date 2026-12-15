import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { BimCallout } from "../components/BimCallout";
import { FloorPlanTrace } from "../components/FloorPlanTrace";
import { IsoBuilding, isoAnchor } from "../components/IsoBuilding";
import { MethodTimeline } from "../components/MethodTimeline";
import { PrismLogoReveal } from "../components/PrismLogoReveal";
import {
  BlueprintGrid,
  FitImage,
  PlanMedia,
  PlanTitle,
  PrismWatermark,
  ScreenCard,
  enterStyle,
  useEnter,
} from "../components/primitives";
import { captures, clipFor, logos } from "../theme/assets";
import { colors, fonts, layout, sceneById, sceneSpec, scenes, type SceneId } from "../theme/prismTheme";

/* ------------------------------------------------------------------ */
/* Gabarit commun d'un plan                                            */
/* ------------------------------------------------------------------ */

type PlanLayoutProps = {
  id: SceneId;
  index: number;
  kicker: string;
  title: string;
  subtitle?: string;
  /** Maquette provisoire affichée tant que le rush n'est pas dans public/clips/. */
  fallback?: React.ReactNode;
  /** Thème du fallback (le rush vidéo force le texte clair). */
  fallbackDark?: boolean;
  /** Incrustations toujours visibles (callouts) ; reçoivent `hasClip` pour s'adapter. */
  overlay?: (hasClip: boolean) => React.ReactNode;
};

const PlanLayout: React.FC<PlanLayoutProps> = ({ id, index, kicker, title, subtitle, fallback, fallbackDark = false, overlay }) => {
  const sc = sceneById(id);
  const spec = sceneSpec.find((x) => x.id === id)!;
  const clip = clipFor(id);
  const dark = clip ? true : fallback ? fallbackDark : true;
  return (
    <AbsoluteFill>
      <PlanMedia clip={clip} fallback={fallback} brief={sc.brief} clipName={spec.clip} />
      <AbsoluteFill style={{ padding: layout.safe, justifyContent: "center" }}>
        <PlanTitle kicker={`Plan ${index} · ${kicker}`} title={title} subtitle={subtitle} dark={dark} delay={8} maxWidth={760} />
      </AbsoluteFill>
      {overlay ? overlay(Boolean(clip)) : null}
      <PrismWatermark dark={dark} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Plans                                                               */
/* ------------------------------------------------------------------ */

const Plan1Terrain: React.FC = () => (
  <PlanLayout
    id="plan1"
    index={1}
    kicker="Le défi du terrain"
    title="Sur le chantier, le plan doit suivre le réel."
    subtitle="Révisions, versions, échanges : chaque écart entre le bureau et le terrain coûte du temps."
  />
);

const Plan2Archiplan: React.FC = () => (
  <PlanLayout
    id="plan2"
    index={2}
    kicker="ARCHIPLAN · Tracé 2D"
    title="Des plans structurés, cotés en direct."
    subtitle="Conception de plans et modélisation 3D, sur téléphone, tablette et ordinateur."
    fallback={
      <>
        <BlueprintGrid />
        <FloorPlanTrace delay={12} />
      </>
    }
    overlay={(hasClip) => (
      <>
        <ArchiplanBadge dark={hasClip} />
        {!hasClip ? (
          <BimCallout anchor={{ x: 1302, y: 524 }} label={{ x: 1830, y: 780 }} title="Cotes dynamiques" detail="Recalculées à chaque modification" delay={150} />
        ) : null}
      </>
    )}
  />
);

const ArchiplanBadge: React.FC<{ dark: boolean }> = ({ dark }) => {
  const p = useEnter(20);
  return (
    <div style={{ position: "absolute", left: layout.safe, top: layout.safe * 0.8, display: "flex", alignItems: "center", gap: 16, ...enterStyle(p, 12) }}>
      <FitImage asset={logos.archiplanIconRounded} maxWidth={72} maxHeight={72} />
      <div style={{ fontFamily: fonts.family }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: dark ? colors.white : colors.nuit, letterSpacing: "0.03em" }}>ARCHIPLAN</div>
        <div style={{ fontSize: 18, color: dark ? "rgba(255,255,255,0.7)" : colors.muted }}>archiplan.studio-prism.com</div>
      </div>
    </div>
  );
};

const Plan3Bim: React.FC = () => {
  const roof = isoAnchor(9.5, 1.5, 11);
  const facade = isoAnchor(5, 7, 3.3);
  const ground = isoAnchor(11, 3, 0);
  return (
    <PlanLayout
      id="plan3"
      index={3}
      kicker="Modélisation BIM"
      title="La maquette numérique IFC4, en volumes."
      subtitle="Du plan 2D au modèle 3D : export IFC4 et GLB depuis ARCHIPLAN, pour toute la chaîne du projet."
      fallback={
        <>
          <BlueprintGrid />
          <IsoBuilding delay={10} />
        </>
      }
      overlay={(hasClip) =>
        hasClip ? (
          <BimCallout anchor={{ x: 1300, y: 540 }} label={{ x: 1600, y: 300 }} tag="IFC4" title="Maquette numérique" detail="Format ouvert, interopérable" delay={60} tone="dark" />
        ) : (
          <>
            <BimCallout anchor={roof} label={{ x: 1830, y: 180 }} tag="IfcBuildingStorey" title="Niveaux" detail="Structurés étage par étage" delay={100} />
            <BimCallout anchor={facade} label={{ x: facade.x - 120, y: facade.y + 170 }} tag="IfcWindow · IfcWall" title="Éléments typés" detail="Données attachées à chaque objet" delay={130} />
            <BimCallout anchor={ground} label={{ x: 1830, y: 840 }} tag="FILE_SCHEMA('IFC4')" title="Export IFC4" detail="Depuis ARCHIPLAN" delay={160} accent={colors.turq} />
          </>
        )
      }
    />
  );
};

const Plan4Archivision: React.FC = () => {
  const sc = sceneById("plan4");
  return (
    <PlanLayout
      id="plan4"
      index={4}
      kicker="ArchiVision · Exploration"
      title="Comprendre le bâtiment sans logiciel de conception."
      subtitle="Navigation, coupes, isolation par catégories, données des éléments et mesures."
      fallback={
        <>
          <BlueprintGrid />
          <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "center", paddingRight: 70 }}>
            <ScreenCard asset={captures.archivisionProduit} width={980} zoomTo={1.18} focus="35% 80%" durationInFrames={sc.durationInFrames} delay={6} chrome={false} />
          </AbsoluteFill>
        </>
      }
      overlay={(hasClip) => {
        const tone = hasClip ? "dark" : "light";
        const items = [
          { t: "Explorer", d: "Naviguer dans la maquette" },
          { t: "Isoler", d: "Masquer des catégories" },
          { t: "Analyser", d: "Données de chaque élément" },
          { t: "Mesurer", d: "Distances et dimensions" },
        ];
        return (
          <>
            {items.map((it, i) => (
              <BimCallout
                key={it.t}
                anchor={{ x: 960 + i * 90, y: 690 + (i % 2) * 40 }}
                label={{ x: 840 + i * 240, y: 870 }}
                minWidth={220}
                maxWidth={220}
                side="right"
                title={it.t}
                detail={it.d}
                delay={70 + i * 22}
                tone={tone}
              />
            ))}
          </>
        );
      }}
    />
  );
};

const Plan5Xr: React.FC = () => (
  <PlanLayout
    id="plan5"
    index={5}
    kicker="Réalité augmentée XR"
    title="Confronter le projet au site."
    subtitle="Réalité augmentée, puis virtuelle : le bâtiment futur projeté in situ, selon la feuille de route ArchiVision."
    overlay={() => <LockupCard delay={40} />}
  />
);

const LockupCard: React.FC<{ delay: number }> = ({ delay }) => {
  const p = useEnter(delay);
  return (
    <div style={{ position: "absolute", right: layout.safe, top: layout.safe, borderRadius: 16, overflow: "hidden", boxShadow: layout.cardShadow, ...enterStyle(p, 14) }}>
      {/* bloc-marque officiel, ratio 1408:768 conservé */}
      <FitImage asset={logos.archivisionLockup} maxWidth={440} maxHeight={240} />
    </div>
  );
};

const Plan6Impression: React.FC = () => (
  <PlanLayout
    id="plan6"
    index={6}
    kicker="Impression 3D"
    title="De la maquette numérique à l'objet."
    subtitle="Modélisation, prototypage et impression 3D de maquettes physiques en volume."
    fallback={
      <>
        <BlueprintGrid />
        <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "center", paddingRight: 110 }}>
          <ScreenCard asset={captures.prism3d} width={900} zoomTo={1.04} durationInFrames={sceneById("plan6").durationInFrames} delay={6} chrome={false} />
        </AbsoluteFill>
      </>
    }
    overlay={(hasClip) => (
      <>
        <BimCallout anchor={{ x: 1400, y: 560 }} label={{ x: 1830, y: 830 }} tag="PLA · PETG" title="Prototypage" detail="Premières pièces à tester et ajuster" delay={90} tone={hasClip ? "dark" : "light"} accent={colors.turq} />
      </>
    )}
  />
);

const Plan7Maquette: React.FC = () => (
  <PlanLayout
    id="plan7"
    index={7}
    kicker="Maquette en main"
    title="Valider le projet, concrètement."
    subtitle="Une maquette tangible pour décider ensemble : maître d'ouvrage, architecte, entreprises."
  />
);

const MethodeScene: React.FC = () => (
  <AbsoluteFill>
    <BlueprintGrid />
    <AbsoluteFill style={{ padding: layout.safe, alignItems: "center" }}>
      <div style={{ marginTop: 40 }}>
        <PlanTitle kicker="La méthode Studio Prism" title="Un projet qui prend forme, étape par étape." align="center" maxWidth={1400} />
      </div>
      <div style={{ marginTop: 90 }}>
        <MethodTimeline delay={24} stepEvery={26} width={1440} />
      </div>
    </AbsoluteFill>
    <PrismWatermark />
  </AbsoluteFill>
);

const Plan8Conclusion: React.FC = () => <PrismLogoReveal delay={6} showProducts />;

/* ------------------------------------------------------------------ */
/* Assemblage                                                          */
/* ------------------------------------------------------------------ */

const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  plan1: Plan1Terrain,
  plan2: Plan2Archiplan,
  plan3: Plan3Bim,
  plan4: Plan4Archivision,
  plan5: Plan5Xr,
  plan6: Plan6Impression,
  plan7: Plan7Maquette,
  methode: MethodeScene,
  plan8: Plan8Conclusion,
};

/** Fondu enchaîné : chaque scène apparaît/disparaît sur `crossfade` frames (chevauchement géré dans le thème). */
const Crossfade: React.FC<{ children: React.ReactNode; duration: number; first: boolean; last: boolean }> = ({ children, duration, first, last }) => {
  const frame = useCurrentFrame();
  const cf = 18;
  const fadeIn = first ? interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }) : interpolate(frame, [0, cf], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = last ? interpolate(frame, [duration - 20, duration], [1, 0], { extrapolateLeft: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut), fontFamily: fonts.family }}>{children}</AbsoluteFill>;
};

export const StudioPrismBtpFilm: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: colors.nuit, fontFamily: fonts.family }}>
    {scenes.map((sc, i) => {
      const Comp = SCENE_COMPONENTS[sc.id];
      return (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.durationInFrames} name={`${sc.id} — ${sc.title}`}>
          <Crossfade duration={sc.durationInFrames} first={i === 0} last={i === scenes.length - 1}>
            <Comp />
          </Crossfade>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
