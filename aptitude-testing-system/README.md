# Cognitive Aptitude Testing System

A comprehensive full-stack application for administering timed cognitive aptitude tests with real-time tracking, analytics, and result review.

## Features

### 🧠 Test Management
- **50 Total Tests**: 5 tests per difficulty level (1-10)
- **4 Question Categories**:
  - 🔢 Numerical Reasoning
  - 🧠 Logical Reasoning
  - 🎨 Abstract Reasoning
  - 👁️ Attention to Detail
- **10 Questions Per Test** with mixed categories
- **15-Minute Timer** with auto-submission on expiration

### ⏱️ Test Features
- One question at a time display
- Progress tracker with visual indicators
- Question navigator sidebar
- Auto-save of answers
- Pause/Resume functionality
- Unanswered question warnings

### 📊 Results & Analytics
- Real-time score calculation
- Performance breakdown by category
- Difficulty level progression tracking
- Test history with timestamps
- Review mode with explanations
- Export results as JSON

### 📈 Analytics Dashboard
- Overall performance metrics
- Category-wise performance analysis
- Difficulty-level trends
- Historical test data
- Performance recommendations

## Project Structure

```
aptitude-testing-system/
├── backend/                    # FastAPI Backend
│   ├── main.py                # Main application
│   ├── app_models.py          # Pydantic models
│   ├── json_store.py          # JSON persistence layer
│   ├── generate_questions.py  # Question generation script
│   └── requirements.txt         # Python dependencies
├── frontend/                   # React Frontend
│   ├── package.json            # Node dependencies
│   ├── src/
│   │   ├── App.jsx             # Main app component
│   │   ├── components/         # React components
│   │   ├── hooks/              # Custom hooks
│   │   ├── services/           # API services
│   │   └── styles/             # CSS files
│   └── public/
├── data/                       # Data persistence
│   ├── questions.json          # Generated questions
│   └── sessions/               # Test session results
└── ARCHITECTURE.md             # Architecture documentation
```

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 16+
- npm or yarn

### Backend Setup

```bash
# Navigate to backend directory
cd aptitude-testing-system/backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Generate test questions
python generate_questions.py

# Run the server
python main.py
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd aptitude-testing-system/frontend

# Install dependencies
npm install

# Set API URL (optional)
export REACT_APP_API_URL=http://localhost:8000/api

# Start development server
npm start
```

The frontend will open at `http://localhost:3000`

## API Endpoints

### Tests
- `GET /api/health` - Health check
- `GET /api/tests` - List all tests
- `GET /api/tests?difficulty={level}` - Filter by difficulty
- `GET /api/tests/{test_id}` - Get specific test

### Sessions
- `POST /api/sessions` - Start new test session
- `POST /api/sessions/{session_id}/submit` - Submit answers
- `GET /api/sessions` - List candidate sessions

### Analytics
- `GET /api/analytics/summary?candidate_name={name}` - Overall stats
- `GET /api/analytics/by-category?candidate_name={name}` - Category breakdown
- `GET /api/analytics/by-difficulty?candidate_name={name}` - Difficulty stats

### Admin
- `GET /api/admin/stats` - System statistics
- `GET /api/admin/questions` - List all questions

## Question Bank

The system includes 50 auto-generated questions:

**Distribution by Difficulty:**
- Level 1-3: Easy (15 questions)
- Level 4-7: Medium (20 questions)
- Level 8-10: Hard (15 questions)

**Distribution by Category:**
- Numerical Reasoning: 12-13 questions
- Logical Reasoning: 12-13 questions
- Abstract Reasoning: 12-13 questions
- Attention to Detail: 12-13 questions

### Question Format

```json
{
  "id": "Q001-001",
  "difficulty": 1,
  "category": "numerical_reasoning",
  "question": "What is 5 + 3?",
  "options": ["A", "B", "C", "D"],
  "option_text": {
    "A": "8",
    "B": "7",
    "C": "9",
    "D": "6"
  },
  "answer": "A",
  "explanation": "5 + 3 = 8"
}
```

## Data Models

### Test Result
```json
{
  "session_id": "uuid",
  "candidate_name": "John Doe",
  "test_id": "T0101",
  "difficulty": 1,
  "started_at": "2025-12-19T10:30:00Z",
  "completed_at": "2025-12-19T10:45:00Z",
  "duration_seconds": 900,
  "score": 85.0,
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

## Key Components

### React Hooks
- **useTimer**: Manages countdown timer with auto-submission
- **useTestSession**: Handles test state, navigation, and submission

### React Components
- **TestRunner**: Main test interface
- **Timer**: Countdown display with warning indicators
- **QuestionDisplay**: Question rendering with options
- **ResultsView**: Results and review mode
- **Analytics**: Performance dashboard

### Backend Services
- **JSONStore**: JSON-based persistence layer
- **APIService**: FastAPI REST endpoints
- **Question Generation**: Script for creating question bank

## Usage Flow

1. **Home Screen**: Candidate enters name
2. **Test Selection**: Choose test by difficulty level
3. **Test Execution**:
   - Timer counts down (15 minutes)
   - Answer questions one at a time
   - Navigate with Previous/Next buttons
   - View progress in sidebar
4. **Auto-Submit**: Timer expiration automatically submits
5. **Results View**: See score and performance breakdown
6. **Review Mode**: Review answers with explanations
7. **Analytics**: View historical performance

## Customization

### Adding Questions
Edit `backend/generate_questions.py` to add custom questions:

```python
{
    "id": "Q001-001",
    "difficulty": 1,
    "category": "numerical_reasoning",
    "question": "Your question here?",
    "options": ["A", "B", "C", "D"],
    "option_text": {
        "A": "Option A",
        "B": "Option B",
        "C": "Option C",
        "D": "Option D"
    },
    "answer": "A",
    "explanation": "Explanation here"
}
```

### Modifying Timer
In `frontend/src/components/TestRunner.jsx`:

```javascript
// Change timer duration (in seconds)
const timer = useTimer(900, () => {  // 900 seconds = 15 minutes
  handleSubmitTest();
});
```

### Styling
Modify CSS files in `frontend/src/styles/`:
- `App.css` - Main application styles
- `Timer.css` - Timer component
- `QuestionDisplay.css` - Question display
- `TestRunner.css` - Test runner layout
- `ResultsView.css` - Results and review
- `Analytics.css` - Analytics dashboard

## Storage

### Local Storage Structure
```
data/
├── questions.json          # All questions
└── sessions/
    ├── John Doe/
    │   ├── session1.json
    │   ├── session2.json
    │   └── ...
    └── Jane Smith/
        ├── session1.json
        └── ...
```

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
# Build Docker image
docker build -t aptitude-testing:latest .

# Run container
docker run -p 8000:8000 aptitude-testing:latest
```

## Performance Optimization

- Lazy load test questions
- Memoized React components
- Efficient state management
- Optimized JSON storage queries
- CSS minification for production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Response Times

- Test listing: <100ms
- Test retrieval: <50ms
- Session submission: <200ms
- Analytics calculation: <500ms

## Troubleshooting

### Backend won't start
```bash
# Check Python version
python --version  # Should be 3.11+

# Reinstall dependencies
pip install --force-reinstall -r requirements.txt

# Check port availability
lsof -i :8000
```

### Frontend connection issues
```bash
# Check API URL configuration
export REACT_APP_API_URL=http://localhost:8000/api

# Restart development server
npm start
```

### Questions not loading
```bash
# Regenerate questions
cd backend
python generate_questions.py

# Check data directory permissions
ls -la data/
```

## Future Enhancements

- [ ] Database integration (PostgreSQL)
- [ ] User authentication system
- [ ] Admin dashboard for question management
- [ ] Real-time proctoring
- [ ] Mobile app for iOS/Android
- [ ] Advanced analytics with ML insights
- [ ] Batch test administration
- [ ] Certification generation
- [ ] Integration with ATS systems
- [ ] Multi-language support

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
1. Check the ARCHITECTURE.md file
2. Review API documentation
3. Check browser console for errors
4. Ensure backend is running (GET /api/health)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Version**: 1.0.0
**Last Updated**: 2025-12-19
**Maintained By**: Development Team
