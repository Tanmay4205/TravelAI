# AI Travel Planner

A React Native Expo application that uses the Gemini API to generate personalized travel plans based on user input. It also allows users to save their favorite trips locally using AsyncStorage.

## Features

- **Home Screen**: Send a natural language prompt (e.g., "Delhi to Manali trip 4 days budget") to generate a specialized travel plan.
- **Card-Based UI**: Displays your travel plan parsed dynamically into beautifully separated cards (e.g., Trip Overview, Day-by-Day Itinerary, Places to Visit, Budget Hotel Suggestions, etc.).
- **Save Trips**: Save any generated itinerary offline to your device using AsyncStorage.
- **Saved Trips Screen**: Browse the history of all the trips you generate and revisit them at any time.

## Tech Stack

- React Native & Expo
- React Navigation (Native Stack)
- AsyncStorage
- `@google/generative-ai` SDK
- Axios (available, but Gemini SDK used for cleaner integration)

## How to Run

### 1. Install Dependencies
Make sure you are in the project root directory, then run:
```bash
npm install
```

### 2. Set Up Your API Key
In `src/services/geminiApi.js`, either replace `'YOUR_GEMINI_API_KEY'` with the actual Gemini API key, or create a `.env` file at the root of the project:
```env
EXPO_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Start the Application
Start the Expo development server:
```bash
npx expo start
```
From there, you can scan the QR Code using the **Expo Go** app on iOS/Android, or press `a` or `i` to launch in the Android Emulator or iOS Simulator.
