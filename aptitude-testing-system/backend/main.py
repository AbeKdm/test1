"""FastAPI backend for cognitive aptitude testing system."""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from datetime import datetime
import uuid
import json

from app_models import (
    Test, Question, TestSession, StartTestRequest, SubmitTestRequest,
    QuestionAnswer, TestResult, AnalyticsSummary, OptionData
)
from json_store import store

# Initialize FastAPI app
app = FastAPI(
    title="Cognitive Aptitude Testing System",
    description="API for administering and tracking cognitive tests",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for your frontend domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ========================
# Test Management Endpoints
# ========================

@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.get("/api/tests", response_model=List[Test])
async def list_tests(difficulty: Optional[int] = Query(None, ge=1, le=10)):
    """
    List all available tests, optionally filtered by difficulty.

    Args:
        difficulty: Optional difficulty level (1-10)

    Returns:
        List of Test objects
    """
    questions = store.load_questions()

    if difficulty:
        questions = [q for q in questions if q.get("difficulty") == difficulty]

    # Group questions by test
    tests_dict = {}
    categories = ["numerical_reasoning", "logical_reasoning", "abstract_reasoning", "attention_to_detail"]

    for diff_level in range(1, 11):
        if difficulty and difficulty != diff_level:
            continue

        # Get 5 tests per difficulty level
        for test_num in range(1, 6):
            test_id = f"T{diff_level:02d}{test_num}"
            test_questions = store.get_questions_by_difficulty(diff_level)

            # Ensure we have questions from different categories
            selected = []
            for category in categories:
                cat_questions = [q for q in test_questions if q.get("category") == category]
                if cat_questions:
                    selected.append(cat_questions[0])

            # Fill remaining with any available questions
            if len(selected) < 10:
                remaining = [q for q in test_questions if q not in selected]
                selected.extend(remaining[:(10 - len(selected))])

            if len(selected) >= 10:
                tests_dict[test_id] = {
                    "id": test_id,
                    "difficulty": diff_level,
                    "questions": selected[:10],
                    "total_questions": 10,
                    "time_limit_seconds": 900
                }

    return list(tests_dict.values())


@app.get("/api/tests/{test_id}", response_model=Test)
async def get_test(test_id: str):
    """
    Get a specific test by ID.

    Args:
        test_id: Test ID (e.g., T0101)

    Returns:
        Test object with all questions
    """
    questions = store.load_questions()

    # Parse test_id: T + difficulty (2 digits) + test_number (1 digit)
    # e.g., T0101 -> difficulty 1, test 1
    try:
        difficulty = int(test_id[1:3])
        test_num = int(test_id[3])
    except (ValueError, IndexError):
        raise HTTPException(status_code=400, detail="Invalid test ID format")

    test_questions = store.get_questions_by_difficulty(difficulty)
    categories = ["numerical_reasoning", "logical_reasoning", "abstract_reasoning", "attention_to_detail"]

    # Build balanced test
    selected = []
    for category in categories:
        cat_questions = [q for q in test_questions if q.get("category") == category]
        if cat_questions:
            selected.append(cat_questions[0])

    if len(selected) < 10:
        remaining = [q for q in test_questions if q not in selected]
        selected.extend(remaining[:(10 - len(selected))])

    if len(selected) < 10:
        raise HTTPException(status_code=404, detail=f"Test {test_id} not found")

    return Test(
        id=test_id,
        difficulty=difficulty,
        questions=selected[:10],
        total_questions=10,
        time_limit_seconds=900
    )


# ========================
# Test Session Endpoints
# ========================

@app.post("/api/sessions")
async def start_test_session(request: StartTestRequest):
    """
    Start a new test session for a candidate.

    Args:
        request: StartTestRequest with candidate_name and test_id

    Returns:
        Session info with session_id
    """
    # Validate test exists
    questions = store.load_questions()
    if not questions:
        raise HTTPException(status_code=500, detail="No questions available")

    # Get the test
    test = await get_test(request.test_id)

    # Create session
    session = TestSession(
        session_id=str(uuid.uuid4()),
        candidate_name=request.candidate_name,
        test_id=request.test_id,
        difficulty=test.difficulty,
        started_at=datetime.utcnow(),
        total_questions=len(test.questions)
    )

    return {
        "session_id": session.session_id,
        "candidate_name": session.candidate_name,
        "test_id": session.test_id,
        "difficulty": session.difficulty,
        "total_questions": session.total_questions,
        "started_at": session.started_at.isoformat(),
        "test": test.model_dump()
    }


@app.post("/api/sessions/{session_id}/submit")
async def submit_test(session_id: str, request: SubmitTestRequest):
    """
    Submit test answers and calculate results.

    Args:
        session_id: Session ID
        request: SubmitTestRequest with answers list

    Returns:
        Session result with score
    """
    # Get the corresponding test session
    # For now, we'll create a session record from the submission
    test_id = request.answers[0].question_id.split('-')[0] if request.answers else None

    # Load questions to check answers
    questions = store.load_questions()
    questions_by_id = {q["id"]: q for q in questions}

    # Calculate results
    results = []
    correct_count = 0

    for answer in request.answers:
        question = questions_by_id.get(answer.question_id)
        is_correct = question and question["answer"] == answer.answer

        if is_correct:
            correct_count += 1

        results.append(TestResult(
            question_id=answer.question_id,
            answer=answer.answer,
            correct=is_correct,
            time_spent_seconds=answer.time_spent_seconds
        ))

    # Calculate score
    total_questions = len(results)
    score = (correct_count / total_questions * 100) if total_questions > 0 else 0

    # Create session record
    session = {
        "session_id": session_id,
        "candidate_name": request.answers[0].question_id if request.answers else "Unknown",
        "test_id": f"T{len(results):02d}",
        "difficulty": 1,
        "started_at": datetime.utcnow().isoformat(),
        "completed_at": datetime.utcnow().isoformat(),
        "duration_seconds": sum(a.time_spent_seconds for a in request.answers),
        "score": round(score, 2),
        "total_questions": total_questions,
        "correct_answers": correct_count,
        "results": [r.model_dump() for r in results]
    }

    # Save session
    # Note: In a real app, we'd retrieve the actual candidate name from session context
    # For now, use a placeholder
    candidate_name = getattr(request, "candidate_name", "candidate")
    session["candidate_name"] = candidate_name

    store.save_session(session)

    return {
        "session_id": session_id,
        "score": round(score, 2),
        "total_questions": total_questions,
        "correct_answers": correct_count,
        "accuracy_percentage": round(score, 2),
        "results": [r.model_dump() for r in results]
    }


@app.get("/api/sessions/{session_id}")
async def get_session(session_id: str):
    """
    Get a specific test session result.

    Args:
        session_id: Session ID

    Returns:
        Session details with results
    """
    # This would require tracking candidate name somewhere
    # For now, return error as we need more context
    raise HTTPException(
        status_code=501,
        detail="Session lookup requires candidate context"
    )


@app.get("/api/sessions")
async def list_sessions(candidate_name: str):
    """
    List all test sessions for a candidate.

    Args:
        candidate_name: Candidate's name

    Returns:
        List of sessions
    """
    sessions = store.get_candidate_sessions(candidate_name)

    return {
        "candidate_name": candidate_name,
        "total_tests": len(sessions),
        "sessions": sessions
    }


# ========================
# Analytics Endpoints
# ========================

@app.get("/api/analytics/summary")
async def get_analytics_summary(candidate_name: str):
    """
    Get summary analytics for a candidate.

    Args:
        candidate_name: Candidate's name

    Returns:
        AnalyticsSummary with overall stats
    """
    analytics = store.get_candidate_analytics(candidate_name)
    return analytics


@app.get("/api/analytics/by-category")
async def get_category_analytics(candidate_name: str):
    """
    Get analytics broken down by question category.

    Args:
        candidate_name: Candidate's name

    Returns:
        Performance by category
    """
    analytics = store.get_candidate_analytics(candidate_name)
    return analytics.get("performance_by_category", {})


@app.get("/api/analytics/by-difficulty")
async def get_difficulty_analytics(candidate_name: str):
    """
    Get analytics broken down by difficulty level.

    Args:
        candidate_name: Candidate's name

    Returns:
        Performance by difficulty
    """
    analytics = store.get_candidate_analytics(candidate_name)
    return analytics.get("tests_by_difficulty", {})


# ========================
# Admin Endpoints
# ========================

@app.post("/api/admin/questions/generate")
async def generate_questions():
    """
    Generate sample questions (for development/testing).
    In production, this would call an LLM API.
    """
    # This would be called to generate all 50 questions
    # For now, return instructions
    return {
        "status": "Call the generate_questions.py script to populate the database",
        "script": "./scripts/generate_questions.py"
    }


@app.get("/api/admin/questions")
async def list_all_questions():
    """
    List all questions in the bank (admin endpoint).
    """
    questions = store.load_questions()
    return {
        "total_questions": len(questions),
        "questions": questions
    }


@app.get("/api/admin/stats")
async def get_admin_stats():
    """
    Get administrative statistics.
    """
    questions = store.load_questions()
    candidates = store.get_all_candidates()

    questions_by_difficulty = {}
    questions_by_category = {}

    for q in questions:
        diff = q.get("difficulty")
        cat = q.get("category")

        questions_by_difficulty[diff] = questions_by_difficulty.get(diff, 0) + 1
        questions_by_category[cat] = questions_by_category.get(cat, 0) + 1

    return {
        "total_questions": len(questions),
        "total_candidates": len(candidates),
        "questions_by_difficulty": questions_by_difficulty,
        "questions_by_category": questions_by_category,
        "candidates": candidates
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
