# Part 1 - Frontend (UI)

**Owner:** Frontend team member

This folder contains the React (Vite) frontend for the Fitness Tracking app.

## Features
- Dashboard with summary stats
- Workout logging form and history list
- Nutrition logging form and history list
- Progress view with calorie trend and macro totals
- Responsive layout (desktop + mobile)

## Run
```bash
npm install
npm run dev
```
App: `http://localhost:5173`

## Configuration
The API base URL is set in `src/api.js`:
```js
const API_BASE = 'http://localhost:5000/api';
```
Make sure the backend (`part-2-backend`) is running.

## Structure
- `src/App.jsx` - main app state and tab navigation
- `src/api.js` - API client
- `src/components/` - UI components
- `src/styles/app.css` - styles
