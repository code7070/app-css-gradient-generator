export interface ColorStop {
  id: string;
  hex: string;
  position: number;
}

export type GradientType = "radial" | "linear";

export interface RadialParams {
  x: number;
  y: number;
  size: number;
}
