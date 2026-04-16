import { useState } from "react";
import type { ColorStop, GradientType } from "./types";
import { buildCssString, generateColorId } from "./gradient";

const DEFAULT_COLORS: ColorStop[] = [
  { id: "1", hex: "#005792", position: 0 },
  { id: "2", hex: "#26306A", position: 50 },
  { id: "3", hex: "#0e112a", position: 100 },
];

export function useGradient() {
  const [type, setType] = useState<GradientType>("radial");
  const [colors, setColors] = useState<ColorStop[]>(DEFAULT_COLORS);

  const [radialX, setRadialX] = useState(87);
  const [radialY, setRadialY] = useState(12);
  const [radialSize, setRadialSize] = useState(79);
  const [linearAngle, setLinearAngle] = useState(90);

  const cssString = buildCssString(
    type,
    colors,
    { x: radialX, y: radialY, size: radialSize },
    linearAngle,
  );

  const addColor = () => {
    if (colors.length >= 6) return;
    setColors([
      ...colors,
      { id: generateColorId(), hex: "#4a5568", position: 100 },
    ]);
  };

  const removeColor = (id: string) => {
    if (colors.length <= 2) return;
    setColors(colors.filter((c) => c.id !== id));
  };

  const updateColorHex = (id: string, hex: string) => {
    setColors(colors.map((c) => (c.id === id ? { ...c, hex } : c)));
  };

  const updateColorPosition = (id: string, position: number) => {
    setColors(colors.map((c) => (c.id === id ? { ...c, position } : c)));
  };

  const setRadialPosition = (x: number, y: number) => {
    setRadialX(Math.round(x));
    setRadialY(Math.round(y));
  };

  return {
    type,
    setType,
    colors,
    radialX,
    setRadialX,
    radialY,
    setRadialY,
    radialSize,
    setRadialSize,
    linearAngle,
    setLinearAngle,
    cssString,
    addColor,
    removeColor,
    updateColorHex,
    updateColorPosition,
    setRadialPosition,
  };
}
