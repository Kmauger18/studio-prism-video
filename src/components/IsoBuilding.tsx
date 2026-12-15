import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { colors } from "../theme/prismTheme";

/**
 * Plan 3 — maquette numérique en volumes : les niveaux (IfcBuildingStorey) montent un à un
 * en projection isométrique. Dessin vectoriel : net à toute résolution, aucune déformation.
 */
type Props = { cx?: number; cy?: number; unit?: number; storeys?: number; delay?: number; every?: number };

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

export const IsoBuilding: React.FC<Props> = ({ cx = 1280, cy = 540, unit = 34, storeys = 5, delay = 0, every = 16 }) => {
  const frame = useCurrentFrame();
  const W = 11; // largeur (x)
  const D = 7; // profondeur (y)
  const H = 2.2; // hauteur d'étage
  const iso = (x: number, y: number, z: number) => ({ x: cx + (x - y) * COS * unit, y: cy + (x + y) * SIN * unit - z * unit });
  const pts = (arr: { x: number; y: number }[]) => arr.map((p) => `${p.x},${p.y}`).join(" ");

  const levels = Array.from({ length: storeys }, (_, i) => {
    const p = interpolate(frame - delay, [i * every, i * every + every + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    // retrait du dernier niveau (attique)
    const inset = i === storeys - 1 ? 1.5 : 0;
    return { i, p, inset };
  });

  const grid = interpolate(frame - delay, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {/* trame d'implantation au sol */}
      <g stroke={colors.cyan} strokeWidth={1} opacity={0.35 * grid}>
        {Array.from({ length: 15 }, (_, k) => {
          const a = iso(-2 + k, -2, 0);
          const b = iso(-2 + k, D + 2, 0);
          return <line key={`x${k}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
        {Array.from({ length: 12 }, (_, k) => {
          const a = iso(-2, -2 + k, 0);
          const b = iso(W + 2, -2 + k, 0);
          return <line key={`y${k}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
      </g>
      {levels.map(({ i, p, inset }) => {
        if (p <= 0) return null;
        const z0 = i * H;
        const z1 = z0 + H * p;
        const x0 = inset;
        const y0 = inset;
        const x1 = W - inset;
        const y1 = D - inset;
        const top = [iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)];
        const left = [iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)];
        const right = [iso(x1, y0, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x1, y0, z1)];
        // baies vitrées sur la façade gauche
        const bays = Array.from({ length: 5 }, (_, k) => {
          const bx0 = x0 + 0.8 + k * ((x1 - x0 - 1.6) / 5);
          const bx1 = bx0 + (x1 - x0 - 1.6) / 5 - 0.5;
          const zb0 = z0 + 0.5 * p;
          const zb1 = z0 + (H - 0.4) * p;
          return [iso(bx0, y1, zb0), iso(bx1, y1, zb0), iso(bx1, y1, zb1), iso(bx0, y1, zb1)];
        });
        return (
          <g key={i} opacity={Math.min(1, p * 1.4)}>
            <polygon points={pts(left)} fill="#E8F1F7" stroke={colors.nuit} strokeWidth={1.5} />
            <polygon points={pts(right)} fill="#CFE2EE" stroke={colors.nuit} strokeWidth={1.5} />
            {bays.map((b, k) => (
              <polygon key={k} points={pts(b)} fill={i === 0 ? "rgba(22,153,153,0.35)" : "rgba(8,119,185,0.30)"} stroke={colors.prism} strokeWidth={1} />
            ))}
            <polygon points={pts(top)} fill={colors.white} stroke={colors.nuit} strokeWidth={1.5} />
          </g>
        );
      })}
    </svg>
  );
};

/** Coordonnées écran utiles pour accrocher des BimCallout sur le volume (mêmes paramètres par défaut). */
export const isoAnchor = (x: number, y: number, z: number, cx = 1280, cy = 540, unit = 34) => ({
  x: cx + (x - y) * COS * unit,
  y: cy + (x + y) * SIN * unit - z * unit,
});
