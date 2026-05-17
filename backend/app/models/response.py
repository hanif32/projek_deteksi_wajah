from pydantic import BaseModel
from typing import List, Optional


# ─────────────────────────────────────────────
# SECTION 1 — SKIN ANALYSIS
# ─────────────────────────────────────────────

class SkinConcern(BaseModel):
    name: str          # e.g. "Oiliness (T-Zone)"
    severity: str      # "Mild" | "Moderate" | "Severe"


class SkinAnalysis(BaseModel):
    skin_type: str                 # "Normal"|"Combination"|"Oily"|"Dry"|"Sensitive"
    oil_level: str                 # "Low"|"Medium"|"High"
    sensitivity: str               # "Low"|"Medium"|"High"
    pore_size: str                 # "Small"|"Medium"|"Large"
    texture: str                   # "Smooth"|"Slightly Textured"|"Textured"|"Rough"
    tone: str                      # "Fair"|"Light"|"Medium (Warm)"|"Medium (Cool)"|"Tan"|"Deep"
    undertone: str                 # "Warm"|"Cool"|"Neutral"
    concerns: List[SkinConcern]
    recommended_focus: List[str]   # ["Oil Control","Pore Care","Brightening","Barrier Care",…]
    skin_type_comparison: dict     # {"Normal":True,"Combination":True,"Oily":False,"Dry":False,"Sensitive":False}
    best_colors: List[str]         # hex strings e.g. ["#3A5A40","#1B4332"]
    avoid_colors: List[str]        # hex strings


# ─────────────────────────────────────────────
# SECTION 2 — FACE FEATURES
# ─────────────────────────────────────────────

class FeatureDetail(BaseModel):
    name: str           # e.g. "Almond Eyes"
    bullets: List[str]  # 3 bullet points


class FaceFeatures(BaseModel):
    face_shape: FeatureDetail    # name = "Soft Oval", bullets = ["Slightly longer…", …]
    eyes: FeatureDetail
    eyebrows: FeatureDetail
    nose: FeatureDetail
    cheeks: FeatureDetail
    lips: FeatureDetail


# ─────────────────────────────────────────────
# SECTION 3 — HAIRSTYLE ANALYSIS
# ─────────────────────────────────────────────

class HairstyleOption(BaseModel):
    rank: int           # 1–9
    name: str           # e.g. "Textured Crop"
    reason: str         # short 1-sentence reason


class HairProfile(BaseModel):
    hair_type: str        # "Straight"|"Wavy"|"Curly"|"Coily"|"Wavy / Curly"
    hair_thickness: str   # "Fine"|"Medium"|"Thick"
    hair_density: str     # "Low"|"Medium"|"High"
    face_shape: str
    best_length: str      # e.g. "Short to Medium"
    styling_ease: str     # "Easy"|"Medium"|"Difficult"


class HairstyleAnalysis(BaseModel):
    profile: HairProfile
    best: List[HairstyleOption]       # exactly 3
    good: List[HairstyleOption]       # exactly 3
    less_suitable: List[HairstyleOption]  # exactly 3


# ─────────────────────────────────────────────
# SECTION 4 — SPECTACLES GUIDE
# ─────────────────────────────────────────────

class FaceProportions(BaseModel):
    face_length: str     # "Balanced"|"Long"|"Short"
    face_width: str      # "Balanced"|"Slightly Narrower"|"Wide"
    jawline: str         # "Soft"|"Defined"|"Angular"
    description: str     # 1 sentence describing face shape for glasses


class FramePick(BaseModel):
    rank: int
    name: str            # e.g. "Round"
    description: str     # 1 sentence


class SpectaclesGuide(BaseModel):
    face_shape: str
    proportions: FaceProportions
    recommended_frames: List[str]    # ["Round / Rounded","Wayfarer","Browline / Clubmaster",…]
    frames_to_avoid: List[str]       # ["Small Narrow Frames","Very Angular / Geometric",…]
    top_picks: List[FramePick]       # exactly 5
    fit_guide: str
    materials: str
    colors: str
    style_tip: str


# ─────────────────────────────────────────────
# SECTION 5 — PERSONAL COLOR ANALYSIS
# ─────────────────────────────────────────────

class ColorSwatch(BaseModel):
    name: str   # e.g. "Forest Green"
    hex: str    # e.g. "#2D6A4F"


class PersonalColorAnalysis(BaseModel):
    season: str                          # e.g. "Deep Autumn"
    season_attributes: List[str]         # ["Warm","Deep","Muted"]
    best_colors: List[ColorSwatch]       # 12 swatches
    avoid_colors: List[ColorSwatch]      # 10 swatches
    best_colors_on_you: List[ColorSwatch]  # 6 named colors for "clothing demo"
    avoid_colors_on_you: List[ColorSwatch] # 6 named colors to avoid
    neutrals: List[ColorSwatch]          # 8 neutral swatches
    accessory_metals: List[str]          # ["Gold","Bronze","Leather","Tortoise"]


# ─────────────────────────────────────────────
# ROOT RESPONSE MODEL
# ─────────────────────────────────────────────

class AnalysisResponse(BaseModel):
    skin: SkinAnalysis
    face_features: FaceFeatures
    hairstyle: HairstyleAnalysis
    spectacles: SpectaclesGuide
    personal_color: PersonalColorAnalysis


# ─────────────────────────────────────────────
# REQUEST MODEL
# ─────────────────────────────────────────────

class AnalyzeRequest(BaseModel):
    image: str       # base64-encoded image data (no data URI prefix)
    mime_type: str   # "image/jpeg" | "image/png"
