import { Plus, Trash2 } from "lucide-react";
import type { ColorStop, GradientType } from "./types";

interface GradientControlsProps {
  type: GradientType;
  setType: (type: GradientType) => void;
  colors: ColorStop[];
  radialX: number;
  setRadialX: (v: number) => void;
  radialY: number;
  setRadialY: (v: number) => void;
  radialSize: number;
  setRadialSize: (v: number) => void;
  linearAngle: number;
  setLinearAngle: (v: number) => void;
  addColor: () => void;
  removeColor: (id: string) => void;
  updateColorHex: (id: string, hex: string) => void;
  updateColorPosition: (id: string, position: number) => void;
}

function Slider({
  label,
  min,
  max,
  value,
  onChange,
  suffix = "%",
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  return (
    <div className="flex items-center gap-5">
      <label className="w-16 shrink-0 text-[13px] text-zinc-900 font-medium">
        {label}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-1.5 bg-zinc-200 rounded-full appearance-none cursor-pointer accent-zinc-900"
      />
      <div className="w-10 text-right font-mono text-[12px] font-medium text-zinc-400">
        {value}{suffix}
      </div>
    </div>
  );
}

export function GradientControls({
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
  addColor,
  removeColor,
  updateColorHex,
  updateColorPosition,
}: GradientControlsProps) {
  return (
    <div className="space-y-12">
      {/* Type Selector */}
      <div className="flex bg-zinc-100 p-1.5 rounded-2xl w-full">
        <button
          className={`flex-1 py-2.5 px-6 rounded-xl text-[13px] font-semibold transition-all duration-300 ${
            type === "radial"
              ? "bg-white text-zinc-900 shadow-sm"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
          onClick={() => setType("radial")}
        >
          Radial Gradient
        </button>
        <button
          className={`flex-1 py-2.5 px-6 rounded-xl text-[13px] font-semibold transition-all duration-300 ${
            type === "linear"
              ? "bg-white text-zinc-900 shadow-sm"
              : "text-zinc-500 hover:text-zinc-800"
          }`}
          onClick={() => setType("linear")}
        >
          Linear Gradient
        </button>
      </div>

      {/* Radial Controls */}
      {type === "radial" && (
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 px-1">
            Penyesuaian Area
          </h3>
          <div className="space-y-7 px-1">
            <Slider label="Sumbu X" min={0} max={100} value={radialX} onChange={setRadialX} />
            <Slider label="Sumbu Y" min={0} max={100} value={radialY} onChange={setRadialY} />
            <div className="pt-2">
              <Slider label="Radius" min={10} max={150} value={radialSize} onChange={setRadialSize} />
            </div>
          </div>
        </div>
      )}

      {/* Linear Controls */}
      {type === "linear" && (
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 px-1">
            Penyesuaian Arah
          </h3>
          <div className="px-1">
            <Slider label="Derajat" min={0} max={360} value={linearAngle} onChange={setLinearAngle} suffix="&deg;" />
          </div>
        </div>
      )}

      {/* Color Stops */}
      <div>
        <div className="flex items-center justify-between mb-6 px-1">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
            Titik Warna Stop
          </h3>
          <button
            onClick={addColor}
            disabled={colors.length >= 6}
            className="flex items-center gap-1.5 text-[12px] font-bold text-zinc-500 hover:text-zinc-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" /> TAMBAH WARNA
          </button>
        </div>

        <div className="space-y-6">
          {colors.map((color) => (
            <div key={color.id} className="flex items-center gap-6 group px-1">
              {/* Color Picker */}
              <div className="relative shrink-0 w-[44px] h-[44px] rounded-full overflow-hidden shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)] cursor-pointer hover:scale-105 transition-transform">
                <input
                  type="color"
                  value={color.hex}
                  onChange={(e) => updateColorHex(color.id, e.target.value)}
                  className="absolute -inset-4 w-20 h-20 cursor-pointer opacity-0"
                  title="Ubah Warna"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundColor: color.hex }}
                />
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[13px] font-mono font-medium text-zinc-800 uppercase tracking-wide">
                    {color.hex}
                  </span>
                  <span className="text-[11px] font-bold text-zinc-400">
                    {color.position}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={color.position}
                  onChange={(e) => updateColorPosition(color.id, Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none cursor-pointer accent-zinc-900"
                />
              </div>

              <div className="pl-1">
                <button
                  onClick={() => removeColor(color.id)}
                  disabled={colors.length <= 2}
                  className="p-2.5 text-zinc-300 hover:text-red-500 rounded-full disabled:opacity-0 transition-colors hover:bg-red-50"
                  title="Hapus baris warna"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
