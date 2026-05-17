"use client";

import { FaceFeatures as FaceFeaturesType } from "@/types/analysis";

const FEATURE_ICONS: Record<string, string> = {
  face_shape: "◯", eyes: "👁️", eyebrows: "〰️", nose: "👃", cheeks: "🫦", lips: "💋",
};

const FEATURE_LABELS: Record<string, string> = {
  face_shape: "FACE SHAPE", eyes: "EYES", eyebrows: "EYEBROWS",
  nose: "NOSE", cheeks: "CHEEKS", lips: "LIPS",
};

const POSITION_CLASSES: Record<string, string> = {
  face_shape: "left",
  eyebrows: "left",
  cheeks: "left",
  eyes: "right",
  nose: "right",
  lips: "right",
};

export default function FaceFeatures({ data, photoSrc }: { data: FaceFeaturesType; photoSrc: string }) {
  const features = [
    { key: "face_shape", detail: data.face_shape },
    { key: "eyes", detail: data.eyes },
    { key: "eyebrows", detail: data.eyebrows },
    { key: "nose", detail: data.nose },
    { key: "cheeks", detail: data.cheeks },
    { key: "lips", detail: data.lips },
  ];

  const leftFeatures = features.filter((f) => POSITION_CLASSES[f.key] === "left");
  const rightFeatures = features.filter((f) => POSITION_CLASSES[f.key] === "right");

  const FeatureCard = ({ f }: { f: typeof features[0] }) => (
    <div className="bg-white rounded-2xl border border-[#EDE8DF] p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-[#F5F0E8] flex items-center justify-center text-sm">
          {FEATURE_ICONS[f.key]}
        </div>
        <div>
          <p className="text-[9px] font-bold tracking-widest text-[#8B7355] uppercase">{FEATURE_LABELS[f.key]}</p>
          <p className="text-sm font-bold text-[#4A6741] leading-tight">{f.detail.name}</p>
        </div>
      </div>
      <ul className="space-y-1 mt-2">
        {f.detail.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-1.5 text-xs text-[#5C3D1E] leading-snug">
            <span className="text-[#B8860B] mt-0.5 shrink-0">•</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs text-[#8B7355] font-medium">Detailed analysis of your unique facial structure and features</p>
      </div>

      {/* Desktop: 3-column layout with photo center */}
      <div className="hidden md:grid md:grid-cols-[1fr_200px_1fr] gap-4 items-center">
        {/* Left cards */}
        <div className="space-y-3">
          {leftFeatures.map((f) => <FeatureCard key={f.key} f={f} />)}
        </div>

        {/* Center photo */}
        <div className="flex flex-col items-center">
          <div className="rounded-2xl overflow-hidden border-4 border-[#EDE8DF] shadow-xl w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} alt="Your photo" className="w-full object-cover" style={{ aspectRatio: "3/4" }} />
          </div>
        </div>

        {/* Right cards */}
        <div className="space-y-3">
          {rightFeatures.map((f) => <FeatureCard key={f.key} f={f} />)}
        </div>
      </div>

      {/* Mobile: photo then cards in 2 cols */}
      <div className="md:hidden space-y-4">
        <div className="rounded-2xl overflow-hidden border-4 border-[#EDE8DF] shadow-xl max-w-xs mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="Your photo" className="w-full object-cover" style={{ aspectRatio: "3/4" }} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f) => <FeatureCard key={f.key} f={f} />)}
        </div>
      </div>
    </div>
  );
}
