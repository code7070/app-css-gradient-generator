import type { ColorStop, GradientType, RadialParams } from "./types";

export function buildCssString(
  type: GradientType,
  colors: ColorStop[],
  radial: RadialParams,
  linearAngle: number,
): string {
  const sorted = [...colors].sort((a, b) => a.position - b.position);
  const stops = sorted.map((c) => `${c.hex} ${c.position}%`).join(", ");

  if (type === "radial") {
    return `radial-gradient(ellipse ${radial.size}% ${radial.size}% at ${radial.x}% ${radial.y}%, ${stops})`;
  }
  return `linear-gradient(${linearAngle}deg, ${stops})`;
}

export function getPositionInfo(x: number, y: number): string {
  const xText = x < 33 ? "kiri" : x > 66 ? "kanan" : "tengah";
  const yText = y < 33 ? "atas" : y > 66 ? "bawah" : "tengah";
  if (xText === "tengah" && yText === "tengah") return "tengah";
  return `pojok ${xText}-${yText}`;
}

export function generateColorId(): string {
  return Math.random().toString(36).substring(2, 11);
}
