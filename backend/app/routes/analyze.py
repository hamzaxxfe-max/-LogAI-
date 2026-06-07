from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import analyze_log

router = APIRouter()

class AnalyzeRequest(BaseModel):
    log_text: str
    source: str = "paste"

@router.post("/analyze")
async def analyze(req: AnalyzeRequest):
    if not req.log_text.strip():
        raise HTTPException(status_code=400, detail="log_text is required")
    result = analyze_log(req.log_text, req.source)
    return result
