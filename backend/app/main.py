from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes.analyze import router

app = FastAPI(
    title="Face & Style Analysis API",
    description="AI-powered personal style and skin analysis using GPT-4o Vision",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
async def health():
    return {"status": "ok", "service": "Face & Style Analysis API"}
