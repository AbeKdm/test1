/**
 * Question Display Component
 * Shows current question with multiple choice options
 */

import React from 'react';
import '../styles/QuestionDisplay.css';

export const QuestionDisplay = ({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  showReview = false,
  isCorrect = null,
  correctAnswer = null
}) => {
  if (!question) {
    return <div className="question-display error">Question not found</div>;
  }

  const getDifficultyLabel = (difficulty) => {
    return `Difficulty: Level ${difficulty}/10`;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      numerical_reasoning: '🔢 Numerical Reasoning',
      logical_reasoning: '🧠 Logical Reasoning',
      abstract_reasoning: '🎨 Abstract Reasoning',
      attention_to_detail: '👁️ Attention to Detail'
    };
    return labels[category] || category;
  };

  return (
    <div className="question-display">
      {/* Header with progress */}
      <div className="question-header">
        <div className="question-meta">
          <span className="question-number">Question {currentIndex + 1} of {totalQuestions}</span>
          <span className="question-category">{getCategoryLabel(question.category)}</span>
          <span className="question-difficulty">{getDifficultyLabel(question.difficulty)}</span>
        </div>
        <div className="progress-bar-small">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Text */}
      <div className="question-text">
        <h3>{question.question}</h3>
      </div>

      {/* Options */}
      <div className="options-container">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const optionText = question.option_text[option];
          const isCorrectOption = showReview && option === correctAnswer;
          const isIncorrectSelected = showReview && isSelected && !isCorrect;

          let className = 'option-button';
          if (isSelected) className += ' selected';
          if (showReview && isCorrectOption) className += ' correct';
          if (showReview && isIncorrectSelected) className += ' incorrect';

          return (
            <button
              key={option}
              className={className}
              onClick={() => !showReview && onAnswerSelect(option)}
              disabled={showReview}
            >
              <span className="option-letter">{option}</span>
              <span className="option-text">{optionText}</span>

              {showReview && isCorrectOption && (
                <span className="option-badge">✓ Correct</span>
              )}
              {showReview && isIncorrectSelected && (
                <span className="option-badge">✗ Your Answer</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Review Mode Explanation */}
      {showReview && question.explanation && (
        <div className="explanation-box">
          <h4>Explanation</h4>
          <p>{question.explanation}</p>
        </div>
      )}

      {/* Answer Status Indicator */}
      <div className="answer-status">
        {!showReview && selectedAnswer && (
          <span className="status-answered">✓ Answered</span>
        )}
        {!showReview && !selectedAnswer && (
          <span className="status-unanswered">○ Not answered</span>
        )}
        {showReview && isCorrect && (
          <span className="status-correct">✓ Correct Answer</span>
        )}
        {showReview && isCorrect === false && (
          <span className="status-incorrect">✗ Incorrect Answer</span>
        )}
      </div>
    </div>
  );
};

export default QuestionDisplay;
