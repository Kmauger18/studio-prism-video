import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { colors, fonts } from "../theme/prismTheme";
import { DimensionLine } from "./BimCallout";

/**
 * Plan 2 — tracé 2D façon ARCHIPLAN : murs tracés un à un, puis cotes dynamiques.
 * Coordonnées en px dans le repère 1920×1080 (origine `ox, oy`, 1 m = `m` px).
 */
type Seg = [number, number, number, number]; // en mètres

const EXT: Seg[] = [
  [0, 0, 10, 0],
  [10, 0, 10, 7.5],
  [10, 7.5, 0, 7.5],
  [0, 7.5, 0, 0],
];
const INT: Seg[] = [
  [4.2, 0, 4.2, 3.2],
  [4.2, 4.4, 4.2, 7.5],
  [4.2, 3.8, 10, 3.8],
  [7.2, 3.8, 7.2, 7.5],
];
const ROOMS = [
  { x: 2.1, y: 3.75, name: "Séjour", area: "31,5 m²" },
  { x: 7.1, y: 1.9, name: "Cuisine", area: "22,0 m²" },
  { x: 5.7, y: 5.65, name: "Chambre", area: "11,1 m²" },
  { x: 8.6, y: 5.65, name: "SdB", area: "10,2 m²" },
];

export const FloorPlanTrace: React.FC<{ ox?: number; oy?: number; m?: number; delay?: number }> = ({ ox = 1000, oy = 250, m = 72, delay = 0 }) => {
  const frame = useCurrentFrame();
  const f = frame - delay;
  const P = (x: number, y: number) => ({ x: ox + x * m, y: oy + y * m });

  const all = [...EXT.map((s) => ({ s, w: 10 })), ...INT.map((s) => ({ s, w: 5 }))];
  const per = 9; // frames par mur
  const roomsP = interpolate(f, [all.length * per, all.length * per + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dimStart = delay + all.length * per + 6;
  const sheet = interpolate(f, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {/* feuille */}
        <rect x={ox - 90} y={oy - 90} width={10 * m + 180} height={7.5 * m + 180} rx={14} fill={colors.white} stroke={colors.line} opacity={sheet} />
        {all.map(({ s, w }, i) => {
          const a = P(s[0], s[1]);
          const b = P(s[2], s[3]);
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          const p = interpolate(f, [8 + i * per, 8 + i * per + per + 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          });
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={colors.nuit}
              strokeWidth={w}
              strokeLinecap="square"
              strokeDasharray={len}
              strokeDashoffset={len * (1 - p)}
            />
          );
        })}
        {/* ouverture porte d'entrée */}
        <path d={`M ${P(1.2, 7.5).x} ${P(1.2, 7.5).y} A ${0.9 * m} ${0.9 * m} 0 0 1 ${P(2.1, 6.6).x} ${P(2.1, 6.6).y}`} fill="none" stroke={colors.cyan} strokeWidth={2} opacity={roomsP} />
        {ROOMS.map((r) => {
          const c = P(r.x, r.y);
          return (
            <g key={r.name} opacity={roomsP} fontFamily={fonts.family} textAnchor="middle">
              <text x={c.x} y={c.y} fontSize={22} fontWeight={700} fill={colors.nuit}>
                {r.name}
              </text>
              <text x={c.x} y={c.y + 26} fontSize={17} fill={colors.muted} fontFamily={fonts.mono}>
                {r.area}
              </text>
            </g>
          );
        })}
      </svg>
      <DimensionLine from={P(0, 0)} to={P(10, 0)} value="10,00 m" offset={-44} delay={dimStart} />
      <DimensionLine from={P(10, 0)} to={P(10, 7.5)} value="7,50 m" offset={-44} delay={dimStart + 8} />
      <DimensionLine from={P(0, 7.5)} to={P(4.2, 7.5)} value="4,20 m" offset={44} delay={dimStart + 16} />
    </>
  );
};
