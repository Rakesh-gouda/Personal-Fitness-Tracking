const express = require('express');
const cors = require('cors');

const createWorkoutRouter = require('../part-4-workout-tracking/routes');
const createNutritionProgressRoutes = require('../part-5-nutrition-progress/routes');
const { getProgressSummary } = require('../part-5-nutrition-progress/service');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Fitness Tracking API is running' });
});

// Dashboard summary (combines data from feature modules)
app.get('/api/dashboard', (req, res, next) => {
  try {
    const summary = getProgressSummary();
    res.json({
      totals: {
        workouts: summary.workoutStats.totalWorkouts,
        minutes: summary.workoutStats.totalMinutes,
        caloriesBurned: summary.workoutStats.totalCaloriesBurned,
        caloriesConsumed: summary.nutritionStats.totalCaloriesConsumed,
        netCalories: summary.netCalories,
      },
      workoutStats: summary.workoutStats,
      nutritionStats: summary.nutritionStats,
      recentDaily: summary.daily,
    });
  } catch (err) {
    next(err);
  }
});

const workoutRoutes = createWorkoutRouter(express);
const { nutritionRouter, progressRouter } = createNutritionProgressRoutes(express);

app.use('/api/workouts', workoutRoutes);
app.use('/api/nutrition', nutritionRouter);
app.use('/api/progress', progressRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Fitness Tracking API running on http://localhost:${PORT}`);
});
