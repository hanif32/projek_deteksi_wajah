"use client";

import { PersonalColorAnalysis as PersonalColorType, ColorSwatch } from "@/types/analysis";

const METAL_ICONS: Record<string, string> = {
  Gold: "🥇", Bronze: "🟤", Leather: "🟫", Tortoise: "🐢",
};

function SwatchGrid({ swatches, columns = 6 }: { swatches: ColorSwatch[]; columns?: number }) {
  return (
    <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {swatches.map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-1 group">
          <div
            title={s.name}
            className="w-10 h-10 rounded-xl border-2 border-white shadow-md color-swatch cursor-default"
            style={{ backgroundColor: s.hex }}
          />
          <span className="text-[9px] text-[#8B7355] text-center leading-tight hidden group-hover:block absolute bg-white border border-[#EDE8DF] rounded px-1 py-0.5 shadow-sm z-10 whitespace-nowrap">
            {s.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function ClothingDemo({ swatches, positive }: { swatches: ColorSwatch[]; positive: boolean }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {swatches.map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-2">
          <div
            className="w-full aspect-square rounded-2xl border-2 border-white shadow-md relative overflow-hidden"
            style={{ backgroundColor: s.hex }}
          >
            <div className={`absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full ${positive ? "bg-[#4A6741]" : "bg-[#C0392B]"} flex items-center justify-center text-white text-[10px] font-bold`}>
              {positive ? "✓" : "✕"}
            </div>
          </div>
          <span className="text-[10px] font-semibold text-[#2C1A0E] text-center uppercase tracking-wide leading-tight">{s.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function PersonalColor({ data }: { data: PersonalColorType }) {
  return (
    <div className="space-y-6">

      {/* Season Hero */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6 text-center">
        <p className="text-[10px] font-bold tracking-widest text-[#8B7355] uppercase mb-2">Your Season</p>
        <h3 className="font-playfair text-4xl font-bold text-[#2C1A0E] mb-4">{data.season}</h3>
        <div className="flex justify-center gap-6">
          {data.season_attributes.map((attr) => (
            <div key={attr} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[#EDE8DF] flex items-center justify-center">
                {attr === "Warm" && <span className="text-xl">☀️</span>}
                {attr === "Deep" && <span className="text-xl">🌑</span>}
                {attr === "Muted" && <span className="text-xl">🌫️</span>}
                {attr === "Cool" && <span className="text-xl">❄️</span>}
                {attr === "Light" && <span className="text-xl">💫</span>}
                {attr === "Soft" && <span className="text-xl">🌸</span>}
                {attr === "Clear" && <span className="text-xl">✨</span>}
              </div>
              <span className="text-xs font-bold text-[#5C3D1E] uppercase tracking-widest">{attr}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Best Colors Palette */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-[#4A6741]" />
          <h3 className="text-xs font-bold tracking-widest text-[#4A6741] uppercase">Your Best Colors</h3>
        </div>
        <SwatchGrid swatches={data.best_colors} columns={6} />
      </div>

      {/* Colors to Avoid */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-[#C0392B]" />
          <h3 className="text-xs font-bold tracking-widest text-[#C0392B] uppercase">Colors to Avoid</h3>
        </div>
        <SwatchGrid swatches={data.avoid_colors} columns={5} />
      </div>

      {/* Best Colors On You */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-[#4A6741] flex items-center justify-center text-white text-xs">✓</div>
          <h3 className="text-xs font-bold tracking-widest text-[#4A6741] uppercase">Best Colors On You</h3>
        </div>
        <ClothingDemo swatches={data.best_colors_on_you} positive={true} />
      </div>

      {/* Colors to Avoid On You */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-[#C0392B] flex items-center justify-center text-white text-xs">✕</div>
          <h3 className="text-xs font-bold tracking-widest text-[#C0392B] uppercase">Colors to Avoid On You</h3>
        </div>
        <ClothingDemo swatches={data.avoid_colors_on_you} positive={false} />
      </div>

      {/* Neutrals + Accessories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#EDE8DF] p-5">
          <h3 className="text-[10px] font-bold tracking-widest text-[#8B7355] uppercase mb-3">Neutrals</h3>
          <div className="flex flex-wrap gap-2">
            {data.neutrals.map((s) => (
              <div key={s.name} className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 rounded-lg border-2 border-white shadow-md color-swatch" style={{ backgroundColor: s.hex }} />
                <span className="text-[9px] text-[#8B7355] text-center leading-tight">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#EDE8DF] p-5">
          <h3 className="text-[10px] font-bold tracking-widest text-[#8B7355] uppercase mb-3">Accessory Guide</h3>
          <div className="grid grid-cols-2 gap-3">
            {data.accessory_metals.map((metal) => (
              <div key={metal} className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF]">
                <span className="text-xl">{METAL_ICONS[metal] ?? "💍"}</span>
                <span className="text-sm font-bold text-[#2C1A0E]">{metal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
