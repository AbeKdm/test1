/**
 * Analytics Component
 * Displays candidate performance metrics and history
 */

import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import '../styles/Analytics.css';

export const Analytics = ({ candidateName, onBack }) => {
  const [analytics, setAnalytics] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('summary'); // 'summary', 'history', 'trends'

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        const [analyticsData, sessionsData] = await Promise.all([
          apiService.getAnalyticsSummary(candidateName),
          apiService.listCandidateSessions(candidateName)
        ]);

        setAnalytics(analyticsData);
        setSessions(sessionsData.sessions || []);
      } catch (err) {
        console.error('Error loading analytics:', err);
        setError('Failed to load analytics. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [candidateName]);

  const formatCategoryName = (cat) => {
    const labels = {
      numerical_reasoning: '🔢 Numerical Reasoning',
      logical_reasoning: '🧠 Logical Reasoning',
      abstract_reasoning: '🎨 Abstract Reasoning',
      attention_to_detail: '👁️ Attention to Detail'
    };
    return labels[cat] || cat;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FFC107';
    return '#F44336';
  };

  if (loading) {
    return (
      <div className="analytics-container">
        <p>Loading analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="analytics-container">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={onBack} className="btn btn-secondary">
            ← Back
          </button>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="analytics-container">
        <div className="empty-state">
          <h2>No test data yet</h2>
          <p>Complete some tests to see your analytics</p>
          <button onClick={onBack} className="btn btn-secondary">
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-container">
      {/* Header */}
      <div className="analytics-header">
        <button onClick={onBack} className="btn btn-secondary">
          ← Back
        </button>
        <h1>📊 Your Analytics</h1>
        <p className="candidate-info">Candidate: <strong>{candidateName}</strong></p>
      </div>

      {/* View Tabs */}
      <div className="view-tabs">
        <button
          className={`tab-btn ${view === 'summary' ? 'active' : ''}`}
          onClick={() => setView('summary')}
        >
          Summary
        </button>
        <button
          className={`tab-btn ${view === 'history' ? 'active' : ''}`}
          onClick={() => setView('history')}
        >
          History
        </button>
        <button
          className={`tab-btn ${view === 'trends' ? 'active' : ''}`}
          onClick={() => setView('trends')}
        >
          Trends
        </button>
      </div>

      {/* Summary View */}
      {view === 'summary' && (
        <div className="analytics-view summary-view">
          {/* Key Metrics */}
          <section className="metrics-section">
            <h2>Key Metrics</h2>
            <div className="metrics-grid">
              <div className="metric-card">
                <h3>Tests Completed</h3>
                <p className="metric-value">{analytics.total_tests}</p>
              </div>
              <div className="metric-card">
                <h3>Average Score</h3>
                <p className="metric-value" style={{ color: getScoreColor(analytics.average_score) }}>
                  {analytics.average_score.toFixed(1)}%
                </p>
              </div>
              <div className="metric-card">
                <h3>Best Score</h3>
                <p className="metric-value" style={{ color: getScoreColor(analytics.best_score) }}>
                  {analytics.best_score}%
                </p>
              </div>
              <div className="metric-card">
                <h3>Worst Score</h3>
                <p className="metric-value" style={{ color: getScoreColor(analytics.worst_score) }}>
                  {analytics.worst_score}%
                </p>
              </div>
            </div>
          </section>

          {/* Performance by Difficulty */}
          {analytics.tests_by_difficulty && (
            <section className="difficulty-section">
              <h2>Performance by Difficulty Level</h2>
              <div className="difficulty-chart">
                {Object.entries(analytics.tests_by_difficulty).map(([level, data]) => (
                  <div key={level} className="difficulty-item">
                    <div className="difficulty-label">
                      <strong>Level {level}</strong>
                      <span className="test-count">{data.count} tests</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${data.average_score}%`,
                          backgroundColor: getScoreColor(data.average_score)
                        }}
                      />
                    </div>
                    <div className="difficulty-score">
                      {data.average_score.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Performance by Category */}
          {analytics.performance_by_category && (
            <section className="category-section">
              <h2>Performance by Category</h2>
              <div className="category-cards">
                {Object.entries(analytics.performance_by_category).map(([category, data]) => (
                  <div
                    key={category}
                    className="category-card"
                    style={{ borderColor: getScoreColor(data.percentage) }}
                  >
                    <h3>{formatCategoryName(category)}</h3>
                    <div className="category-stats">
                      <p>
                        <strong>{data.correct}/{data.total}</strong> correct
                      </p>
                      <p className="category-percentage" style={{ color: getScoreColor(data.percentage) }}>
                        {data.percentage.toFixed(1)}%
                      </p>
                    </div>
                    <div className="category-progress">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${data.percentage}%`,
                          backgroundColor: getScoreColor(data.percentage)
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* History View */}
      {view === 'history' && (
        <div className="analytics-view history-view">
          <section className="history-section">
            <h2>Test History</h2>
            {sessions.length === 0 ? (
              <p className="empty-text">No tests completed yet</p>
            ) : (
              <div className="history-list">
                {sessions.map((session, idx) => {
                  const score = session.score || 0;
                  const date = new Date(session.started_at);
                  const formattedDate = date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <div key={idx} className="history-item">
                      <div className="history-info">
                        <h4>{session.test_id || `Test ${idx + 1}`}</h4>
                        <p className="history-date">{formattedDate}</p>
                        <p className="history-details">
                          Level {session.difficulty || 'N/A'} •{' '}
                          {session.duration_seconds || 0} seconds
                        </p>
                      </div>
                      <div className="history-score">
                        <div
                          className="score-badge"
                          style={{ backgroundColor: getScoreColor(score) }}
                        >
                          {score.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Trends View */}
      {view === 'trends' && (
        <div className="analytics-view trends-view">
          <section className="trends-section">
            <h2>Performance Trends</h2>
            <div className="trend-insights">
              <div className="insight-card">
                <h3>💡 Insights</h3>
                {sessions.length >= 2 ? (
                  <>
                    <p>
                      You've completed <strong>{sessions.length}</strong> tests so far.
                    </p>
                    <p>
                      Your average score across all tests is{' '}
                      <strong style={{ color: getScoreColor(analytics.average_score) }}>
                        {analytics.average_score.toFixed(1)}%
                      </strong>
                    </p>
                    <p>
                      Your strongest area is{' '}
                      <strong>
                        {
                          Object.entries(analytics.performance_by_category || {}).sort(
                            (a, b) => b[1].percentage - a[1].percentage
                          )[0]?.[0]
                        }
                      </strong>
                    </p>
                  </>
                ) : (
                  <p>Complete more tests to see detailed trends</p>
                )}
              </div>

              <div className="improvement-card">
                <h3>🎯 Recommendations</h3>
                <ul>
                  <li>Focus on higher difficulty levels to challenge yourself</li>
                  <li>Review incorrect answers to understand weak areas</li>
                  <li>Practice consistently to improve your skills</li>
                  <li>
                    Target your weakest category:
                    <strong>
                      {
                        Object.entries(analytics.performance_by_category || {}).sort(
                          (a, b) => a[1].percentage - b[1].percentage
                        )[0]?.[0]
                      }
                    </strong>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Analytics;
