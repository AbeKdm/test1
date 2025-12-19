/**
 * Results View Component
 * Displays test results and allows review of answers
 */

import React, { useState, useCallback } from 'react';
import QuestionDisplay from './QuestionDisplay';
import '../styles/ResultsView.css';

export const ResultsView = ({ results, test, candidateName, session }) => {
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewQuestionIndex, setReviewQuestionIndex] = useState(0);
  const [showCategoryBreakdown, setShowCategoryBreakdown] = useState(false);

  // Calculate statistics
  const calculateStats = useCallback(() => {
    const byCategory = {};

    test.questions.forEach((question, idx) => {
      const category = question.category;
      const result = results.results[idx];

      if (!byCategory[category]) {
        byCategory[category] = { correct: 0, total: 0 };
      }

      byCategory[category].total += 1;
      if (result?.correct) {
        byCategory[category].correct += 1;
      }
    });

    return Object.keys(byCategory).reduce((acc, cat) => {
      const data = byCategory[cat];
      acc[cat] = {
        ...data,
        percentage: (data.correct / data.total) * 100
      };
      return acc;
    }, {});
  }, [test, results]);

  const categoryStats = calculateStats();

  // Format category name
  const formatCategoryName = (cat) => {
    const labels = {
      numerical_reasoning: '🔢 Numerical Reasoning',
      logical_reasoning: '🧠 Logical Reasoning',
      abstract_reasoning: '🎨 Abstract Reasoning',
      attention_to_detail: '👁️ Attention to Detail'
    };
    return labels[cat] || cat;
  };

  // Get score color
  const getScoreColor = (score) => {
    if (score >= 80) return '#4CAF50'; // Green
    if (score >= 60) return '#FFC107'; // Yellow
    return '#F44336'; // Red
  };

  // Get performance level
  const getPerformanceLevel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    if (score >= 50) return 'Needs Improvement';
    return 'Poor';
  };

  if (reviewMode) {
    const reviewQuestion = test.questions[reviewQuestionIndex];
    const reviewResult = results.results[reviewQuestionIndex];

    return (
      <div className="results-view review-mode">
        <div className="review-header">
          <button onClick={() => setReviewMode(false)} className="btn btn-secondary">
            ← Back to Results
          </button>
          <h2>Review Your Answers</h2>
        </div>

        <div className="review-content">
          <QuestionDisplay
            question={reviewQuestion}
            currentIndex={reviewQuestionIndex}
            totalQuestions={test.questions.length}
            selectedAnswer={reviewResult.answer}
            onAnswerSelect={() => { }}
            showReview={true}
            isCorrect={reviewResult.correct}
            correctAnswer={reviewQuestion.answer}
          />

          <div className="review-navigation">
            <button
              onClick={() => setReviewQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={reviewQuestionIndex === 0}
              className="btn btn-outline"
            >
              ← Previous
            </button>

            <span className="review-counter">
              Question {reviewQuestionIndex + 1} of {test.questions.length}
            </span>

            <button
              onClick={() => setReviewQuestionIndex(prev => Math.min(test.questions.length - 1, prev + 1))}
              disabled={reviewQuestionIndex === test.questions.length - 1}
              className="btn btn-outline"
            >
              Next →
            </button>
          </div>

          {/* Quick navigation grid */}
          <div className="review-grid">
            <h4>Quick Navigation</h4>
            <div className="question-grid">
              {Array.from({ length: test.questions.length }).map((_, idx) => {
                const result = results.results[idx];
                const isCurrent = idx === reviewQuestionIndex;

                return (
                  <button
                    key={idx}
                    className={`review-nav-button ${isCurrent ? 'current' : ''} ${result.correct ? 'correct' : 'incorrect'}`}
                    onClick={() => setReviewQuestionIndex(idx)}
                    title={`Question ${idx + 1}: ${result.correct ? 'Correct' : 'Incorrect'}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="results-view">
      {/* Score Card */}
      <div className="score-card">
        <div className="score-circle" style={{ borderColor: getScoreColor(results.score) }}>
          <div className="score-value" style={{ color: getScoreColor(results.score) }}>
            {Math.round(results.score)}
          </div>
          <div className="score-label">%</div>
        </div>

        <div className="score-details">
          <h1>Test Complete!</h1>
          <p className="performance-level" style={{ color: getScoreColor(results.score) }}>
            {getPerformanceLevel(results.score)}
          </p>

          <div className="score-stats">
            <div className="stat-row">
              <span className="stat-name">Correct Answers:</span>
              <span className="stat-value">{results.correct_answers}/{results.total_questions}</span>
            </div>
            <div className="stat-row">
              <span className="stat-name">Time Taken:</span>
              <span className="stat-value">{Math.floor(results.duration_seconds / 60)} minutes</span>
            </div>
            <div className="stat-row">
              <span className="stat-name">Difficulty Level:</span>
              <span className="stat-value">Level {test.difficulty || 1}/10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="category-performance">
        <div className="category-header">
          <h2>Performance by Category</h2>
          <button
            onClick={() => setShowCategoryBreakdown(!showCategoryBreakdown)}
            className="btn btn-small"
          >
            {showCategoryBreakdown ? '▼ Hide' : '▶ Show'} Details
          </button>
        </div>

        <div className="category-grid">
          {Object.entries(categoryStats).map(([category, stats]) => (
            <div
              key={category}
              className="category-card"
              style={{
                borderColor: getScoreColor((stats.correct / stats.total) * 100)
              }}
            >
              <h4>{formatCategoryName(category)}</h4>
              <div className="category-score">
                <span className="category-percentage">{Math.round(stats.percentage)}%</span>
                <span className="category-fraction">{stats.correct}/{stats.total}</span>
              </div>
              <div className="category-progress">
                <div
                  className="category-progress-bar"
                  style={{
                    width: `${stats.percentage}%`,
                    backgroundColor: getScoreColor(stats.percentage)
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {showCategoryBreakdown && (
          <div className="category-breakdown">
            <h3>Detailed Breakdown</h3>
            {Object.entries(categoryStats).map(([category, stats]) => (
              <div key={category} className="breakdown-item">
                <span className="breakdown-name">{formatCategoryName(category)}</span>
                <div className="breakdown-items">
                  <span className="breakdown-correct">✓ {stats.correct} correct</span>
                  <span className="breakdown-incorrect">✗ {stats.total - stats.correct} incorrect</span>
                  <span className="breakdown-percentage">{Math.round(stats.percentage)}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="results-actions">
        <button
          onClick={() => setReviewMode(true)}
          className="btn btn-primary"
        >
          📋 Review Answers
        </button>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-secondary"
        >
          🏠 Take Another Test
        </button>
        <button
          onClick={() => {
            // Export results as JSON
            const dataStr = JSON.stringify(results, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `results_${results.session_id}.json`;
            link.click();
          }}
          className="btn btn-outline"
        >
          💾 Export Results
        </button>
      </div>

      {/* Footer Info */}
      <div className="results-footer">
        <p>Session ID: <code>{results.session_id}</code></p>
        <p>Candidate: {candidateName}</p>
      </div>
    </div>
  );
};

export default ResultsView;
