import asyncio
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, field_validator
from app.services.ai_service import analyze_log
from app.limiter import limiter

router = APIRouter()

class AnalyzeRequest(BaseModel):
    log_text: str
    source: str = "paste"

    @field_validator("log_text")
    @classmethod
    def non_empty(cls, v):
        stripped = v.strip()
        if not stripped:
            raise ValueError("log_text is required")
        return stripped

@router.post("/analyze")
@limiter.limit("20/minute")
async def analyze(request: Request, req: AnalyzeRequest):
    try:
        result = await asyncio.to_thread(analyze_log, req.log_text, req.source)
        return result
    except Exception:
        raise HTTPException(status_code=500, detail="Analysis failed. Please try again.")

@router.get("/health")
async def health():
    return {"status": "ok"}
