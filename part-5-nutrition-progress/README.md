# Part 5 - Nutrition & Progress

**Owner:** Nutrition/Progress team member

This module handles nutrition logging and progress/summary calculations.

## Contents
- `routes.js` - Express routes for `/api/nutrition` and `/api/progress`
- `service.js` - nutrition logic, validation, and progress summary aggregation

## Endpoints
- `GET /api/nutrition` - list nutrition entries
- `POST /api/nutrition` - create a nutrition entry
- `DELETE /api/nutrition/:id` - delete a nutrition entry
- `GET /api/progress` - aggregated progress summary (workout + nutrition + daily)

## Nutrition payload example
```json
{
  "food": "Grilled Chicken Salad",
  "calories": 450,
  "protein": 35,
  "carbs": 20,
  "fat": 18,
  "date": "2026-04-10",
  "mealType": "Lunch"
}
```
