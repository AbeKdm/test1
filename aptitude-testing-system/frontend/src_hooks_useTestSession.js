/**
 * Custom hook for managing test session state
 * Handles question navigation, answer tracking, and session management
 */

import { useState, useCallback, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useTestSession = (testData, onSessionComplete = null) => {
  const [sessionId] = useState(uuidv4());
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const startTimeRef = useRef(Date.now());
  const questionStartTimeRef = useRef({});

  // Initialize question start times
  if (testData?.questions) {
    testData.questions.forEach((q, idx) => {
      if (!questionStartTimeRef.current[idx]) {
        questionStartTimeRef.current[idx] = Date.now();
      }
    });
  }

  const currentQuestion = testData?.questions?.[currentQuestionIndex];
  const totalQuestions = testData?.questions?.length || 0;
  const answeredCount = Object.keys(answers).length;

  // Record answer for current question
  const answerQuestion = useCallback((selectedOption) => {
    const questionId = currentQuestion.id;
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  }, [currentQuestion]);

  // Move to next question
  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex, totalQuestions]);

  // Move to previous question
  const prevQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  // Jump to specific question
  const goToQuestion = useCallback((index) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentQuestionIndex(index);
    }
  }, [totalQuestions]);

  // Calculate time spent on question
  const getQuestionTimeSpent = useCallback((questionIndex) => {
    const startTime = questionStartTimeRef.current[questionIndex] || Date.now();
    const nextStartTime = questionStartTimeRef.current[questionIndex + 1] || Date.now();
    return Math.round((nextStartTime - startTime) / 1000);
  }, []);

  // Submit test
  const submitTest = useCallback(() => {
    setIsSubmitted(true);

    // Prepare submission data
    const submissionData = {
      sessionId,
      answers: Object.entries(answers).map(([questionId, answer]) => {
        const qIndex = testData.questions.findIndex(q => q.id === questionId);
        return {
          question_id: questionId,
          answer: answer,
          time_spent_seconds: getQuestionTimeSpent(qIndex)
        };
      }),
      totalDuration: Math.round((Date.now() - startTimeRef.current) / 1000)
    };

    if (onSessionComplete) {
      onSessionComplete(submissionData);
    }

    return submissionData;
  }, [answers, sessionId, testData, getQuestionTimeSpent, onSessionComplete]);

  // Calculate progress percentage
  const progressPercentage = totalQuestions > 0
    ? Math.round((currentQuestionIndex + 1) / totalQuestions * 100)
    : 0;

  // Check if current question is answered
  const isCurrentQuestionAnswered = currentQuestion
    ? !!answers[currentQuestion.id]
    : false;

  return {
    sessionId,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    answers,
    answeredCount,
    isSubmitted,
    progressPercentage,
    isCurrentQuestionAnswered,
    answerQuestion,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitTest,
    getQuestionTimeSpent,
    canGoPrevious: currentQuestionIndex > 0,
    canGoNext: currentQuestionIndex < totalQuestions - 1,
    allQuestionsAnswered: answeredCount === totalQuestions
  };
};
