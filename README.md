# Interval Timer - React Native App

A simple and elegant interval timer app for iPhone built with React Native.

## Features

- **Start/Stop Timer**: Control the timer with a single button
- **Lap Intervals**: Record multiple intervals while the timer is running
- **Reset**: Clear all intervals and reset the timer
- **Clean UI**: Dark mode interface optimized for iOS

## How to Use

1. **Start**: Tap the green "Start" button to begin timing
2. **Lap**: While running, tap "Lap" to record an interval
3. **Stop**: Tap the red "Stop" button to pause the timer
4. **Reset**: Tap "Reset" to clear all intervals and start fresh

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- Xcode (for iOS development)
- CocoaPods (for iOS dependencies)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install iOS dependencies:
```bash
cd ios && pod install && cd ..
```

### Running on iOS

```bash
npm run ios
```

Or open `ios/IntervalTimer.xcworkspace` in Xcode and run from there.

## App Structure

- `App.js` - Main component with timer logic and UI
- `index.js` - Entry point
- `package.json` - Dependencies and scripts
- `app.json` - App configuration

## Timer Display

The timer shows time in MM:SS.MS format:
- Minutes : Seconds . Centiseconds

Each recorded interval shows:
- Interval number
- Lap time (time for that specific interval)
- Total time (cumulative time)

## License

MIT
