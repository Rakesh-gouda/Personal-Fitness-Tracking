# Part 2 - Backend API

**Owner:** Backend team member

This folder contains the Express server that exposes the Fitness Tracking REST API.

## Responsibilities
- App setup (Express, CORS, JSON parsing)
- Route mounting for feature modules
- Health and dashboard endpoints
- Central error handling

## Run
```bash
npm install
npm run dev
```
Server: `http://localhost:5000`

## Endpoints
- `GET /api/health`
- `GET /api/dashboard`
- `GET/POST/DELETE /api/workouts` (from part-4)
- `GET /api/workouts/stats` and `PUT /api/workouts/:id` (from part-4)
- `GET/POST/DELETE /api/nutrition` (from part-5)
- `GET /api/progress` (from part-5)

## Notes
This backend imports feature modules from `part-4-workout-tracking` and `part-5-nutrition-progress`, and data helpers from `part-3-database`. Keep folder names/structure intact when sharing the repo.