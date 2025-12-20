# Cognitive Aptitude Testing System - Frontend

React-based user interface for the cognitive aptitude testing system.

## Quick Start

### Prerequisites
- Node.js 16+
- npm 8+

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Environment Variables

Create `.env.local` in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Timer.jsx
│   ├── QuestionDisplay.jsx
│   ├── TestRunner.jsx
│   ├── ResultsView.jsx
│   └── Analytics.jsx
├── hooks/               # Custom React hooks
│   ├── useTimer.js
│   └── useTestSession.js
├── services/            # API services
│   └── api.js
├── styles/              # CSS stylesheets
│   ├── App.css
│   ├── Timer.css
│   ├── QuestionDisplay.css
│   ├── TestRunner.css
│   ├── ResultsView.css
│   └── Analytics.css
├── App.jsx              # Main app component
└── index.js             # Entry point
```

## Components Overview

### Timer
Displays countdown timer with visual warnings and progress bar.

### QuestionDisplay
Shows a single question with multiple choice options, category, and difficulty.

### TestRunner
Main test interface with timer, question display, navigation, and results.

### ResultsView
Shows test results with score, performance breakdown by category, and review mode.

### Analytics
Dashboard showing candidate performance metrics and history.

## Custom Hooks

### useTimer
Manages countdown timer with auto-submission functionality.

```javascript
const timer = useTimer(900, () => {
  // Called when timer expires
});

// Access: timer.timeLeft, timer.formatTime, timer.status, etc.
```

### useTestSession
Manages test state, question navigation, and answer tracking.

```javascript
const session = useTestSession(test);

// Access: session.currentQuestion, session.answers, session.submitTest(), etc.
```

## API Integration

The frontend communicates with the backend API through the `api.js` service. All endpoints are documented in the backend README.

### Common API Calls

```javascript
// Load tests
const tests = await apiService.listTests();

// Get specific test
const test = await apiService.getTest(testId);

// Submit answers
const result = await apiService.submitTest(sessionId, answers);

// Get analytics
const analytics = await apiService.getAnalyticsSummary(candidateName);
```

## Styling

The application uses CSS Grid and Flexbox for responsive layouts. All styles are in `src/styles/`.

### Color Scheme
- Primary: #667eea
- Secondary: #764ba2
- Success: #4CAF50
- Warning: #FFC107
- Error: #F44336

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized React components with proper dependency arrays
- Lazy loading for test questions
- Efficient state management
- CSS minification in production build

## Troubleshooting

### "Module not found" errors
Ensure all import paths are relative to `src/` directory and use correct file extensions.

### Blank page on startup
1. Check browser console for errors
2. Verify backend is running on the correct port
3. Check `.env.local` for correct API URL
4. Clear browser cache and restart

### CSS not loading
Ensure CSS imports use correct relative paths:
```javascript
import './styles/App.css';
```

## Development

```bash
# Start with specific port
PORT=3001 npm start

# Build for production
npm run build

# Run in production mode locally
npm install -g serve
serve -s build
```

## Learn More

- [React Documentation](https://react.dev)
- [Create React App](https://create-react-app.dev)
- See main README.md for system overview
