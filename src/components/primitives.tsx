import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import type { Asset } from "../theme/assets";
import { logos } from "../theme/assets";
import { colors, fonts, layout, motion, type } from "../theme/prismTheme";

/* ------------------------------------------------------------------ */
/* Animations utilitaires                                              */
/* ------------------------------------------------------------------ */

/** Progression 0→1 en spring « critique » (aucun dépassement), décalée de `delay` frames. */
export const useEnter = (delay = 0, durationInFrames = motion.enter) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: motion.spring, durationInFrames });
};

/** Glissement + fondu d'entrée, sobre. */
export const enterStyle = (p: number, distance = 28): React.CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * distance}px)`,
});

/* ------------------------------------------------------------------ */
/* Image à ratio garanti                                               */
/* ------------------------------------------------------------------ */

type FitImageProps = {
  asset: Asset;
  /** Boîte maximale disponible ; l'image s'y inscrit sans jamais être étirée. */
  maxWidth: number;
  maxHeight: number;
  /** Interdit l'agrandissement au-delà de `maxUpscale` × la taille native (logos basse déf.). */
  maxUpscale?: number;
  style?: React.CSSProperties;
};

/** Calcule une taille qui respecte le ratio d'origine (équivalent `object-fit: contain`). */
export const fitSize = (asset: Asset, maxWidth: number, maxHeight: number, maxUpscale = Infinity) => {
  const scale = Math.min(maxWidth / asset.width, maxHeight / asset.height, maxUpscale);
  return { width: Math.round(asset.width * scale), height: Math.round(asset.height * scale) };
};

export const FitImage: React.FC<FitImageProps> = ({ asset, maxWidth, maxHeight, maxUpscale, style }) => {
  const size = fitSize(asset, maxWidth, maxHeight, maxUpscale);
  return <Img src={asset.src} alt={asset.alt} style={{ ...size, display: "block", objectFit: "contain", ...style }} />;
};

/* ------------------------------------------------------------------ */
/* Fonds                                                               */
/* ------------------------------------------------------------------ */

/** Trame de calque d'architecte (grille fine + grille majeure), légèrement animée. */
export const BlueprintGrid: React.FC<{ dark?: boolean; drift?: boolean }> = ({ dark = false, drift = true }) => {
  const frame = useCurrentFrame();
  const offset = drift ? (frame * 0.25) % 120 : 0;
  const minor = dark ? "rgba(31,137,197,0.10)" : "rgba(8,119,185,0.07)";
  const major = dark ? "rgba(31,137,197,0.22)" : "rgba(8,119,185,0.13)";
  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? colors.nuit : colors.paper,
        backgroundImage: [
          `linear-gradient(${major} 1px, transparent 1px)`,
          `linear-gradient(90deg, ${major} 1px, transparent 1px)`,
          `linear-gradient(${minor} 1px, transparent 1px)`,
          `linear-gradient(90deg, ${minor} 1px, transparent 1px)`,
        ].join(","),
        backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
        backgroundPosition: `${offset}px ${offset}px, ${offset}px ${offset}px, ${offset}px ${offset}px, ${offset}px ${offset}px`,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Cadre de scène : fondu enchaîné d'entrée / de sortie                */
/* ------------------------------------------------------------------ */

export const SceneFrame: React.FC<{ children: React.ReactNode; durationInFrames: number; fadeIn?: boolean; fadeOut?: boolean }> = ({
  children,
  durationInFrames,
  fadeIn = true,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();
  const fi = fadeIn ? interpolate(frame, [0, motion.crossfade], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const fo = fadeOut
    ? interpolate(frame, [durationInFrames - motion.crossfade, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  return <AbsoluteFill style={{ opacity: Math.min(fi, fo), fontFamily: fonts.family }}>{children}</AbsoluteFill>;
};

/* ------------------------------------------------------------------ */
/* Typographie de scène                                                */
/* ------------------------------------------------------------------ */

export const PlanTitle: React.FC<{
  kicker: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  delay?: number;
  align?: "left" | "center";
  maxWidth?: number;
}> = ({ kicker, title, subtitle, dark = false, delay = 0, align = "left", maxWidth = 820 }) => {
  const k = useEnter(delay);
  const t = useEnter(delay + motion.stagger);
  const st = useEnter(delay + motion.stagger * 2);
  return (
    <div style={{ maxWidth, textAlign: align }}>
      <div style={{ ...type.kicker, color: dark ? colors.cyan : colors.turqText, ...enterStyle(k, 16) }}>{kicker}</div>
      <div style={{ ...type.h2, color: dark ? colors.white : colors.nuit, marginTop: 18, ...enterStyle(t) }}>{title}</div>
      {subtitle ? (
        <div style={{ ...type.body, color: dark ? "rgba(255,255,255,0.78)" : colors.muted, marginTop: 22, ...enterStyle(st) }}>{subtitle}</div>
      ) : null}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Signature : emblème Studio Prism en bas à droite (cf. storyboard)   */
/* ------------------------------------------------------------------ */

export const PrismWatermark: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const p = useEnter(motion.enter);
  return (
    <div
      style={{
        position: "absolute",
        right: layout.safe * 0.6,
        bottom: layout.safe * 0.5,
        padding: 10,
        borderRadius: 14,
        background: dark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(6px)",
        opacity: p * 0.95,
      }}
    >
      {/* 128×144 natif → affiché ≤ taille native : net et non déformé */}
      <FitImage asset={logos.studioPrism} maxWidth={56} maxHeight={64} maxUpscale={1} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Capture d'écran dans un cadre « appareil », avec léger Ken Burns    */
/* ------------------------------------------------------------------ */

export const ScreenCard: React.FC<{
  asset: Asset;
  width: number;
  /** Zoom de fin (1 = aucun). Le recadrage reste à l'intérieur du cadre : pas de déformation. */
  zoomTo?: number;
  /** Point focal du zoom, en % (ex. "50% 60%"). */
  focus?: string;
  durationInFrames: number;
  delay?: number;
  chrome?: boolean;
}> = ({ asset, width, zoomTo = 1.06, focus = "50% 50%", durationInFrames, delay = 0, chrome = true }) => {
  const frame = useCurrentFrame();
  const p = useEnter(delay);
  const height = Math.round((width * asset.height) / asset.width);
  const zoom = interpolate(frame, [delay, durationInFrames], [1, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <div
      style={{
        width,
        borderRadius: layout.radius,
        overflow: "hidden",
        background: colors.white,
        boxShadow: layout.cardShadow,
        border: `1px solid ${colors.line}`,
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px) scale(${0.97 + 0.03 * p})`,
      }}
    >
      {chrome ? (
        <div style={{ height: 34, display: "flex", alignItems: "center", gap: 8, padding: "0 16px", background: colors.paper, borderBottom: `1px solid ${colors.line}` }}>
          {["#E5E7EB", "#E5E7EB", "#E5E7EB"].map((c, i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: 6, background: c }} />
          ))}
        </div>
      ) : null}
      <div style={{ width, height, overflow: "hidden" }}>
        <Img src={asset.src} alt={asset.alt} style={{ width, height, display: "block", transform: `scale(${zoom})`, transformOrigin: focus }} />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Média d'un plan : rush vidéo si présent, sinon maquette provisoire  */
/* ------------------------------------------------------------------ */

export const PlanMedia: React.FC<{
  clip: string | null;
  fallback?: React.ReactNode;
  /** Description du plan (storyboard) affichée sur le carton si rien n'est disponible. */
  brief: string;
  clipName?: string | null;
}> = ({ clip, fallback, brief, clipName }) => {
  if (clip) {
    return (
      <AbsoluteFill>
        {/* objectFit "cover" : le rush 16:9 remplit le cadre sans être étiré */}
        <OffthreadVideo src={clip} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(7,27,85,0.78) 0%, rgba(7,27,85,0.25) 55%, rgba(7,27,85,0) 100%)" }} />
      </AbsoluteFill>
    );
  }
  if (fallback) return <AbsoluteFill>{fallback}</AbsoluteFill>;
  return <PendingClipSlate brief={brief} clipName={clipName ?? null} />;
};

/** Carton de pré-montage : signale clairement un plan à tourner / générer. */
export const PendingClipSlate: React.FC<{ brief: string; clipName: string | null }> = ({ brief, clipName }) => (
  <AbsoluteFill>
    <BlueprintGrid dark />
    <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "flex-end", padding: layout.safe }}>
      <div
        style={{
          border: `2px dashed ${colors.cyan}`,
          borderRadius: 14,
          padding: "20px 28px",
          color: "rgba(255,255,255,0.85)",
          fontFamily: fonts.mono,
          fontSize: 22,
          lineHeight: 1.5,
          maxWidth: 760,
        }}
      >
        <div style={{ color: colors.cyan, fontWeight: 700 }}>PLAN À TOURNER / GÉNÉRER</div>
        <div>{brief}</div>
        {clipName ? <div style={{ opacity: 0.7 }}>→ public/clips/{clipName}</div> : null}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
