"use client";

import { SpectaclesGuide as SpectaclesType } from "@/types/analysis";

const FRAME_ICONS: Record<string, string> = {
  Round: "○", Wayfarer: "⬜", Browline: "⊓", Rectangle: "▭", Panto: "◠",
};

export default function SpectaclesGuide({ data }: { data: SpectaclesType }) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1">
            <p className="text-[10px] font-bold tracking-widest text-[#8B7355] uppercase mb-1">Face Analysis</p>
            <h3 className="text-2xl font-bold text-[#2C1A0E] mb-1">{data.face_shape} Face</h3>
            <p className="text-sm text-[#5C3D1E] leading-relaxed">{data.proportions.description}</p>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { label: "Face Length", value: data.proportions.face_length },
                { label: "Face Width", value: data.proportions.face_width },
                { label: "Jawline", value: data.proportions.jawline },
              ].map((p) => (
                <div key={p.label} className="text-center p-3 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF]">
                  <p className="text-[9px] font-semibold text-[#8B7355] uppercase tracking-wide mb-1">{p.label}</p>
                  <p className="text-sm font-bold text-[#2C1A0E]">{p.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="rounded-xl bg-green-50 border border-[#4A6741]/30 p-4">
              <p className="text-[10px] font-bold tracking-widest text-[#4A6741] uppercase mb-2">Recommended Frames</p>
              <ul className="space-y-1.5">
                {data.recommended_frames.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#2C1A0E]">
                    <span className="w-5 h-5 rounded-full bg-[#4A6741] flex items-center justify-center text-white text-xs shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-red-50 border border-[#C0392B]/30 p-4">
              <p className="text-[10px] font-bold tracking-widest text-[#C0392B] uppercase mb-2">Frames to Avoid</p>
              <ul className="space-y-1.5">
                {data.frames_to_avoid.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#2C1A0E]">
                    <span className="w-5 h-5 rounded-full bg-[#C0392B] flex items-center justify-center text-white text-xs shrink-0">✕</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Top Frame Picks</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {data.top_picks.map((pick) => (
            <div key={pick.rank} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#FAF7F2] border-2 border-[#EDE8DF] hover:border-[#4A6741] transition-colors text-center group">
              <div className="w-12 h-12 rounded-full bg-[#EDE8DF] group-hover:bg-[#4A6741]/10 flex items-center justify-center text-2xl transition-colors">
                {FRAME_ICONS[pick.name] ?? "👓"}
              </div>
              <p className="text-xs font-bold text-[#2C1A0E] uppercase tracking-wide leading-tight">{pick.rank}. {pick.name}</p>
              <p className="text-[10px] text-[#8B7355] leading-snug">{pick.description}</p>
              <div className="w-5 h-5 rounded-full bg-[#4A6741] flex items-center justify-center text-white text-xs">✓</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: "📐", label: "Fit Guide", value: data.fit_guide },
          { icon: "🔩", label: "Materials", value: data.materials },
          { icon: "🎨", label: "Colors", value: data.colors },
          { icon: "💡", label: "Style Tip", value: data.style_tip },
        ].map((tip) => (
          <div key={tip.label} className="bg-white rounded-2xl border border-[#EDE8DF] p-4 text-center">
            <div className="text-2xl mb-2">{tip.icon}</div>
            <p className="text-[10px] font-bold tracking-widest text-[#8B7355] uppercase mb-1">{tip.label}</p>
            <p className="text-xs text-[#2C1A0E] leading-relaxed">{tip.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
