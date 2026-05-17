// ─────────────────────────────────────────────────────────────
// TypeScript interfaces mirroring backend Pydantic models exactly
// ─────────────────────────────────────────────────────────────

// SECTION 1 — SKIN ANALYSIS
export interface SkinConcern {
  name: string;
  severity: "Mild" | "Moderate" | "Severe";
}

export interface SkinAnalysis {
  skin_type: "Normal" | "Combination" | "Oily" | "Dry" | "Sensitive";
  oil_level: "Low" | "Medium" | "High";
  sensitivity: "Low" | "Medium" | "High";
  pore_size: "Small" | "Medium" | "Large";
  texture: "Smooth" | "Slightly Textured" | "Textured" | "Rough";
  tone: string;
  undertone: "Warm" | "Cool" | "Neutral";
  concerns: SkinConcern[];
  recommended_focus: string[];
  skin_type_comparison: Record<string, boolean>;
  best_colors: string[];
  avoid_colors: string[];
}

// SECTION 2 — FACE FEATURES
export interface FeatureDetail {
  name: string;
  bullets: string[];
}

export interface FaceFeatures {
  face_shape: FeatureDetail;
  eyes: FeatureDetail;
  eyebrows: FeatureDetail;
  nose: FeatureDetail;
  cheeks: FeatureDetail;
  lips: FeatureDetail;
}

// SECTION 3 — HAIRSTYLE ANALYSIS
export interface HairstyleOption {
  rank: number;
  name: string;
  reason: string;
}

export interface HairProfile {
  hair_type: string;
  hair_thickness: "Fine" | "Medium" | "Thick";
  hair_density: "Low" | "Medium" | "High";
  face_shape: string;
  best_length: string;
  styling_ease: "Easy" | "Medium" | "Difficult";
}

export interface HairstyleAnalysis {
  profile: HairProfile;
  best: HairstyleOption[];
  good: HairstyleOption[];
  less_suitable: HairstyleOption[];
}

// SECTION 4 — SPECTACLES GUIDE
export interface FaceProportions {
  face_length: string;
  face_width: string;
  jawline: string;
  description: string;
}

export interface FramePick {
  rank: number;
  name: string;
  description: string;
}

export interface SpectaclesGuide {
  face_shape: string;
  proportions: FaceProportions;
  recommended_frames: string[];
  frames_to_avoid: string[];
  top_picks: FramePick[];
  fit_guide: string;
  materials: string;
  colors: string;
  style_tip: string;
}

// SECTION 5 — PERSONAL COLOR ANALYSIS
export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface PersonalColorAnalysis {
  season: string;
  season_attributes: string[];
  best_colors: ColorSwatch[];
  avoid_colors: ColorSwatch[];
  best_colors_on_you: ColorSwatch[];
  avoid_colors_on_you: ColorSwatch[];
  neutrals: ColorSwatch[];
  accessory_metals: string[];
}

// ROOT
export interface AnalysisResponse {
  skin: SkinAnalysis;
  face_features: FaceFeatures;
  hairstyle: HairstyleAnalysis;
  spectacles: SpectaclesGuide;
  personal_color: PersonalColorAnalysis;
}
