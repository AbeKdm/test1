/**
 * Custom hook for managing countdown timer
 * Handles timer logic, auto-submission on expiration, and pause/resume
 */

import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (initialSeconds, onTimeExpired = null) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef(null);

  // Start timer countdown
  useEffect(() => {
    if (!isRunning || timeLeft <= 0) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      // Auto-submit when time expires
      if (timeLeft <= 0 && onTimeExpired) {
        onTimeExpired();
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          setIsRunning(false);
          if (onTimeExpired) {
            onTimeExpired();
          }
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning, timeLeft, onTimeExpired]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resume = useCallback(() => {
    setIsRunning(true);
  }, []);

  const reset = useCallback(() => {
    setTimeLeft(initialSeconds);
    setIsRunning(true);
  }, [initialSeconds]);

  // Format time as MM:SS
  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // Get percentage remaining
  const percentageLeft = (timeLeft / initialSeconds) * 100;

  // Determine timer status (warning at 25%, critical at 10%)
  const getTimerStatus = () => {
    if (timeLeft > initialSeconds * 0.25) return 'normal';
    if (timeLeft > initialSeconds * 0.1) return 'warning';
    return 'critical';
  };

  return {
    timeLeft,
    isRunning,
    pause,
    resume,
    reset,
    formatTime: formatTime(timeLeft),
    percentageLeft,
    status: getTimerStatus(),
    isExpired: timeLeft <= 0
  };
};
