# Part 4 - Workout Tracking

**Owner:** Workout feature team member

This module handles workout logging and workout-related API routes.

## Contents
- `routes.js` - Express routes for `/api/workouts`
- `service.js` - workout business logic and validation

## Endpoints
- `GET /api/workouts` - list workouts (newest first)
- `GET /api/workouts?type=&from=&to=` - filter workouts by type and/or date range
- `GET /api/workouts/stats` - workout totals, averages and a per-type breakdown
- `POST /api/workouts` - create a workout
- `PUT /api/workouts/:id` - partially update a workout (send only the fields to change)
- `DELETE /api/workouts/:id` - delete a workout

## Filtering
`type` is a case-insensitive exact match, and `from` / `to` are inclusive `YYYY-MM-DD` dates.
Invalid or impossible dates (for example `2026-02-30`) return `400` with a descriptive message.

```bash
curl "http://localhost:5000/api/workouts?type=Running&from=2026-04-01&to=2026-04-30"
curl "http://localhost:5000/api/workouts/stats"
```

## Update payload example
Send any subset of the fields; everything else stays unchanged.
```json
{
  "durationMinutes": 35,
  "notes": "Ran 5k instead of 4k"
}
```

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
