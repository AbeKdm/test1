/**
 * Timer Component
 * Displays countdown timer with visual warning indicators
 */

import React from 'react';
import '../styles/Timer.css';

export const Timer = ({ timeLeft, formatTime, status, percentageLeft }) => {
  // Status colors: normal (green), warning (yellow), critical (red)
  const getStatusColor = () => {
    switch (status) {
      case 'normal':
        return '#4CAF50';
      case 'warning':
        return '#FFC107';
      case 'critical':
        return '#F44336';
      default:
        return '#4CAF50';
    }
  };

  return (
    <div className={`timer timer-${status}`}>
      <div className="timer-display" style={{ color: getStatusColor() }}>
        <div className="timer-text">{formatTime}</div>
        <div className="timer-label">Time Remaining</div>
      </div>

      {/* Progress bar */}
      <div className="timer-progress-container">
        <div
          className="timer-progress-bar"
          style={{
            width: `${percentageLeft}%`,
            backgroundColor: getStatusColor(),
            transition: 'width 0.3s ease, background-color 0.3s ease',
          }}
        />
      </div>

      {/* Warning message */}
      {status === 'critical' && (
        <div className="timer-warning">
          ⚠️ Time is running out!
        </div>
      )}
      {status === 'warning' && (
        <div className="timer-warning">
          ⏱️ Less than 3 minutes remaining
        </div>
      )}
    </div>
  );
};

export default Timer;
