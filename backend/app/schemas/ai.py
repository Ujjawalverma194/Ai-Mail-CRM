from pydantic import BaseModel, Field
from typing import List, Literal

# --- Spam Analyzer Schemas ---
class SpamAnalysisRequest(BaseModel):
    content: str = Field(..., description="The plain text or HTML content of the email to analyze")

class SpamIssue(BaseModel):
    type: Literal["success", "warning", "danger"] = Field(..., description="The severity category of the issue")
    text: str = Field(..., description="A description of the issue or positive check")

class SpamAnalysisResponse(BaseModel):
    score: int = Field(..., ge=0, le=100, description="The overall safety score (0-100) where higher is better")
    deliverability: str = Field(..., description="Deliverability assessment (e.g. Good, Fair, Poor)")
    issues: List[SpamIssue] = Field(default=[], description="List of detected deliverability and safety issues")

# --- Subject Optimizer Schemas ---
class SubjectOptimizationRequest(BaseModel):
    subject: str = Field(..., description="The baseline topic or current subject line of the email")

class SubjectSuggestion(BaseModel):
    text: str = Field(..., description="The generated subject line suggestion")
    score: int = Field(..., ge=0, le=100, description="The predicted open rate percentage")
    type: Literal["Urgency", "Curiosity", "Exclusive", "Informative"] = Field(..., description="The marketing angle/hook type")

class SubjectOptimizationResponse(BaseModel):
    suggestions: List[SubjectSuggestion] = Field(..., description="List of optimized subject line suggestions")

# --- Email Generator Schemas ---
class EmailGenerationRequest(BaseModel):
    prompt: str = Field(..., description="The prompt describing what the email should be about")
    tone: str = Field("Professional", description="The tone of the email (e.g. Professional, Casual, Friendly, Persuasive)")
    length: str = Field("Medium", description="The approximate length of the email (Short, Medium, Long)")
