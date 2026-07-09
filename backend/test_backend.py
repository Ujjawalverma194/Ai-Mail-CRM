import sys
from fastapi.testclient import TestClient

# Ensure backend directory is in python search path
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}
    print("Health check endpoint: PASSED")

def test_optimize_subject():
    import app.main as main
    original_optimize = main.optimize_subject_line
    try:
        from app.schemas.ai import SubjectOptimizationResponse, SubjectSuggestion
        mock_response = SubjectOptimizationResponse(
            suggestions=[
                SubjectSuggestion(text="🚀 Test subject - Buy now!", score=95, type="Urgency"),
                SubjectSuggestion(text="Quick question...", score=85, type="Curiosity"),
                SubjectSuggestion(text="Exclusive offer!", score=90, type="Exclusive"),
                SubjectSuggestion(text="Updates inside", score=80, type="Informative")
            ]
        )
        main.optimize_subject_line = lambda s: mock_response
        
        response = client.post("/api/v1/ai/optimize-subject", json={"subject": "test email"})
        assert response.status_code == 200
        data = response.json()
        assert "suggestions" in data
        assert len(data["suggestions"]) == 4
        assert data["suggestions"][0]["text"] == "🚀 Test subject - Buy now!"
        print("Optimize subject endpoint: PASSED")
    finally:
        main.optimize_subject_line = original_optimize

def test_analyze_spam():
    import app.main as main
    original_analyze = main.analyze_email_spam
    try:
        from app.schemas.ai import SpamAnalysisResponse, SpamIssue
        mock_response = SpamAnalysisResponse(
            score=90,
            deliverability="Good",
            issues=[SpamIssue(type="success", text="Great structure")]
        )
        main.analyze_email_spam = lambda c: mock_response
        
        response = client.post("/api/v1/ai/analyze-spam", json={"content": "Hello world"})
        assert response.status_code == 200
        data = response.json()
        assert data["score"] == 90
        assert data["deliverability"] == "Good"
        assert len(data["issues"]) == 1
        print("Analyze spam endpoint: PASSED")
    finally:
        main.analyze_email_spam = original_analyze

def test_generate_email():
    import app.main as main
    original_stream = main.stream_email_generation
    try:
        main.stream_email_generation = lambda p, t, l: ["Hello ", "world", "!"]
        
        response = client.post("/api/v1/ai/generate-email", json={"prompt": "hello", "tone": "Friendly", "length": "Short"})
        assert response.status_code == 200
        assert response.headers["content-type"] == "text/event-stream; charset=utf-8"
        content = response.text
        assert "Hello world!" in content
        print("Generate email streaming endpoint: PASSED")
    finally:
        main.stream_email_generation = original_stream

if __name__ == "__main__":
    print("Running backend tests...\n")
    try:
        test_health()
        test_optimize_subject()
        test_analyze_spam()
        test_generate_email()
        print("\nAll backend integration unit tests: PASSED!")
    except AssertionError as e:
        print("\nAssertion Error: Test failed!", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"\nUnexpected error during tests: {e}", file=sys.stderr)
        sys.exit(1)
