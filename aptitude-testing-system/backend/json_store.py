"""JSON file-based storage service."""

import json
import os
from pathlib import Path
from datetime import datetime
from typing import List, Optional, Dict, Any
from app_models import Test, TestSession, Question


class JSONStore:
    """Handles JSON file persistence for tests and results."""

    def __init__(self, data_dir: str = "data"):
        """Initialize storage with base directory."""
        self.data_dir = Path(data_dir)
        self.questions_file = self.data_dir / "questions.json"
        self.sessions_dir = self.data_dir / "sessions"

        # Create directories if they don't exist
        self.data_dir.mkdir(exist_ok=True)
        self.sessions_dir.mkdir(exist_ok=True)

        # Initialize empty questions file if needed
        if not self.questions_file.exists():
            self._write_json(self.questions_file, [])

    def _read_json(self, filepath: Path) -> Any:
        """Read JSON file safely."""
        if not filepath.exists():
            return None
        try:
            with open(filepath, 'r') as f:
                return json.load(f)
        except json.JSONDecodeError:
            return None

    def _write_json(self, filepath: Path, data: Any) -> bool:
        """Write JSON file safely."""
        try:
            filepath.parent.mkdir(parents=True, exist_ok=True)
            with open(filepath, 'w') as f:
                json.dump(data, f, indent=2, default=str)
            return True
        except Exception as e:
            print(f"Error writing to {filepath}: {e}")
            return False

    # Question Bank Methods
    def save_questions(self, questions: List[Dict]) -> bool:
        """Save all questions to file."""
        return self._write_json(self.questions_file, questions)

    def load_questions(self) -> List[Dict]:
        """Load all questions from file."""
        data = self._read_json(self.questions_file)
        return data if data else []

    def add_question(self, question: Dict) -> bool:
        """Add a single question to the bank."""
        questions = self.load_questions()
        # Check for duplicates
        if any(q["id"] == question["id"] for q in questions):
            return False
        questions.append(question)
        return self.save_questions(questions)

    def get_questions_by_difficulty(self, difficulty: int) -> List[Dict]:
        """Get all questions for a specific difficulty level."""
        questions = self.load_questions()
        return [q for q in questions if q.get("difficulty") == difficulty]

    def get_questions_by_category(self, category: str) -> List[Dict]:
        """Get all questions for a specific category."""
        questions = self.load_questions()
        return [q for q in questions if q.get("category") == category]

    def build_test(self, test_id: str, difficulty: int, questions_list: List[Dict]) -> Dict:
        """Build a test object from questions."""
        return {
            "id": test_id,
            "difficulty": difficulty,
            "questions": questions_list,
            "total_questions": len(questions_list),
            "time_limit_seconds": 900
        }

    # Session Methods
    def save_session(self, session: Dict) -> bool:
        """Save a test session result."""
        session_id = session.get("session_id")
        if not session_id:
            return False

        # Create candidate directory
        candidate_dir = self.sessions_dir / session.get("candidate_name", "unknown")
        candidate_dir.mkdir(exist_ok=True)

        session_file = candidate_dir / f"{session_id}.json"
        return self._write_json(session_file, session)

    def load_session(self, candidate_name: str, session_id: str) -> Optional[Dict]:
        """Load a specific session."""
        session_file = self.sessions_dir / candidate_name / f"{session_id}.json"
        return self._read_json(session_file)

    def get_candidate_sessions(self, candidate_name: str) -> List[Dict]:
        """Get all sessions for a candidate."""
        candidate_dir = self.sessions_dir / candidate_name
        if not candidate_dir.exists():
            return []

        sessions = []
        for session_file in candidate_dir.glob("*.json"):
            session = self._read_json(session_file)
            if session:
                sessions.append(session)

        # Sort by start time descending
        return sorted(
            sessions,
            key=lambda x: x.get("started_at", ""),
            reverse=True
        )

    def get_all_candidates(self) -> List[str]:
        """Get list of all candidates who have taken tests."""
        if not self.sessions_dir.exists():
            return []
        return [d.name for d in self.sessions_dir.iterdir() if d.is_dir()]

    # Statistics
    def calculate_session_stats(self, session: Dict) -> Dict:
        """Calculate statistics for a session."""
        results = session.get("results", [])
        correct = sum(1 for r in results if r.get("correct", False))
        total = len(results)
        score = (correct / total * 100) if total > 0 else 0

        return {
            "total_questions": total,
            "correct_answers": correct,
            "incorrect_answers": total - correct,
            "score": round(score, 2),
            "accuracy_percentage": round(score, 2)
        }

    def get_candidate_analytics(self, candidate_name: str) -> Dict:
        """Get comprehensive analytics for a candidate."""
        sessions = self.get_candidate_sessions(candidate_name)

        if not sessions:
            return {
                "total_tests": 0,
                "average_score": 0,
                "best_score": 0,
                "worst_score": 0
            }

        scores = []
        category_stats = {}
        difficulty_stats = {}

        for session in sessions:
            # Calculate score
            results = session.get("results", [])
            correct = sum(1 for r in results if r.get("correct", False))
            total = len(results)
            score = (correct / total * 100) if total > 0 else 0
            scores.append(score)

            # Track by difficulty
            difficulty = session.get("difficulty")
            if difficulty not in difficulty_stats:
                difficulty_stats[difficulty] = {"count": 0, "scores": []}
            difficulty_stats[difficulty]["count"] += 1
            difficulty_stats[difficulty]["scores"].append(score)

            # Track by category (if available in question metadata)
            for result in results:
                qid = result.get("question_id")
                # Find question to get category
                questions = self.load_questions()
                q = next((q for q in questions if q["id"] == qid), None)
                if q:
                    category = q.get("category", "unknown")
                    if category not in category_stats:
                        category_stats[category] = {"correct": 0, "total": 0}
                    category_stats[category]["total"] += 1
                    if result.get("correct"):
                        category_stats[category]["correct"] += 1

        # Calculate averages
        avg_score = sum(scores) / len(scores) if scores else 0

        # Process category stats
        for cat in category_stats:
            total = category_stats[cat]["total"]
            correct = category_stats[cat]["correct"]
            category_stats[cat]["percentage"] = (correct / total * 100) if total > 0 else 0

        # Process difficulty stats
        for diff in difficulty_stats:
            difficulty_stats[diff]["average_score"] = (
                sum(difficulty_stats[diff]["scores"]) / len(difficulty_stats[diff]["scores"])
            )
            difficulty_stats[diff]["scores"] = []  # Remove raw scores for cleaner output

        return {
            "total_tests": len(sessions),
            "average_score": round(avg_score, 2),
            "best_score": round(max(scores)) if scores else 0,
            "worst_score": round(min(scores)) if scores else 0,
            "tests_by_difficulty": difficulty_stats,
            "performance_by_category": category_stats
        }


# Global store instance
store = JSONStore(data_dir="./data")
