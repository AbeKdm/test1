/**
 * Main App Component
 * Entry point for the cognitive testing system
 */

import React, { useState, useEffect } from 'react';
import TestRunner from './components/TestRunner';
import Analytics from './components/Analytics';
import apiService from './services/api';
import './styles/App.css';

function App() {
  const [appState, setAppState] = useState('home'); // 'home', 'test', 'analytics', 'loading'
  const [candidateName, setCandidateName] = useState('');
  const [selectedTest, setSelectedTest] = useState(null);
  const [tests, setTests] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load available tests on mount
  useEffect(() => {
    const loadTests = async () => {
      try {
        const data = await apiService.listTests();
        setTests(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error loading tests:', err);
        setError('Failed to load tests. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    loadTests();
  }, []);

  const handleStartTest = (test) => {
    if (!candidateName.trim()) {
      setError('Please enter your name to continue');
      return;
    }
    setSelectedTest(test);
    setAppState('test');
    setError(null);
  };

  const handleTestComplete = (results) => {
    // Test is completed, user sees results
    console.log('Test completed with results:', results);
  };

  const handleTestExit = () => {
    setAppState('home');
    setSelectedTest(null);
  };

  const handleViewAnalytics = () => {
    if (!candidateName.trim()) {
      setError('Please enter your name');
      return;
    }
    setAppState('analytics');
  };

  // Test Selection State
  if (appState === 'test' && selectedTest) {
    return (
      <TestRunner
        test={selectedTest}
        candidateName={candidateName}
        onTestComplete={handleTestComplete}
        onTestExit={handleTestExit}
      />
    );
  }

  // Analytics State
  if (appState === 'analytics') {
    return (
      <Analytics
        candidateName={candidateName}
        onBack={() => setAppState('home')}
      />
    );
  }

  // Home State
  return (
    <div className="app">
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <h1>🧠 Cognitive Aptitude Testing System</h1>
            <p className="header-subtitle">
              Comprehensive cognitive and aptitude assessment platform
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="app-main">
          {/* Candidate Info Section */}
          <section className="section candidate-info">
            <h2>Get Started</h2>
            <div className="input-group">
              <label htmlFor="candidate-name">Enter Your Name:</label>
              <input
                id="candidate-name"
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="John Doe"
                className="input-field"
              />
            </div>

            {error && (
              <div className="error-message">
                <span>⚠️ {error}</span>
              </div>
            )}

            <button
              onClick={() => handleViewAnalytics()}
              className="btn btn-secondary"
              disabled={!candidateName.trim()}
            >
              📊 View My Analytics
            </button>
          </section>

          {/* Tests Section */}
          <section className="section tests-section">
            <h2>Available Tests</h2>

            {loading && (
              <div className="loading-state">
                <p>Loading tests...</p>
              </div>
            )}

            {!loading && tests.length === 0 && (
              <div className="empty-state">
                <p>No tests available yet.</p>
                <p className="small-text">
                  Run the question generation script to create test questions.
                </p>
              </div>
            )}

            {!loading && tests.length > 0 && (
              <>
                <div className="difficulty-filters">
                  <h3>Filter by Difficulty:</h3>
                  <div className="filter-buttons">
                    <button className="filter-btn active">All Levels</button>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <button key={i + 1} className="filter-btn">
                        Level {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="tests-grid">
                  {tests.map((test) => (
                    <div key={test.id} className="test-card">
                      <div className="test-card-header">
                        <h3 className="test-title">Test {test.id}</h3>
                        <span className={`difficulty-badge difficulty-${test.difficulty}`}>
                          Level {test.difficulty}/10
                        </span>
                      </div>

                      <div className="test-card-body">
                        <p>Questions: {test.total_questions}</p>
                        <p>Time Limit: 15 minutes</p>

                        <div className="test-categories">
                          <small>Categories:</small>
                          <ul>
                            <li>🔢 Numerical Reasoning</li>
                            <li>🧠 Logical Reasoning</li>
                            <li>🎨 Abstract Reasoning</li>
                            <li>👁️ Attention to Detail</li>
                          </ul>
                        </div>
                      </div>

                      <div className="test-card-footer">
                        <button
                          onClick={() => handleStartTest(test)}
                          disabled={!candidateName.trim()}
                          className="btn btn-primary btn-full"
                        >
                          Start Test
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>

          {/* Info Section */}
          <section className="section info-section">
            <h2>About This System</h2>
            <div className="info-grid">
              <div className="info-card">
                <h3>📋 50 Tests</h3>
                <p>5 tests per difficulty level, from Level 1 (easiest) to Level 10 (hardest)</p>
              </div>
              <div className="info-card">
                <h3>⏱️ Timed Tests</h3>
                <p>Each test is timed at 15 minutes with automatic submission on expiration</p>
              </div>
              <div className="info-card">
                <h3>📊 Analytics</h3>
                <p>Track your performance across difficulty levels and question categories</p>
              </div>
              <div className="info-card">
                <h3>🎯 Mixed Categories</h3>
                <p>
                  Numerical Reasoning, Logical Reasoning, Abstract Reasoning, and Attention to Detail
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <p>© 2025 Cognitive Aptitude Testing System</p>
          <p className="api-status">
            Backend Status: <span className="status-indicator">●</span> Running
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
