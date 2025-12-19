/**
 * Test Runner Component
 * Main container for administering the test
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useTestSession } from '../hooks/useTestSession';
import Timer from './Timer';
import QuestionDisplay from './QuestionDisplay';
import ResultsView from './ResultsView';
import '../styles/TestRunner.css';

export const TestRunner = ({ test, candidateName, onTestComplete, onTestExit }) => {
  const [testState, setTestState] = useState('running'); // 'running', 'submitted', 'error'
  const [results, setResults] = useState(null);

  // Initialize test session
  const session = useTestSession(test);

  // Initialize timer (15 minutes = 900 seconds)
  const timer = useTimer(test.time_limit_seconds || 900, () => {
    // Auto-submit when timer expires
    handleSubmitTest();
  });

  // Handle answer selection
  const handleAnswerSelect = useCallback((selectedOption) => {
    session.answerQuestion(selectedOption);
  }, [session]);

  // Handle test submission
  const handleSubmitTest = useCallback(async () => {
    const submissionData = session.submitTest();

    try {
      // In a real app, send to backend
      // const response = await apiService.submitTest(session.sessionId, submissionData.answers);
      // setResults(response);

      // For now, calculate results locally
      const questions = test.questions;
      const calculatedResults = submissionData.answers.map(answer => {
        const question = questions.find(q => q.id === answer.question_id);
        return {
          ...answer,
          correct: question?.answer === answer.answer
        };
      });

      const correctCount = calculatedResults.filter(r => r.correct).length;
      const score = (correctCount / calculatedResults.length) * 100;

      setResults({
        session_id: session.sessionId,
        score: Math.round(score * 100) / 100,
        total_questions: calculatedResults.length,
        correct_answers: correctCount,
        results: calculatedResults,
        duration_seconds: submissionData.totalDuration
      });

      setTestState('submitted');

      if (onTestComplete) {
        onTestComplete({
          ...results,
          session_id: session.sessionId
        });
      }
    } catch (error) {
      console.error('Error submitting test:', error);
      setTestState('error');
    }
  }, [session, test, onTestComplete]);

  // Navigation handlers
  const handlePrevQuestion = useCallback(() => {
    session.prevQuestion();
  }, [session]);

  const handleNextQuestion = useCallback(() => {
    session.nextQuestion();
  }, [session]);

  const handleGoToQuestion = useCallback((index) => {
    session.goToQuestion(index);
  }, [session]);

  const handleExit = useCallback(() => {
    if (window.confirm('Are you sure you want to exit? Your progress will not be saved.')) {
      if (onTestExit) {
        onTestExit();
      }
    }
  }, [onTestExit]);

  // Render based on state
  if (testState === 'submitted' && results) {
    return (
      <ResultsView
        results={results}
        test={test}
        candidateName={candidateName}
        session={session}
      />
    );
  }

  if (testState === 'error') {
    return (
      <div className="test-runner error-state">
        <div className="error-message">
          <h2>An error occurred while submitting the test.</h2>
          <p>Please try again or contact support.</p>
          <button onClick={handleExit} className="btn btn-primary">
            Exit Test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="test-runner">
      {/* Header */}
      <div className="test-header">
        <div className="header-left">
          <h1>Cognitive Aptitude Test</h1>
          <p className="candidate-name">Candidate: {candidateName}</p>
        </div>

        <div className="header-center">
          <Timer
            timeLeft={timer.timeLeft}
            formatTime={timer.formatTime}
            status={timer.status}
            percentageLeft={timer.percentageLeft}
          />
        </div>

        <div className="header-right">
          <button onClick={handleExit} className="btn btn-secondary btn-exit">
            Exit Test
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="test-content">
        {/* Question Panel */}
        <div className="question-panel">
          <QuestionDisplay
            question={session.currentQuestion}
            currentIndex={session.currentQuestionIndex}
            totalQuestions={session.totalQuestions}
            selectedAnswer={session.answers[session.currentQuestion?.id]}
            onAnswerSelect={handleAnswerSelect}
          />
        </div>

        {/* Navigation and Progress Sidebar */}
        <div className="sidebar">
          {/* Progress Stats */}
          <div className="progress-stats">
            <div className="stat">
              <span className="stat-label">Progress</span>
              <span className="stat-value">{session.progressPercentage}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Answered</span>
              <span className="stat-value">{session.answeredCount}/{session.totalQuestions}</span>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="question-navigator">
            <h3>Questions</h3>
            <div className="question-grid">
              {Array.from({ length: session.totalQuestions }).map((_, idx) => {
                const q = test.questions[idx];
                const isAnswered = !!session.answers[q.id];
                const isCurrent = idx === session.currentQuestionIndex;

                return (
                  <button
                    key={idx}
                    className={`question-nav-button ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''}`}
                    onClick={() => handleGoToQuestion(idx)}
                    title={`Question ${idx + 1}${isAnswered ? ' (answered)' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="submit-section">
            {!session.allQuestionsAnswered && (
              <p className="warning-text">
                ⚠️ Not all questions answered ({session.answeredCount}/{session.totalQuestions})
              </p>
            )}
            <button
              onClick={handleSubmitTest}
              className="btn btn-primary btn-submit"
              disabled={timer.isExpired}
            >
              Submit Test
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="test-footer">
        <button
          onClick={handlePrevQuestion}
          disabled={!session.canGoPrevious}
          className="btn btn-outline"
        >
          ← Previous
        </button>

        <div className="footer-center">
          Question {session.currentQuestionIndex + 1} of {session.totalQuestions}
        </div>

        <button
          onClick={handleNextQuestion}
          disabled={!session.canGoNext}
          className="btn btn-outline"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default TestRunner;
