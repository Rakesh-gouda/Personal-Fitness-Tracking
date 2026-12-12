# Part 4 - Workout Tracking

**Owner:** Workout feature team member

This module handles workout logging and workout-related API routes.

## Contents
- `routes.js` - Express routes for `/api/workouts`
- `service.js` - workout business logic and validation

## Endpoints
- `GET /api/workouts` - list workouts (newest first)
- `POST /api/workouts` - create a workout
- `DELETE /api/workouts/:id` - delete a workout

## Workout payload example
```json
{
  "type": "Running",
  "durationMinutes": 30,
  "caloriesBurned": 280,
  "date": "2026-04-10",
  "notes": "Morning run"
}
```
