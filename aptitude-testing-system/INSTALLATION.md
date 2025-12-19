# Installation Guide

Complete step-by-step guide to set up the Cognitive Aptitude Testing System.

## System Requirements

### Minimum Requirements
- **OS**: Windows 10+, macOS 10.15+, Ubuntu 18.04+
- **RAM**: 4GB
- **Storage**: 500MB free space
- **Python**: 3.11 or higher
- **Node.js**: 16.0 or higher
- **npm**: 8.0 or higher

### Recommended
- **RAM**: 8GB+
- **Python**: 3.12+
- **Node.js**: 18+
- **npm**: 9+

## Step-by-Step Setup

### 1. Clone or Download the Repository

```bash
# If using git
git clone <repository-url>
cd aptitude-testing-system

# Or navigate to the directory if already cloned
cd aptitude-testing-system
```

### 2. Backend Setup

#### 2.1 Set Up Python Environment

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

#### 2.2 Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

Verify installation:
```bash
python -c "import fastapi; print(f'FastAPI {fastapi.__version__}')"
```

#### 2.3 Generate Questions

```bash
python generate_questions.py
```

Expected output:
```
🧠 Cognitive Aptitude Test Question Generator
==================================================
✓ Saved 50 questions to data/questions.json

📊 Question Bank Statistics:
   Total questions: 50

   By Difficulty Level:
      Level 1: 5 questions
      Level 2: 5 questions
      ...
      Level 10: 5 questions

   By Category:
      abstract_reasoning: 12 questions
      attention_to_detail: 13 questions
      logical_reasoning: 13 questions
      numerical_reasoning: 12 questions

✓ All questions are valid!

✅ Questions generated successfully!
```

#### 2.4 Start Backend Server

```bash
python main.py
```

Expected output:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**Verify backend is running:**
```bash
# In a new terminal
curl http://localhost:8000/api/health

# Expected response:
# {"status":"healthy","version":"1.0.0","timestamp":"..."}
```

### 3. Frontend Setup

#### 3.1 Navigate to Frontend Directory

```bash
# From root directory
cd frontend

# Or if in backend directory
cd ../frontend
```

#### 3.2 Install Dependencies

```bash
npm install
```

This will:
- Download and install React and dependencies
- Set up build tools
- Configure development server

Takes 2-5 minutes depending on internet speed.

#### 3.3 Configure API Endpoint (Optional)

```bash
# Create .env.local file
cp .env.example .env.local

# On Windows:
# copy .env.example .env.local

# Edit .env.local if backend is on different host
# REACT_APP_API_URL=http://your-backend:8000/api
```

#### 3.4 Start Frontend Server

```bash
npm start
```

Expected output:
```
Compiled successfully!

You can now view cognitive-testing-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**Browser opens automatically. If not:**
- Open http://localhost:3000 in your browser

### 4. Verify Installation

#### 4.1 Check Backend Health

```bash
curl -s http://localhost:8000/api/health | python -m json.tool
```

Should return:
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "timestamp": "2025-12-19T..."
}
```

#### 4.2 Check Questions Loaded

```bash
curl -s http://localhost:8000/api/admin/stats | python -m json.tool
```

Should return:
```json
{
  "total_questions": 50,
  "total_candidates": 0,
  "questions_by_difficulty": {...},
  "questions_by_category": {...},
  "candidates": []
}
```

#### 4.3 Test Frontend

1. Enter a candidate name (e.g., "John Doe")
2. Click on a test
3. Answer first question
4. Verify timer is counting down
5. Submit or continue

### 5. Production Deployment

#### 5.1 Build Frontend

```bash
cd frontend
npm run build
```

Creates `build/` directory with optimized production build.

#### 5.2 Deploy Frontend

**Option A: Vercel**
```bash
npm install -g vercel
vercel --prod
```

**Option B: Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

**Option C: Traditional Server**
```bash
# Copy build directory to web server
scp -r build/ user@server:/var/www/aptitude-testing/
```

#### 5.3 Deploy Backend

**Option A: Docker**
```bash
# Create Dockerfile in backend directory
docker build -t aptitude-testing:latest .
docker run -p 8000:8000 aptitude-testing:latest
```

**Option B: Heroku**
```bash
heroku login
heroku create aptitude-testing
git push heroku main
```

**Option C: AWS/Azure/GCP**
- Package as Docker container
- Deploy to container service
- Configure environment variables
- Set up database (PostgreSQL recommended for production)

### 6. Configuration

#### 6.1 Backend Configuration

Create `.env` file in backend directory:

```env
# Server
BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000

# Debug mode
DEBUG=False

# Data
DATA_DIR=./data
QUESTIONS_FILE=data/questions.json
SESSIONS_DIR=data/sessions

# Logging
LOG_LEVEL=INFO
```

#### 6.2 Frontend Configuration

Create `.env.local` file in frontend directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_ENV=development

# Optional: Analytics
REACT_APP_ANALYTICS=false
```

### 7. Troubleshooting

#### Backend Won't Start

```bash
# Check Python version
python --version  # Should be 3.11+

# Check port 8000 is available
# Windows:
netstat -ano | findstr :8000

# macOS/Linux:
lsof -i :8000

# Try different port:
python main.py --port 8001
```

#### Frontend Shows Blank Page

```bash
# Check for errors
# Open browser DevTools (F12)
# Check Console tab

# Restart development server
npm start

# Clear cache
rm -rf node_modules
npm install
npm start
```

#### Questions Not Loading

```bash
# Regenerate questions
cd backend
python generate_questions.py

# Check file exists
ls -la data/questions.json

# Check permissions
chmod 644 data/questions.json
```

#### CORS Errors

Backend already configured for CORS. If still issues:

1. Check backend is running
2. Verify correct API URL in frontend .env
3. Restart both frontend and backend
4. Clear browser cache (Ctrl+Shift+Delete)

#### Port Already in Use

```bash
# Kill process on port 8000 (backend)
# macOS/Linux:
kill -9 $(lsof -t -i:8000)

# Windows:
taskkill /F /PID <process_id>

# Or use different port
python main.py --port 8001
```

### 8. Verification Checklist

- [ ] Python 3.11+ installed
- [ ] Node.js 16+ installed
- [ ] Virtual environment created and activated
- [ ] Backend dependencies installed
- [ ] Questions generated (50 total)
- [ ] Backend starts without errors
- [ ] Backend health check passes
- [ ] Frontend dependencies installed
- [ ] Frontend starts without errors
- [ ] Browser opens to http://localhost:3000
- [ ] Can enter candidate name
- [ ] Can select and start a test
- [ ] Timer counts down
- [ ] Can answer questions
- [ ] Can submit test
- [ ] Results display correctly
- [ ] Can view analytics

### 9. Next Steps

1. **Populate Questions**: Run `generate_questions.py` to create the question bank
2. **Start Testing**: Use the system with test candidates
3. **Monitor Performance**: Check analytics dashboard
4. **Customize**: Add your own questions or modify existing ones
5. **Deploy**: Follow production deployment steps above

### 10. Getting Help

If you encounter issues:

1. Check logs:
   ```bash
   # Backend logs
   python main.py  # Shows logs in console

   # Frontend logs
   npm start  # Shows logs in console
   ```

2. Check documentation:
   - ARCHITECTURE.md - System design
   - README.md - Feature overview
   - API endpoints in main.py

3. Common issues:
   - Port conflicts
   - Missing dependencies
   - File permissions
   - CORS configuration

### 11. Quick Start (TL;DR)

```bash
# Terminal 1: Backend
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python generate_questions.py
python main.py

# Terminal 2: Frontend
cd frontend
npm install
npm start

# Open http://localhost:3000 in browser
```

---

**Need Help?** Check the ARCHITECTURE.md or README.md files for more information.
