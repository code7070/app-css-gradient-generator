import { useState, useRef, useEffect } from "react";
import { Copy, Check } from "lucide-react";
import type { GradientType } from "./types";
import { getPositionInfo } from "./gradient";

interface GradientPreviewProps {
  type: GradientType;
  cssString: string;
  radialX: number;
  radialY: number;
  onRadialPositionChange: (x: number, y: number) => void;
}

export function GradientPreview({
  type,
  cssString,
  radialX,
  radialY,
  onRadialPositionChange,
}: GradientPreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);

  const toPosition = (e: { clientX: number; clientY: number }) => {
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    onRadialPositionChange(x, y);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (type !== "radial" || !previewRef.current) return;
      const rect = previewRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      onRadialPositionChange(x, y);
    };

    const handlePointerUp = () => setIsDragging(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, type, onRadialPositionChange]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (type !== "radial") return;
    setIsDragging(true);
    toPosition(e);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`background: ${cssString};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Preview Canvas */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-1">
          <span>Preview Canvas</span>
          <span className="font-medium normal-case tracking-normal">
            (Seret pojok kanan-bawah)
          </span>
        </div>

        <div
          className="rounded-[2rem] border border-zinc-200/80 overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          style={{
            backgroundColor: "#f4f4f5",
            backgroundImage: "radial-gradient(#e4e4e7 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div
            className="relative w-full bg-white transition-shadow"
            style={{
              resize: "both",
              overflow: "hidden",
              minHeight: "200px",
              minWidth: "200px",
              height: "420px",
            }}
          >
            {/* Subtle grid lines */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-10 mix-blend-multiply">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black" />
              <div className="absolute top-1/2 left-0 right-0 h-px bg-black" />
            </div>

            {/* Gradient background */}
            <div
              ref={previewRef}
              className="absolute inset-0 cursor-crosshair touch-none select-none"
              style={{ background: cssString }}
              onPointerDown={handlePointerDown}
            />

            {/* Draggable focal point indicator */}
            {type === "radial" && (
              <div
                className="absolute w-4 h-4 -ml-2 -mt-2 rounded-full border-[2.5px] border-white bg-zinc-900 shadow-md pointer-events-none transition-transform duration-75 z-20"
                style={{
                  left: `${radialX}%`,
                  top: `${radialY}%`,
                  transform: isDragging ? "scale(1.2)" : "scale(1)",
                }}
              />
            )}

            {/* Coordinate overlay */}
            {type === "radial" && (
              <div className="absolute top-5 left-5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-zinc-800 rounded-full shadow-sm font-mono text-[10px] font-bold tracking-widest z-20">
                {radialX}% {radialY}%
              </div>
            )}
          </div>
        </div>

        {type === "radial" && (
          <p className="text-zinc-500 text-[13px] leading-relaxed px-2">
            Titik terang pusat gradien saat ini merebak dari sisi{" "}
            <strong className="font-semibold text-zinc-800 capitalize">
              {getPositionInfo(radialX, radialY)}
            </strong>
            .
          </p>
        )}
      </div>

      {/* Code Block */}
      <div className="bg-zinc-900 rounded-[1.5rem] p-6 md:p-8 relative group flex items-start shadow-2xl shadow-zinc-900/10 mt-4">
        <pre className="font-mono text-[13px] text-zinc-300 break-all whitespace-pre-wrap flex-1 pr-12 leading-[1.8]">
          <span className="text-zinc-600">background:</span> {cssString};
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all shadow-sm backdrop-blur-md"
          title="Salin CSS"
        >
          {copied ? (
            <Check className="w-5 h-5 text-emerald-400" />
          ) : (
            <Copy className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
