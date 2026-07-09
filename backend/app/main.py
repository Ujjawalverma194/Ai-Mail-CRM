import os
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from app.schemas.ai import (
    SpamAnalysisRequest,
    SpamAnalysisResponse,
    SubjectOptimizationRequest,
    SubjectOptimizationResponse,
    EmailGenerationRequest
)
from app.services.ai_service import (
    optimize_subject_line,
    analyze_email_spam,
    stream_email_generation
)

app = FastAPI(
    title="Enterprise AI Mailing CRM - Backend AI Suite",
    version="1.0.0",
    docs_url="/api/v1/docs",
    openapi_url="/api/v1/openapi.json"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For local development. Restrict in production.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/v1/ai/optimize-subject", response_model=SubjectOptimizationResponse)
async def api_optimize_subject(payload: SubjectOptimizationRequest):
    try:
        return optimize_subject_line(payload.subject)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/ai/analyze-spam", response_model=SpamAnalysisResponse)
async def api_analyze_spam(payload: SpamAnalysisRequest):
    try:
        return analyze_email_spam(payload.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/ai/generate-email")
async def api_generate_email(payload: EmailGenerationRequest):
    try:
        def event_generator():
            for chunk in stream_email_generation(payload.prompt, payload.tone, payload.length):
                yield chunk
        return StreamingResponse(event_generator(), media_type="text/event-stream")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "127.0.0.1")
    uvicorn.run("app.main:app", host=host, port=port, reload=True)
