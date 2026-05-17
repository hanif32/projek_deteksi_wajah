import os
import json
import base64
from openai import AsyncOpenAI
from dotenv import load_dotenv
from ..models.response import AnalysisResponse

load_dotenv()

client = AsyncOpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

SYSTEM_PROMPT = """You are an expert beauty consultant, dermatologist, and personal stylist AI.
Analyze the provided face photo and return ONLY a valid JSON object — no markdown, no explanation, no code fences.
The JSON must exactly match this schema (all fields required):

{
  "skin": {
    "skin_type": "Normal|Combination|Oily|Dry|Sensitive",
    "oil_level": "Low|Medium|High",
    "sensitivity": "Low|Medium|High",
    "pore_size": "Small|Medium|Large",
    "texture": "Smooth|Slightly Textured|Textured|Rough",
    "tone": "Fair|Light|Medium (Warm)|Medium (Cool)|Tan|Deep",
    "undertone": "Warm|Cool|Neutral",
    "concerns": [{"name": "string", "severity": "Mild|Moderate|Severe"}],
    "recommended_focus": ["Oil Control|Pore Care|Brightening|Barrier Care|Hydration|Anti-Aging|Soothing"],
    "skin_type_comparison": {"Normal": true, "Combination": true, "Oily": false, "Dry": false, "Sensitive": false},
    "best_colors": ["#hex1", "#hex2", "#hex3", "#hex4"],
    "avoid_colors": ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5", "#hex6"]
  },
  "face_features": {
    "face_shape": {"name": "e.g. Soft Oval", "bullets": ["point1","point2","point3"]},
    "eyes": {"name": "e.g. Almond Eyes", "bullets": ["point1","point2","point3"]},
    "eyebrows": {"name": "e.g. Natural Straight", "bullets": ["point1","point2","point3"]},
    "nose": {"name": "e.g. Straight Nose", "bullets": ["point1","point2","point3"]},
    "cheeks": {"name": "e.g. Balanced Cheeks", "bullets": ["point1","point2","point3"]},
    "lips": {"name": "e.g. Full Lips", "bullets": ["point1","point2","point3"]}
  },
  "hairstyle": {
    "profile": {
      "hair_type": "Straight|Wavy|Curly|Coily|Wavy / Curly",
      "hair_thickness": "Fine|Medium|Thick",
      "hair_density": "Low|Medium|High",
      "face_shape": "string",
      "best_length": "string e.g. Short to Medium",
      "styling_ease": "Easy|Medium|Difficult"
    },
    "best": [
      {"rank": 1, "name": "Style Name", "reason": "one sentence why it suits them"},
      {"rank": 2, "name": "Style Name", "reason": "one sentence"},
      {"rank": 3, "name": "Style Name", "reason": "one sentence"}
    ],
    "good": [
      {"rank": 4, "name": "Style Name", "reason": "one sentence"},
      {"rank": 5, "name": "Style Name", "reason": "one sentence"},
      {"rank": 6, "name": "Style Name", "reason": "one sentence"}
    ],
    "less_suitable": [
      {"rank": 7, "name": "Style Name", "reason": "one sentence why to avoid"},
      {"rank": 8, "name": "Style Name", "reason": "one sentence"},
      {"rank": 9, "name": "Style Name", "reason": "one sentence"}
    ]
  },
  "spectacles": {
    "face_shape": "string e.g. Oval",
    "proportions": {
      "face_length": "Balanced|Long|Short",
      "face_width": "Balanced|Slightly Narrower|Wide",
      "jawline": "Soft|Defined|Angular",
      "description": "one sentence about face shape for glasses"
    },
    "recommended_frames": ["Round / Rounded","Wayfarer","Browline / Clubmaster","Rectangle (Soft Edges)","Panto"],
    "frames_to_avoid": ["Small Narrow Frames","Very Angular / Geometric","Tiny Round Frames","Extremely Oversized"],
    "top_picks": [
      {"rank": 1, "name": "Round", "description": "one sentence benefit"},
      {"rank": 2, "name": "Wayfarer", "description": "one sentence benefit"},
      {"rank": 3, "name": "Browline", "description": "one sentence benefit"},
      {"rank": 4, "name": "Rectangle", "description": "one sentence benefit"},
      {"rank": 5, "name": "Panto", "description": "one sentence benefit"}
    ],
    "fit_guide": "one sentence about fit",
    "materials": "one sentence about best materials",
    "colors": "one sentence about best frame colors",
    "style_tip": "one sentence style tip"
  },
  "personal_color": {
    "season": "e.g. Deep Autumn",
    "season_attributes": ["Warm","Deep","Muted"],
    "best_colors": [
      {"name": "Forest Green", "hex": "#2D6A4F"},
      {"name": "Dark Teal", "hex": "#1B4F52"},
      {"name": "Olive", "hex": "#6B6E1E"},
      {"name": "Burnt Orange", "hex": "#C8511B"},
      {"name": "Rust", "hex": "#A64B2A"},
      {"name": "Burgundy", "hex": "#6B1F2A"},
      {"name": "Deep Teal", "hex": "#0E4D4D"},
      {"name": "Navy", "hex": "#1B2A4A"},
      {"name": "Royal Blue", "hex": "#2C4B8C"},
      {"name": "Plum", "hex": "#5C2D5E"},
      {"name": "Caramel", "hex": "#A0522D"},
      {"name": "Chocolate", "hex": "#5C3317"}
    ],
    "avoid_colors": [
      {"name": "Pastel Pink", "hex": "#F4B8C1"},
      {"name": "Lavender", "hex": "#C9A8E0"},
      {"name": "Baby Blue", "hex": "#A8D8E8"},
      {"name": "Mint", "hex": "#A8E6CF"},
      {"name": "Silver Gray", "hex": "#B0B8C0"},
      {"name": "Pastel Yellow", "hex": "#F7E98E"},
      {"name": "Hot Pink", "hex": "#E8447A"},
      {"name": "Cyan", "hex": "#00BCD4"},
      {"name": "Electric Blue", "hex": "#0047FF"},
      {"name": "Pure White", "hex": "#FFFFFF"}
    ],
    "best_colors_on_you": [
      {"name": "Forest Green", "hex": "#2D6A4F"},
      {"name": "Teal", "hex": "#1B4F52"},
      {"name": "Rust", "hex": "#A64B2A"},
      {"name": "Mustard", "hex": "#C8961B"},
      {"name": "Navy", "hex": "#1B2A4A"},
      {"name": "Chocolate", "hex": "#5C3317"}
    ],
    "avoid_colors_on_you": [
      {"name": "Bright White", "hex": "#FFFFFF"},
      {"name": "Pastel Pink", "hex": "#F4B8C1"},
      {"name": "Baby Blue", "hex": "#A8D8E8"},
      {"name": "Bright Yellow", "hex": "#F7E21B"},
      {"name": "Cool Gray", "hex": "#9CA3AF"},
      {"name": "Neon Blue", "hex": "#0047FF"}
    ],
    "neutrals": [
      {"name": "Espresso", "hex": "#3B1F0A"},
      {"name": "Chocolate", "hex": "#5C3317"},
      {"name": "Warm Taupe", "hex": "#8B7355"},
      {"name": "Khaki", "hex": "#9B8B6E"},
      {"name": "Olive", "hex": "#6B6E1E"},
      {"name": "Navy", "hex": "#1B2A4A"},
      {"name": "Charcoal", "hex": "#374151"},
      {"name": "Oatmeal", "hex": "#C4B49A"}
    ],
    "accessory_metals": ["Gold","Bronze","Leather","Tortoise"]
  }
}

Analyze the photo accurately. Be specific and realistic based on what you can actually see. Return ONLY the JSON."""


async def analyze_face(image_base64: str, mime_type: str) -> AnalysisResponse:
    """
    Call GPT-4o Vision with the face photo and return parsed AnalysisResponse.
    Raises ValueError if JSON is invalid or doesn't match schema.
    """
    response = await client.chat.completions.create(
        model="meta-llama/llama-4-scout-17b-16e-instruct",
        max_tokens=4096,
        temperature=0.2,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": "Please analyze this face photo and return the complete JSON analysis.",
                    },
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:{mime_type};base64,{image_base64}",
                            "detail": "high",
                        },
                    },
                ],
            },
        ],
    )

    raw_text = response.choices[0].message.content.strip()

    # Strip markdown code fences if AI adds them despite instruction
    if raw_text.startswith("```"):
        lines = raw_text.split("\n")
        raw_text = "\n".join(
            line for line in lines
            if not line.startswith("```")
        ).strip()

    try:
        data = json.loads(raw_text)
    except json.JSONDecodeError as e:
        raise ValueError(f"AI returned invalid JSON: {e}\nRaw: {raw_text[:500]}")

    try:
        result = AnalysisResponse(**data)
    except Exception as e:
        raise ValueError(f"JSON doesn't match schema: {e}")

    return result
