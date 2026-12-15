import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { colors, fonts, motion } from "../theme/prismTheme";
import { enterStyle, useEnter } from "./primitives";

/**
 * Libellés repris de la page méthode de studio-prism.com (textes condensés pour l'écran).
 * Site : « Faire évoluer » — libellé court « Évoluer » retenu pour le film.
 */
export const METHOD_STEPS = [
  { label: "Comprendre", detail: "Besoin, contexte et objectifs du projet" },
  { label: "Concevoir", detail: "Expérience, interface, fonctionnalités" },
  { label: "Prototyper", detail: "Maquettes, modèles 3D, démonstrateurs" },
  { label: "Développer", detail: "Technologies adaptées au projet" },
  { label: "Évoluer", detail: "Tester, ajuster selon les usages" },
] as const;

type Props = {
  delay?: number;
  /** Frames entre l'activation de deux étapes. */
  stepEvery?: number;
  dark?: boolean;
  width?: number;
};

/**
 * Progression des 5 étapes de la méthode Studio Prism.
 * Une ligne de cote se remplit de gauche à droite ; chaque jalon s'active à son passage.
 */
export const MethodTimeline: React.FC<Props> = ({ delay = 0, stepEvery = 30, dark = false, width = 1600 }) => {
  const frame = useCurrentFrame();
  const n = METHOD_STEPS.length;
  const gap = width / (n - 1);
  const totalDraw = stepEvery * (n - 1);
  const progress = interpolate(frame - delay - motion.enter, [0, totalDraw], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const baseP = useEnter(delay);

  const ink = dark ? colors.white : colors.nuit;
  const sub = dark ? "rgba(255,255,255,0.72)" : colors.muted;
  const rail = dark ? "rgba(255,255,255,0.18)" : colors.line;

  return (
    <div style={{ position: "relative", width: width + 240, height: 360, fontFamily: fonts.family, opacity: baseP }}>
      {/* rail + remplissage */}
      <div style={{ position: "absolute", left: 120, top: 120, width, height: 4, background: rail, borderRadius: 2 }} />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 120,
          width: width * progress,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${colors.nuit}, ${colors.prism} 50%, ${colors.turq})`,
        }}
      />
      {METHOD_STEPS.map((step, i) => {
        const at = delay + motion.enter + i * stepEvery;
        const active = interpolate(frame, [at - 4, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const textP = Math.max(0, Math.min(1, (frame - at) / motion.enter));
        const eased = Easing.out(Easing.cubic)(textP);
        const x = 120 + i * gap;
        const nodeColor = i < 2 ? colors.prism : i < 4 ? colors.cyan : colors.turq;
        return (
          <React.Fragment key={step.label}>
            {/* numéro */}
            <div
              style={{
                position: "absolute",
                left: x,
                top: 40,
                transform: "translateX(-50%)",
                fontFamily: fonts.mono,
                fontSize: 22,
                fontWeight: 700,
                color: active > 0.5 ? nodeColor : sub,
                opacity: 0.4 + 0.6 * active,
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            {/* jalon */}
            <div
              style={{
                position: "absolute",
                left: x - 20,
                top: 102,
                width: 40,
                height: 40,
                borderRadius: 20,
                background: active > 0.5 ? nodeColor : dark ? colors.nuit : colors.white,
                border: `3px solid ${active > 0.1 ? nodeColor : rail}`,
                boxShadow: active > 0.5 ? `0 0 0 ${10 * active}px ${nodeColor}22` : "none",
                transform: `scale(${0.85 + 0.15 * active})`,
              }}
            />
            {/* libellés */}
            <div style={{ position: "absolute", left: x, top: 170, width: 300, marginLeft: -150, textAlign: "center", ...enterStyle(eased, 18) }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: ink, letterSpacing: "-0.01em" }}>{step.label}</div>
              <div style={{ fontSize: 22, color: sub, marginTop: 10, lineHeight: 1.35 }}>{step.detail}</div>
            </div>
            {/* flèche entre étapes */}
            {i < n - 1 ? (
              <div
                style={{
                  position: "absolute",
                  left: x + gap / 2,
                  top: 109,
                  transform: "translateX(-50%)",
                  fontSize: 22,
                  color: progress * (n - 1) > i + 0.5 ? nodeColor : rail,
                }}
              >
                →
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Durée conseillée pour voir les 5 étapes s'activer puis respirer. */
export const methodTimelineFrames = (stepEvery = 30) => motion.enter + stepEvery * (METHOD_STEPS.length - 1) + 45;
