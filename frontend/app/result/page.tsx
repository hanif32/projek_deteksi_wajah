"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResponse } from "@/types/analysis";
import SkinAnalysis from "@/components/result/SkinAnalysis";
import FaceFeatures from "@/components/result/FaceFeatures";
import HairstyleGuide from "@/components/result/HairstyleGuide";
import SpectaclesGuide from "@/components/result/SpectaclesGuide";
import PersonalColor from "@/components/result/PersonalColor";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";

const TABS = [
  { id: "skin",     icon: "🧴", label: "Skin Analysis" },
  { id: "features", icon: "👤", label: "Face Features" },
  { id: "hair",     icon: "💇", label: "Hairstyle" },
  { id: "glasses",  icon: "👓", label: "Spectacles" },
  { id: "color",    icon: "🎨", label: "Personal Color" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("skin");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("analysisResult");
      const p   = sessionStorage.getItem("analysisPhoto");
      if (!raw) { router.replace("/"); return; }
      setData(JSON.parse(raw) as AnalysisResponse);
      setPhoto(p);
    } catch {
      setError("Could not load analysis data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleReset = () => {
    sessionStorage.removeItem("analysisResult");
    sessionStorage.removeItem("analysisPhoto");
    router.push("/");
  };

  if (loading) {
    return (
      <main className="min-h-screen px-4 py-10 max-w-4xl mx-auto">
        <LoadingSkeleton />
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-5xl">😕</div>
        <p className="text-[#C0392B] font-semibold text-center">{error ?? "No data found."}</p>
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-[#4A6741] text-white rounded-xl font-semibold hover:bg-[#2D4A27] transition-colors"
        >
          Try Again
        </button>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen pb-20"
      style={{ background: "linear-gradient(160deg,#FAF7F2 0%,#EDE8DF 60%,#F5F0E8 100%)" }}
    >
      {/* ── Top Header ── */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#EDE8DF] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo}
                alt="Your photo"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#D9CFC0] shrink-0"
              />
            )}
            <div>
              <h1 className="font-playfair text-lg font-bold text-[#2C1A0E] leading-tight">
                Your Style Report
              </h1>
              <p className="text-[10px] text-[#8B7355]">AI-Powered Personal Analysis</p>
            </div>
          </div>

          <button
            onClick={handleReset}
            id="analyze-again-btn"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4A6741] text-white text-xs font-semibold hover:bg-[#2D4A27] active:scale-95 transition-all shadow-sm"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Analyze Again
          </button>
        </div>

        {/* ── Tab Navigation ── */}
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto pb-0 scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-all duration-200 shrink-0
                ${activeTab === tab.id
                  ? "border-[#4A6741] text-[#4A6741]"
                  : "border-transparent text-[#8B7355] hover:text-[#2C1A0E] hover:border-[#D9CFC0]"
                }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* ── Content ── */}
      <div className="max-w-5xl mx-auto px-4 pt-8">

        {/* Section title */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-white/70 border border-[#D9CFC0] rounded-full px-3 py-1 text-[10px] font-semibold text-[#5C3D1E] mb-2 shadow-sm uppercase tracking-widest">
            ✦ {TABS.find((t) => t.id === activeTab)?.icon} {TABS.find((t) => t.id === activeTab)?.label}
          </div>
        </div>

        {/* Section content */}
        <div className="transition-all duration-300">
          {activeTab === "skin"     && <SkinAnalysis data={data.skin} />}
          {activeTab === "features" && <FaceFeatures data={data.face_features} photoSrc={photo ?? ""} />}
          {activeTab === "hair"     && <HairstyleGuide data={data.hairstyle} />}
          {activeTab === "glasses"  && <SpectaclesGuide data={data.spectacles} />}
          {activeTab === "color"    && <PersonalColor data={data.personal_color} />}
        </div>

        {/* Privacy footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-[#8B7355] leading-relaxed max-w-md mx-auto">
            🔒 Results are for personal style guidance only — not medical or dermatological advice.
            Your photo was not stored and has been discarded after analysis.
          </p>
        </div>
      </div>
    </main>
  );
}
