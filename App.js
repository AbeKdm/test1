import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';

const App = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [intervals, setIntervals] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleLap = () => {
    if (isRunning) {
      const newInterval = {
        id: intervals.length + 1,
        time: time,
        lapTime: intervals.length === 0 ? time : time - intervals[intervals.length - 1].time,
      };
      setIntervals([...intervals, newInterval]);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setIntervals([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.timerContainer}>
        <Text style={styles.title}>Interval Timer</Text>
        <Text style={styles.timer}>{formatTime(time)}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.lapButton, !isRunning && styles.disabledButton]}
          onPress={handleLap}
          disabled={!isRunning}>
          <Text style={styles.buttonText}>Lap</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isRunning ? styles.stopButton : styles.startButton]}
          onPress={handleStartStop}>
          <Text style={styles.buttonText}>{isRunning ? 'Stop' : 'Start'}</Text>
        </TouchableOpacity>
      </View>

      {intervals.length > 0 && (
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      )}

      <ScrollView style={styles.intervalsContainer}>
        {intervals.length > 0 && (
          <View style={styles.intervalsHeader}>
            <Text style={styles.intervalsTitle}>Intervals</Text>
          </View>
        )}
        {intervals.map((interval, index) => (
          <View key={interval.id} style={styles.intervalRow}>
            <Text style={styles.intervalNumber}>#{interval.id}</Text>
            <Text style={styles.intervalTime}>{formatTime(interval.lapTime)}</Text>
            <Text style={styles.intervalTotal}>{formatTime(interval.time)}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 30,
    fontWeight: '300',
  },
  timer: {
    fontSize: 72,
    color: '#ffffff',
    fontWeight: '200',
    fontVariant: ['tabular-nums'],
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: 40,
    paddingVertical: 30,
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  startButton: {
    backgroundColor: '#0a4d0a',
    borderColor: '#0d7d0d',
  },
  stopButton: {
    backgroundColor: '#4d0a0a',
    borderColor: '#7d0d0d',
  },
  lapButton: {
    backgroundColor: '#2a2a2a',
    borderColor: '#4a4a4a',
  },
  disabledButton: {
    opacity: 0.3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '500',
  },
  resetButton: {
    alignSelf: 'center',
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginBottom: 20,
  },
  resetButtonText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '500',
  },
  intervalsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  intervalsHeader: {
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    marginBottom: 10,
  },
  intervalsTitle: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  intervalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  intervalNumber: {
    color: '#888',
    fontSize: 16,
    width: 50,
  },
  intervalTime: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
  intervalTotal: {
    color: '#888',
    fontSize: 16,
    width: 100,
    textAlign: 'right',
  },
});

export default App;
