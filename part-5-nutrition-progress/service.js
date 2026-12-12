const { getCollection, setCollection, generateId } = require('../part-3-database/db');
const { getWorkoutStats } = require('../part-4-workout-tracking/service');

function listNutrition() {
  return getCollection('nutrition').sort((a, b) => (a.date < b.date ? 1 : -1));
}

function addNutrition(payload) {
  const nutrition = getCollection('nutrition');
  const entry = {
    id: generateId('n'),
    food: String(payload.food || '').trim(),
    calories: Number(payload.calories) || 0,
    protein: Number(payload.protein) || 0,
    carbs: Number(payload.carbs) || 0,
    fat: Number(payload.fat) || 0,
    date: payload.date || new Date().toISOString().slice(0, 10),
    mealType: String(payload.mealType || 'Meal').trim(),
  };

  if (!entry.food) {
    const err = new Error('Food name is required');
    err.status = 400;
    throw err;
  }
  if (entry.calories <= 0) {
    const err = new Error('Calories must be greater than 0');
    err.status = 400;
    throw err;
  }

  nutrition.push(entry);
  setCollection('nutrition', nutrition);
  return entry;
}

function deleteNutrition(id) {
  const nutrition = getCollection('nutrition');
  const next = nutrition.filter((n) => n.id !== id);
  if (next.length === nutrition.length) {
    const err = new Error('Nutrition entry not found');
    err.status = 404;
    throw err;
  }
  setCollection('nutrition', next);
  return { success: true };
}

function getNutritionStats() {
  const nutrition = getCollection('nutrition');
  const totalEntries = nutrition.length;
  const totalCaloriesConsumed = nutrition.reduce((sum, n) => sum + (Number(n.calories) || 0), 0);
  const totalProtein = nutrition.reduce((sum, n) => sum + (Number(n.protein) || 0), 0);
  const totalCarbs = nutrition.reduce((sum, n) => sum + (Number(n.carbs) || 0), 0);
  const totalFat = nutrition.reduce((sum, n) => sum + (Number(n.fat) || 0), 0);
  return { totalEntries, totalCaloriesConsumed, totalProtein, totalCarbs, totalFat };
}

function getProgressSummary() {
  const workoutStats = getWorkoutStats();
  const nutritionStats = getNutritionStats();
  const netCalories = nutritionStats.totalCaloriesConsumed - workoutStats.totalCaloriesBurned;

  const workouts = getCollection('workouts');
  const nutrition = getCollection('nutrition');

  // Build a simple per-day summary (last 7 dates present)
  const byDate = {};
  for (const w of workouts) {
    byDate[w.date] = byDate[w.date] || { date: w.date, caloriesBurned: 0, caloriesConsumed: 0, workouts: 0, meals: 0 };
    byDate[w.date].caloriesBurned += Number(w.caloriesBurned) || 0;
    byDate[w.date].workouts += 1;
  }
  for (const n of nutrition) {
    byDate[n.date] = byDate[n.date] || { date: n.date, caloriesBurned: 0, caloriesConsumed: 0, workouts: 0, meals: 0 };
    byDate[n.date].caloriesConsumed += Number(n.calories) || 0;
    byDate[n.date].meals += 1;
  }

  const daily = Object.values(byDate)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 7)
    .reverse();

  return {
    workoutStats,
    nutritionStats,
    netCalories,
    daily,
  };
}

module.exports = {
  listNutrition,
  addNutrition,
  deleteNutrition,
  getNutritionStats,
  getProgressSummary,
};
