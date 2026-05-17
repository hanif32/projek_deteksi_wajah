"use client";

import { SkinAnalysis as SkinAnalysisType } from "@/types/analysis";

const SKIN_ICONS: Record<string, string> = {
  skin_type: "💧", oil_level: "🫧", sensitivity: "🌿",
  pore_size: "🔬", texture: "✨", tone: "🎨",
};

const FOCUS_ICONS: Record<string, string> = {
  "Oil Control": "💧", "Pore Care": "🔬", "Brightening": "✨",
  "Barrier Care": "🛡️", "Hydration": "🌊", "Anti-Aging": "⏳", "Soothing": "🌿",
};

const SEVERITY_COLOR: Record<string, string> = {
  Mild: "#B8860B", Moderate: "#C0392B", Severe: "#8B0000",
};

export default function SkinAnalysis({ data }: { data: SkinAnalysisType }) {
  const profileItems = [
    { key: "skin_type", label: "SKIN TYPE", value: data.skin_type },
    { key: "oil_level", label: "OIL LEVEL", value: data.oil_level },
    { key: "sensitivity", label: "SENSITIVITY", value: data.sensitivity },
    { key: "pore_size", label: "PORE SIZE", value: data.pore_size },
    { key: "texture", label: "TEXTURE", value: data.texture },
    { key: "tone", label: "TONE", value: data.tone },
  ];

  const skinTypes = ["Normal", "Combination", "Oily", "Dry", "Sensitive"];

  return (
    <div className="space-y-6">

      {/* YOUR SKIN PROFILE */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Your Skin Profile</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {profileItems.map((item) => (
            <div key={item.key} className="flex flex-col items-center gap-1.5 p-4 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF] text-center">
              <span className="text-2xl">{SKIN_ICONS[item.key]}</span>
              <span className="text-[10px] font-semibold tracking-widest text-[#8B7355] uppercase">{item.label}</span>
              <span className="text-sm font-bold text-[#2C1A0E] leading-tight">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CONCERNS */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Skin Concerns</h3>
        {data.concerns.length === 0 ? (
          <p className="text-sm text-[#8B7355] text-center py-4">No significant concerns detected 🎉</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {data.concerns.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2">
                <div
                  className="w-16 h-16 rounded-full border-4 flex items-center justify-center text-white text-xs font-bold text-center leading-tight px-1"
                  style={{ backgroundColor: SEVERITY_COLOR[c.severity] ?? "#8B7355", borderColor: SEVERITY_COLOR[c.severity] ?? "#8B7355" }}
                >
                </div>
                <span className="text-[10px] font-semibold text-[#5C3D1E] text-center leading-tight max-w-[72px] uppercase">{c.name}</span>
                <span className="text-[9px] text-[#8B7355] font-medium">{c.severity}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SKIN TYPE COMPARISON */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Skin Type Comparison</h3>
        <div className="grid grid-cols-5 gap-2">
          {skinTypes.map((type) => {
            const match = data.skin_type_comparison[type] ?? false;
            return (
              <div key={type} className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center ${match ? "border-[#4A6741] bg-green-50" : "border-[#EDE8DF] bg-[#FAF7F2]"}`}>
                <span className="text-xs font-semibold text-[#2C1A0E] leading-tight">{type}</span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold ${match ? "bg-[#4A6741]" : "bg-[#C0392B]"}`}>
                  {match ? "✓" : "✕"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RECOMMENDED FOCUS */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Recommended Focus</h3>
        <div className="flex flex-wrap gap-2">
          {data.recommended_focus.map((f) => (
            <span key={f} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5F0E8] border border-[#D9CFC0] text-sm font-medium text-[#2C1A0E]">
              <span>{FOCUS_ICONS[f] ?? "✦"}</span> {f}
            </span>
          ))}
        </div>
      </div>

      {/* COLOR SWATCHES */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#EDE8DF] p-5">
          <h3 className="text-xs font-bold tracking-widest text-[#4A6741] uppercase mb-3">Best Colors</h3>
          <div className="flex flex-wrap gap-2">
            {data.best_colors.map((hex, i) => (
              <div key={i} title={hex} className="w-9 h-9 rounded-full border-2 border-white shadow-md color-swatch cursor-default" style={{ backgroundColor: hex }} />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#EDE8DF] p-5">
          <h3 className="text-xs font-bold tracking-widest text-[#C0392B] uppercase mb-3">Avoid Colors</h3>
          <div className="flex flex-wrap gap-2">
            {data.avoid_colors.map((hex, i) => (
              <div key={i} title={hex} className="w-9 h-9 rounded-full border-2 border-white shadow-md color-swatch cursor-default" style={{ backgroundColor: hex }} />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
