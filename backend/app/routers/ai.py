from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse

from app.schemas.ai import (
    SpamAnalysisRequest,
    SpamAnalysisResponse,
    SubjectOptimizationRequest,
    SubjectOptimizationResponse,
    EmailGenerationRequest,
)
from app.services.ai_service import optimize_subject_line, analyze_email_spam, stream_email_generation


router = APIRouter(prefix="/ai", tags=["AI"])


@router.post("/optimize-subject", response_model=SubjectOptimizationResponse)
def api_optimize_subject(payload: SubjectOptimizationRequest):
    try:
        return optimize_subject_line(payload.subject)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@router.post("/analyze-spam", response_model=SpamAnalysisResponse)
def api_analyze_spam(payload: SpamAnalysisRequest):
    try:
        return analyze_email_spam(payload.content)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@router.post("/generate-email")
def api_generate_email(payload: EmailGenerationRequest):
    try:
        def event_generator():
            for chunk in stream_email_generation(payload.prompt, payload.tone, payload.length):
                yield chunk

        return StreamingResponse(event_generator(), media_type="text/event-stream")
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
