import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { logos } from "../theme/assets";
import { colors, fonts, motion, SITE_LABEL, type } from "../theme/prismTheme";
import { BlueprintGrid, FitImage, enterStyle, fitSize, useEnter } from "./primitives";

type Props = {
  /** Frame (relative à la séquence) à laquelle démarre la révélation. */
  delay?: number;
  /** Affiche la rangée ARCHIPLAN / ArchiVision sous l'URL. */
  showProducts?: boolean;
  /** Fond clair (comme le plan 8 du storyboard) ou nuit. */
  dark?: boolean;
  cta?: string;
};

/**
 * Révélation de marque Studio Prism.
 * 1. Un hexagone de construction se trace (cotes et axes, langage « plan d'architecte »).
 * 2. L'emblème officiel apparaît dans l'hexagone, sans déformation (ratio 128:144 conservé).
 * 3. Nom + signature « Creative & Technical Solutions », puis l'URL studio-prism.com soulignée.
 */
export const PrismLogoReveal: React.FC<Props> = ({ delay = 0, showProducts = true, dark = false, cta = "Parlons de votre projet" }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;

  // 1 — tracé de l'hexagone de construction
  const draw = interpolate(f, [0, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const guidesOut = interpolate(f, [30, 48], [1, 0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // 2 — emblème
  const logoP = useEnter(delay + 18);
  // 3 — textes
  const nameP = useEnter(delay + 30);
  const tagP = useEnter(delay + 38);
  const urlP = useEnter(delay + 52);
  const underline = interpolate(f, [60, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const productsP = useEnter(delay + 72);

  const ink = dark ? colors.white : colors.nuit;
  const R = 150; // rayon de l'hexagone
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${R * Math.cos(a)},${R * Math.sin(a)}`;
  }).join(" ");
  const perimeter = 6 * R;

  // Emblème : 128×144 natif → agrandi au plus ×1.75 pour rester net (cf. ASSETS.md : fournir un SVG/PNG HD).
  const logoBox = fitSize(logos.studioPrism, 230, 250, 1.75);

  return (
    <AbsoluteFill style={{ fontFamily: fonts.family, alignItems: "center", justifyContent: "center" }}>
      <BlueprintGrid dark={dark} drift={false} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ position: "relative", width: 2 * R + 80, height: 2 * R + 40, marginTop: -40 }}>
          <svg width={2 * R + 80} height={2 * R + 40} viewBox={`${-R - 40} ${-R - 20} ${2 * R + 80} ${2 * R + 40}`} style={{ position: "absolute", inset: 0 }}>
            <g opacity={guidesOut} stroke={colors.cyan} strokeWidth={1.5} fill="none">
              <line x1={-R - 40} y1={0} x2={(-R - 40) + (2 * R + 80) * draw} y2={0} strokeDasharray="6 6" />
              <line x1={0} y1={-R - 20} x2={0} y2={(-R - 20) + (2 * R + 40) * draw} strokeDasharray="6 6" />
            </g>
            <polygon
              points={hex}
              fill="none"
              stroke={dark ? colors.cyan : colors.prism}
              strokeWidth={2}
              strokeDasharray={perimeter}
              strokeDashoffset={perimeter * (1 - draw)}
              opacity={interpolate(f, [40, 60], [1, 0.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: logoBox.width,
              height: logoBox.height,
              marginLeft: -logoBox.width / 2,
              marginTop: -logoBox.height / 2,
              opacity: logoP,
              transform: `scale(${0.9 + 0.1 * logoP})`,
            }}
          >
            <FitImage asset={logos.studioPrism} maxWidth={logoBox.width} maxHeight={logoBox.height} maxUpscale={1.75} />
          </div>
        </div>

        <div style={{ ...type.h1, fontSize: 92, color: ink, letterSpacing: "0.02em", textTransform: "uppercase", marginTop: 8, ...enterStyle(nameP) }}>Studio Prism</div>
        <div style={{ fontSize: 34, fontWeight: 500, color: dark ? "rgba(255,255,255,0.8)" : colors.muted, marginTop: 10, ...enterStyle(tagP) }}>
          Creative &amp; Technical Solutions
        </div>

        <div style={{ marginTop: 46, display: "flex", flexDirection: "column", alignItems: "center", ...enterStyle(urlP) }}>
          <div style={{ fontSize: 26, fontWeight: 600, color: dark ? colors.cyan : colors.turqText, letterSpacing: "0.08em", textTransform: "uppercase" }}>{cta}</div>
          <div style={{ fontSize: 48, fontWeight: 700, color: dark ? colors.white : colors.prism, marginTop: 10 }}>{SITE_LABEL}</div>
          <div style={{ height: 4, width: 420 * underline, background: `linear-gradient(90deg, ${colors.prism}, ${colors.turq})`, borderRadius: 2, marginTop: 8 }} />
        </div>

        {showProducts ? (
          <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 50, ...enterStyle(productsP, 16) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <FitImage asset={logos.archiplanIconRounded} maxWidth={64} maxHeight={64} />
              <span style={{ fontSize: 26, fontWeight: 700, color: ink, letterSpacing: "0.04em" }}>ARCHIPLAN</span>
            </div>
            <div style={{ width: 1, height: 40, background: colors.line }} />
            {/* Bloc-marque officiel ArchiVision (ratio 1408:768 conservé) */}
            <div style={{ borderRadius: 10, overflow: "hidden" }}>
              <FitImage asset={logos.archivisionLockup} maxWidth={200} maxHeight={84} />
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Durée minimale conseillée pour la révélation complète.
export const PRISM_LOGO_REVEAL_FRAMES = 90 + motion.fade;
