import { useGradient } from "./use-gradient";
import { GradientPreview } from "./GradientPreview";
import { GradientControls } from "./GradientControls";

export default function App() {
  const gradient = useGradient();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-800 p-4 md:p-12 font-sans selection:bg-zinc-200">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-light text-zinc-900 tracking-tight flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-300 to-zinc-800" />
            <span>CSS Gradient Generator.</span>
          </h1>
          <p className="text-zinc-500 mt-2 text-[15px]">
            Rancang gradien tanpa batas batas kotak. Sesuaikan parameter dan
            salin warna impianmu.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="xl:col-span-7">
            <GradientPreview
              type={gradient.type}
              cssString={gradient.cssString}
              radialX={gradient.radialX}
              radialY={gradient.radialY}
              onRadialPositionChange={gradient.setRadialPosition}
            />
          </div>
          <div className="xl:col-span-5">
            <GradientControls
              type={gradient.type}
              setType={gradient.setType}
              colors={gradient.colors}
              radialX={gradient.radialX}
              setRadialX={gradient.setRadialX}
              radialY={gradient.radialY}
              setRadialY={gradient.setRadialY}
              radialSize={gradient.radialSize}
              setRadialSize={gradient.setRadialSize}
              linearAngle={gradient.linearAngle}
              setLinearAngle={gradient.setLinearAngle}
              addColor={gradient.addColor}
              removeColor={gradient.removeColor}
              updateColorHex={gradient.updateColorHex}
              updateColorPosition={gradient.updateColorPosition}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
