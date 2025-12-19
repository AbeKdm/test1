# Cognitive Aptitude Testing System - Architecture

## System Overview

A full-stack application for administering timed cognitive aptitude tests with real-time tracking, analytics, and result review.

## Architecture Layers

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                        │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ Test Runner  │ │   Timer      │ │  Results     │        │
│  │   & UI       │ │   Manager    │ │  & Analytics │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
└────────────────┬─────────────────────────────────────────────┘
                 │ REST API
┌────────────────▼─────────────────────────────────────────────┐
│                   Backend (FastAPI)                          │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ Test Service │ │ Results Mgmt  │ │ Question     │        │
│  │              │ │               │ │ Bank Service │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
└────────────────┬─────────────────────────────────────────────┘
                 │
┌────────────────▼─────────────────────────────────────────────┐
│            Data Persistence Layer                            │
│  ┌──────────────────┐ ┌──────────────────┐                  │
│  │ JSON File Store  │ │ Question Bank    │                  │
│  │ (Results)        │ │ (50 tests)       │                  │
│  └──────────────────┘ └──────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

## Data Models

### Test Structure (50 total)
- **10 Difficulty Levels**: 1 (easiest) to 10 (hardest)
- **5 Tests per Level**: 5 × 10 = 50 tests
- **Mix of Categories**:
  - Numerical Reasoning (25%)
  - Logical Reasoning (25%)
  - Abstract Reasoning (25%)
  - Attention to Detail (25%)

### Question Model
```json
{
  "id": "Q001-001",
  "difficulty": 1,
  "category": "numerical_reasoning",
  "question": "What is 15 + 27?",
  "options": ["A", "B", "C", "D"],
  "option_text": {
    "A": "42",
    "B": "41",
    "C": "43",
    "D": "40"
  },
  "answer": "A",
  "explanation": "15 + 27 = 42"
}
```

### Test Session Result Model
```json
{
  "session_id": "uuid",
  "candidate_name": "John Doe",
  "test_id": "T001",
  "difficulty": 1,
  "started_at": "2025-12-19T10:30:00Z",
  "completed_at": "2025-12-19T10:45:00Z",
  "duration_seconds": 900,
  "score": 85,
  "total_questions": 10,
  "correct_answers": 8,
  "results": [
    {
      "question_id": "Q001-001",
      "answer": "A",
      "correct": true,
      "time_spent_seconds": 45
    }
  ]
}
```

## API Endpoints

### Tests
- `GET /api/tests` - List all available tests
- `GET /api/tests/{test_id}` - Get specific test
- `GET /api/tests?difficulty={level}` - Filter by difficulty

### Test Sessions
- `POST /api/sessions` - Start new test session
- `POST /api/sessions/{session_id}/submit` - Submit answers
- `GET /api/sessions/{session_id}` - Get session details
- `GET /api/sessions` - List all sessions for candidate

### Analytics
- `GET /api/analytics/summary` - Overall stats
- `GET /api/analytics/by-category` - Performance by category
- `GET /api/analytics/by-difficulty` - Performance by difficulty

### Admin (Optional)
- `POST /api/admin/questions` - Add question
- `PUT /api/admin/questions/{q_id}` - Update question
- `DELETE /api/admin/questions/{q_id}` - Delete question

## Backend Stack
- **Framework**: FastAPI (Python 3.11+)
- **Storage**: JSON files (local) + optional SQLite for scaling
- **Task Queue**: Optional Celery for AI generation
- **CORS**: Enabled for frontend communication

## Frontend Stack
- **Framework**: React 18+ with Hooks
- **State Management**: React Context + useReducer
- **Styling**: Tailwind CSS
- **HTTP Client**: Fetch API / Axios
- **Components**:
  - TestRunner: Main test interface
  - Timer: Countdown with auto-submit
  - QuestionDisplay: Question rendering
  - OptionsSelector: Multiple choice UI
  - ResultsView: Score and review
  - Analytics: Performance dashboard

## Key Features

### 1. Timed Test Execution
- 15-minute timer per test
- Auto-submit on expiration
- Real-time countdown display
- Pause/Resume capability

### 2. Question Management
- One question at a time display
- Progress indicator
- Category tagging
- Difficulty scaling

### 3. Result Tracking
- Session persistence
- Time spent per question
- Accuracy metrics
- Category performance

### 4. Analytics
- Average score by difficulty
- Category strengths/weaknesses
- Time analysis per question
- Progress over time

### 5. Review Mode
- Show correct vs selected answer
- Display explanations
- Category-wise breakdown
- Comparative stats

## File Structure
```
aptitude-testing-system/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── tests.py
│   │   │   │   ├── sessions.py
│   │   │   │   └── analytics.py
│   │   │   └── models.py
│   │   ├── services/
│   │   │   ├── test_service.py
│   │   │   ├── session_service.py
│   │   │   └── analytics_service.py
│   │   └── storage/
│   │       ├── json_store.py
│   │       └── migrations.py
│   └── data/
│       ├── questions.json
│       └── sessions/
├── frontend/
│   ├── package.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── TestRunner.jsx
│   │   │   ├── Timer.jsx
│   │   │   ├── QuestionDisplay.jsx
│   │   │   ├── ResultsView.jsx
│   │   │   └── Analytics.jsx
│   │   ├── hooks/
│   │   │   ├── useTimer.js
│   │   │   └── useTestSession.js
│   │   ├── context/
│   │   │   └── TestContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   └── public/
└── data/
    └── question_templates.json
```

## Deployment Considerations
- Frontend: Static hosting (Vercel, Netlify)
- Backend: Docker container (AWS ECS, Heroku)
- Database: PostgreSQL for production scaling
- Cache: Redis for session management

## Security
- CORS configuration
- Rate limiting on API
- Session validation
- Input sanitization
- HTTPS enforcement (production)
