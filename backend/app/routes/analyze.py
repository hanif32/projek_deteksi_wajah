import base64
from fastapi import APIRouter, HTTPException
from ..models.response import AnalyzeRequest, AnalysisResponse
from ..services.vision import analyze_face

router = APIRouter()

ALLOWED_MIME = {"image/jpeg", "image/png", "image/webp"}
MAX_BASE64_BYTES = 7 * 1024 * 1024  # ~5MB decoded


@router.post("/api/analyze", response_model=AnalysisResponse)
async def analyze(request: AnalyzeRequest):
    # ── Validate MIME type ────────────────────────────────────────────────
    if request.mime_type not in ALLOWED_MIME:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported image type '{request.mime_type}'. Use JPEG, PNG, or WebP.",
        )

    # ── Validate base64 size ──────────────────────────────────────────────
    if len(request.image) > MAX_BASE64_BYTES:
        raise HTTPException(
            status_code=400,
            detail="Image too large. Maximum 5 MB after compression.",
        )

    # ── Validate it is actually base64 ────────────────────────────────────
    try:
        base64.b64decode(request.image, validate=True)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid base64 image data.")

    # ── Call AI Vision service ────────────────────────────────────────────
    try:
        result = await analyze_face(request.image, request.mime_type)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        import openai
        if isinstance(e, openai.AuthenticationError):
            raise HTTPException(
                status_code=401,
                detail="API key is missing or incorrect. Please check the 'OPENAI_API_KEY' in your 'backend/.env' file."
            )
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

    return result
