import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { colors, fonts } from "../theme/prismTheme";
import { useEnter } from "./primitives";

type Point = { x: number; y: number };

type BimCalloutProps = {
  /** Point d'ancrage sur l'élément annoté (px, repère 1920×1080 de la scène). */
  anchor: Point;
  /** Position de l'étiquette (coin le plus proche de la ligne de rappel). */
  label: Point;
  title: string;
  detail?: string;
  /** Pastille technique, ex. « IFC4 », « IfcWall », « Pset_WallCommon ». */
  tag?: string;
  delay?: number;
  tone?: "light" | "dark";
  accent?: string;
  minWidth?: number;
  maxWidth?: number;
  /** Force le côté de l'étiquette ; par défaut, choisi automatiquement. */
  side?: "left" | "right";
};

/**
 * Annotation BIM sobre : point d'ancrage pulsé → ligne de rappel coudée tracée → étiquette.
 * Inspirée des repères de plans et des panneaux de propriétés IFC.
 */
export const BimCallout: React.FC<BimCalloutProps> = ({ anchor, label, title, detail, tag, delay = 0, tone = "light", accent = colors.cyan, minWidth = 240, maxWidth = 420, side }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  const dot = interpolate(f, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const line = interpolate(f, [6, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const card = useEnter(delay + 20);
  const pulse = 1 + 0.6 * ((f % 45) / 45);
  const pulseOpacity = f > 10 ? 0.5 * (1 - (f % 45) / 45) : 0;

  // Ligne coudée : horizontale puis vers l'étiquette (lisible, « dessin technique »)
  const elbow: Point = { x: label.x, y: anchor.y };
  const seg1 = Math.abs(elbow.x - anchor.x);
  const seg2 = Math.abs(label.y - elbow.y);
  const total = seg1 + seg2 || 1;
  const drawn = line * total;
  const p1 = Math.min(drawn, seg1) / (seg1 || 1);
  const p2 = Math.max(0, drawn - seg1) / (seg2 || 1);
  const x1 = anchor.x + (elbow.x - anchor.x) * p1;
  const y2 = elbow.y + (label.y - elbow.y) * p2;

  // L'étiquette se replie vers la gauche si elle déborderait du cadre 1920 px.
  const toLeft = side ? side === "left" : label.x < anchor.x || label.x + maxWidth > 1920 - 60;
  const above = label.y < anchor.y;
  const dark = tone === "dark";

  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
        <circle cx={anchor.x} cy={anchor.y} r={9 * pulse} fill="none" stroke={accent} strokeWidth={2} opacity={pulseOpacity} />
        <circle cx={anchor.x} cy={anchor.y} r={6 * dot} fill={accent} stroke={colors.white} strokeWidth={2} />
        <line x1={anchor.x} y1={anchor.y} x2={x1} y2={anchor.y} stroke={accent} strokeWidth={2} />
        {p2 > 0 ? <line x1={elbow.x} y1={elbow.y} x2={elbow.x} y2={y2} stroke={accent} strokeWidth={2} /> : null}
      </svg>
      <div
        style={{
          position: "absolute",
          left: label.x,
          top: label.y,
          transform: `translate(${toLeft ? "-100%" : "0"}, ${above ? "-100%" : "0"}) translateY(${(1 - card) * (above ? -10 : 10)}px)`,
          opacity: card,
          fontFamily: fonts.family,
          background: dark ? "rgba(7,27,85,0.88)" : "rgba(255,255,255,0.94)",
          border: `1px solid ${dark ? "rgba(31,137,197,0.5)" : colors.line}`,
          borderLeft: `4px solid ${accent}`,
          borderRadius: 10,
          padding: "14px 20px",
          boxShadow: "0 12px 30px rgba(7,27,85,0.18)",
          width: "max-content",
          minWidth,
          maxWidth,
          boxSizing: "border-box",
        }}
      >
        {tag ? (
          <div style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 600, color: accent, letterSpacing: "0.06em", marginBottom: 6 }}>{tag}</div>
        ) : null}
        <div style={{ fontSize: 26, fontWeight: 700, color: dark ? colors.white : colors.nuit, lineHeight: 1.2 }}>{title}</div>
        {detail ? <div style={{ fontSize: 20, color: dark ? "rgba(255,255,255,0.75)" : colors.muted, marginTop: 6, lineHeight: 1.35 }}>{detail}</div> : null}
      </div>
    </>
  );
};

type DimensionLineProps = {
  from: Point;
  to: Point;
  /** Texte de cote, ex. « 4,20 m ». */
  value: string;
  delay?: number;
  /** Décalage de la ligne de cote par rapport à l'élément coté (px, perpendiculaire). */
  offset?: number;
  color?: string;
};

/**
 * Cote dynamique (plan 2 du storyboard : « cotes dynamiques vertes »).
 * Turquoise de la charte, qui se lit comme le vert des cotes de l'éditeur.
 */
export const DimensionLine: React.FC<DimensionLineProps> = ({ from, to, value, delay = 0, offset = 0, color = colors.turq }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const txt = interpolate(frame - delay, [14, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * offset;
  const ny = (dx / len) * offset;
  const a = { x: from.x + nx, y: from.y + ny };
  const b = { x: to.x + nx, y: to.y + ny };
  const cx = a.x + (b.x - a.x) * 0.5;
  const cy = a.y + (b.y - a.y) * 0.5;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const tick = 10;
  const tx = (-dy / len) * tick;
  const ty = (dx / len) * tick;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      <g stroke={color} strokeWidth={2} opacity={p}>
        <line x1={from.x} y1={from.y} x2={a.x} y2={a.y} strokeDasharray="4 4" />
        <line x1={to.x} y1={to.y} x2={b.x} y2={b.y} strokeDasharray="4 4" />
        <line x1={cx - (cx - a.x) * p} y1={cy - (cy - a.y) * p} x2={cx + (b.x - cx) * p} y2={cy + (b.y - cy) * p} />
        <line x1={a.x - tx} y1={a.y - ty} x2={a.x + tx} y2={a.y + ty} />
        <line x1={b.x - tx} y1={b.y - ty} x2={b.x + tx} y2={b.y + ty} />
      </g>
      <g transform={`translate(${cx} ${cy}) rotate(${angle > 90 || angle < -90 ? angle + 180 : angle})`} opacity={txt}>
        <rect x={-52} y={-34} width={104} height={28} rx={6} fill={colors.white} stroke={color} strokeWidth={1.5} />
        <text x={0} y={-14} textAnchor="middle" fontFamily={fonts.mono} fontSize={17} fontWeight={700} fill={color}>
          {value}
        </text>
      </g>
    </svg>
  );
};
