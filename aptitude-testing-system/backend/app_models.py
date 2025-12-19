"""Data models for the cognitive testing system."""

from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime
import uuid


class OptionData(BaseModel):
    """Represents option text for a question."""
    A: str
    B: str
    C: str
    D: str


class Question(BaseModel):
    """Represents a single test question."""
    id: str = Field(..., description="Question ID like Q001-001")
    difficulty: int = Field(..., ge=1, le=10, description="Difficulty level 1-10")
    category: Literal["numerical_reasoning", "logical_reasoning", "abstract_reasoning", "attention_to_detail"]
    question: str
    options: List[str] = Field(default=["A", "B", "C", "D"])
    option_text: OptionData
    answer: Literal["A", "B", "C", "D"]
    explanation: Optional[str] = None


class Test(BaseModel):
    """Represents a complete test with 10 questions."""
    id: str = Field(..., description="Test ID like T001")
    difficulty: int = Field(..., ge=1, le=10)
    questions: List[Question]
    total_questions: int = 10
    time_limit_seconds: int = 900  # 15 minutes


class QuestionAnswer(BaseModel):
    """Represents a candidate's answer to a question."""
    question_id: str
    answer: Literal["A", "B", "C", "D"]
    time_spent_seconds: int = 0


class TestResult(BaseModel):
    """Result of a single question."""
    question_id: str
    answer: Literal["A", "B", "C", "D"]
    correct: bool
    time_spent_seconds: int = 0


class TestSession(BaseModel):
    """Complete test session record."""
    session_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    candidate_name: str
    test_id: str
    difficulty: int
    started_at: datetime
    completed_at: Optional[datetime] = None
    duration_seconds: Optional[int] = None
    score: Optional[float] = None  # 0-100
    total_questions: int
    correct_answers: Optional[int] = None
    results: List[TestResult] = []


class StartTestRequest(BaseModel):
    """Request to start a new test."""
    candidate_name: str
    test_id: str


class SubmitTestRequest(BaseModel):
    """Request to submit test answers."""
    session_id: str
    answers: List[QuestionAnswer]


class AnalyticsSummary(BaseModel):
    """Summary analytics for a candidate."""
    total_tests: int
    average_score: float
    best_score: float
    worst_score: float
    tests_by_difficulty: dict  # {difficulty: {count, avg_score}}
    performance_by_category: dict  # {category: {correct, total, percentage}}


class CategoryPerformance(BaseModel):
    """Performance metrics per category."""
    category: str
    correct_answers: int
    total_questions: int
    percentage: float
    average_time_seconds: float
