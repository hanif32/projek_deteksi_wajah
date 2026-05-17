"use client";

import { HairstyleAnalysis as HairstyleType, HairstyleOption } from "@/types/analysis";

const PROFILE_ICONS: Record<string, string> = {
  hair_type: "🌀", hair_thickness: "〰️", hair_density: "#",
  face_shape: "◯", best_length: "📏", styling_ease: "⚙️",
};
const PROFILE_LABELS: Record<string, string> = {
  hair_type: "Hair Type", hair_thickness: "Hair Thickness", hair_density: "Hair Density",
  face_shape: "Face Shape", best_length: "Best Length", styling_ease: "Styling Ease",
};

type Category = "best" | "good" | "less_suitable";

const CATEGORY_CONFIG: Record<Category, { label: string; icon: string; border: string; bg: string; badge: string; badgeBg: string; check: string }> = {
  best: {
    label: "Best Matches", icon: "👑", border: "border-[#4A6741]",
    bg: "bg-green-50", badge: "✓", badgeBg: "bg-[#4A6741]", check: "#4A6741",
  },
  good: {
    label: "Good Options", icon: "⭐", border: "border-[#B8860B]",
    bg: "bg-amber-50", badge: "★", badgeBg: "bg-[#B8860B]", check: "#B8860B",
  },
  less_suitable: {
    label: "Less Suitable", icon: "⚠️", border: "border-[#C0392B]",
    bg: "bg-red-50", badge: "✕", badgeBg: "bg-[#C0392B]", check: "#C0392B",
  },
};

function StyleCard({ item, category }: { item: HairstyleOption; category: Category }) {
  const cfg = CATEGORY_CONFIG[category];
  return (
    <div className={`rounded-2xl border-2 ${cfg.border} ${cfg.bg} p-4 flex flex-col gap-3 relative overflow-hidden`}>
      <div className={`absolute top-3 right-3 w-7 h-7 rounded-full ${cfg.badgeBg} flex items-center justify-center text-white text-xs font-bold`}>
        {cfg.badge}
      </div>
      <div className="w-8 h-8 rounded-full bg-white/70 flex items-center justify-center text-sm font-bold text-[#2C1A0E] border border-white/50">
        {item.rank}
      </div>
      <div>
        <p className="text-sm font-bold text-[#2C1A0E] leading-tight uppercase tracking-wide">{item.name}</p>
        <p className="text-xs text-[#5C3D1E] mt-1.5 leading-snug">{item.reason}</p>
      </div>
    </div>
  );
}

export default function HairstyleGuide({ data }: { data: HairstyleType }) {
  const profileEntries = Object.entries(PROFILE_LABELS);

  return (
    <div className="space-y-6">

      {/* Hair Profile */}
      <div className="bg-white rounded-2xl border border-[#EDE8DF] p-6">
        <h3 className="text-xs font-bold tracking-widest text-[#8B7355] uppercase mb-4">Hair Profile</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {profileEntries.map(([key, label]) => {
            const val = data.profile[key as keyof typeof data.profile];
            return (
              <div key={key} className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-[#EDE8DF]">
                <span className="text-lg shrink-0">{PROFILE_ICONS[key]}</span>
                <div>
                  <p className="text-[10px] font-semibold text-[#8B7355] uppercase tracking-wide">{label}</p>
                  <p className="text-sm font-bold text-[#2C1A0E]">{val}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Best Matches */}
      {(["best", "good", "less_suitable"] as Category[]).map((cat) => {
        const cfg = CATEGORY_CONFIG[cat];
        const items = data[cat];
        return (
          <div key={cat}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{cfg.icon}</span>
              <h3 className="text-sm font-bold tracking-widest text-[#2C1A0E] uppercase">{cfg.label}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {items.map((item) => (
                <StyleCard key={item.rank} item={item} category={cat} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
