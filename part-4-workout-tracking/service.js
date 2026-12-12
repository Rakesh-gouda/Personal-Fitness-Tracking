const { getCollection, setCollection, generateId } = require('../part-3-database/db');

function listWorkouts() {
  return getCollection('workouts').sort((a, b) => (a.date < b.date ? 1 : -1));
}

function addWorkout(payload) {
  const workouts = getCollection('workouts');
  const workout = {
    id: generateId('w'),
    type: String(payload.type || 'Workout').trim(),
    durationMinutes: Number(payload.durationMinutes) || 0,
    caloriesBurned: Number(payload.caloriesBurned) || 0,
    date: payload.date || new Date().toISOString().slice(0, 10),
    notes: String(payload.notes || '').trim(),
  };

  if (!workout.type) {
    const err = new Error('Workout type is required');
    err.status = 400;
    throw err;
  }
  if (workout.durationMinutes <= 0) {
    const err = new Error('Duration must be greater than 0');
    err.status = 400;
    throw err;
  }

  workouts.push(workout);
  setCollection('workouts', workouts);
  return workout;
}

function deleteWorkout(id) {
  const workouts = getCollection('workouts');
  const next = workouts.filter((w) => w.id !== id);
  if (next.length === workouts.length) {
    const err = new Error('Workout not found');
    err.status = 404;
    throw err;
  }
  setCollection('workouts', next);
  return { success: true };
}

function getWorkoutStats() {
  const workouts = getCollection('workouts');
  const totalWorkouts = workouts.length;
  const totalMinutes = workouts.reduce((sum, w) => sum + (Number(w.durationMinutes) || 0), 0);
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + (Number(w.caloriesBurned) || 0), 0);
  return { totalWorkouts, totalMinutes, totalCaloriesBurned };
}

module.exports = {
  listWorkouts,
  addWorkout,
  deleteWorkout,
  getWorkoutStats,
};
