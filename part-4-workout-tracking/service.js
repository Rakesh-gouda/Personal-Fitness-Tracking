const { getCollection, setCollection, generateId } = require('../part-3-database/db');

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Create an HTTP-ready error so the central error handler can return the right status.
 */
function createError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

/**
 * A date is valid when it matches YYYY-MM-DD and is a real calendar date
 * (so "2026-02-30" is rejected instead of silently rolling over).
 */
function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function sortNewestFirst(workouts) {
  return workouts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * List workouts, optionally filtered by type and/or a date range.
 *
 * @param {{ type?: string, from?: string, to?: string }} [filters]
 */
function listWorkouts(filters = {}) {
  const type = String(filters.type || '').trim().toLowerCase();
  const from = String(filters.from || '').trim();
  const to = String(filters.to || '').trim();

  if (from && !isValidDate(from)) {
    throw createError('"from" must be a valid date (YYYY-MM-DD)', 400);
  }
  if (to && !isValidDate(to)) {
    throw createError('"to" must be a valid date (YYYY-MM-DD)', 400);
  }
  if (from && to && from > to) {
    throw createError('"from" must be before or equal to "to"', 400);
  }

  return sortNewestFirst(
    getCollection('workouts').filter((workout) => {
      const matchesType = !type || String(workout.type || '').toLowerCase() === type;
      const matchesFrom = !from || workout.date >= from;
      const matchesTo = !to || workout.date <= to;
      return matchesType && matchesFrom && matchesTo;
    })
  );
}

function addWorkout(payload) {
  const workouts = getCollection('workouts');
  const date = payload.date || new Date().toISOString().slice(0, 10);
  const workout = {
    id: generateId('w'),
    type: String(payload.type || 'Workout').trim(),
    durationMinutes: Number(payload.durationMinutes) || 0,
    caloriesBurned: Number(payload.caloriesBurned) || 0,
    date,
    notes: String(payload.notes || '').trim(),
  };

  if (!workout.type) {
    throw createError('Workout type is required', 400);
  }
  if (workout.durationMinutes <= 0) {
    throw createError('Duration must be greater than 0', 400);
  }
  if (!isValidDate(workout.date)) {
    throw createError('Date must be a valid date (YYYY-MM-DD)', 400);
  }

  workouts.push(workout);
  setCollection('workouts', workouts);
  return workout;
}

/**
 * Partially update an existing workout. Only the provided fields are changed,
 * so callers can send just the values they want to fix.
 */
function updateWorkout(id, payload = {}) {
  const workouts = getCollection('workouts');
  const index = workouts.findIndex((workout) => workout.id === id);
  if (index === -1) {
    throw createError('Workout not found', 404);
  }

  const current = workouts[index];
  const updated = { ...current };

  if (payload.type !== undefined) {
    updated.type = String(payload.type).trim();
    if (!updated.type) {
      throw createError('Workout type is required', 400);
    }
  }

  if (payload.durationMinutes !== undefined) {
    updated.durationMinutes = Number(payload.durationMinutes);
    if (!Number.isFinite(updated.durationMinutes) || updated.durationMinutes <= 0) {
      throw createError('Duration must be greater than 0', 400);
    }
  }

  if (payload.caloriesBurned !== undefined) {
    updated.caloriesBurned = Number(payload.caloriesBurned);
    if (!Number.isFinite(updated.caloriesBurned) || updated.caloriesBurned < 0) {
      throw createError('Calories burned cannot be negative', 400);
    }
  }

  if (payload.date !== undefined) {
    updated.date = String(payload.date).trim();
    if (!isValidDate(updated.date)) {
      throw createError('Date must be a valid date (YYYY-MM-DD)', 400);
    }
  }

  if (payload.notes !== undefined) {
    updated.notes = String(payload.notes || '').trim();
  }

  workouts[index] = updated;
  setCollection('workouts', workouts);
  return updated;
}

function deleteWorkout(id) {
  const workouts = getCollection('workouts');
  const next = workouts.filter((w) => w.id !== id);
  if (next.length === workouts.length) {
    throw createError('Workout not found', 404);
  }
  setCollection('workouts', next);
  return { success: true };
}

function getWorkoutStats() {
  const workouts = getCollection('workouts');
  const totalWorkouts = workouts.length;
  const totalMinutes = workouts.reduce((sum, w) => sum + (Number(w.durationMinutes) || 0), 0);
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + (Number(w.caloriesBurned) || 0), 0);

  const byType = workouts.reduce((acc, w) => {
    const key = String(w.type || 'Workout').trim() || 'Workout';
    acc[key] = acc[key] || { workouts: 0, minutes: 0, caloriesBurned: 0 };
    acc[key].workouts += 1;
    acc[key].minutes += Number(w.durationMinutes) || 0;
    acc[key].caloriesBurned += Number(w.caloriesBurned) || 0;
    return acc;
  }, {});

  return {
    totalWorkouts,
    totalMinutes,
    totalCaloriesBurned,
    averageMinutes: totalWorkouts ? Math.round((totalMinutes / totalWorkouts) * 10) / 10 : 0,
    averageCaloriesBurned: totalWorkouts ? Math.round((totalCaloriesBurned / totalWorkouts) * 10) / 10 : 0,
    byType,
  };
}

module.exports = {
  isValidDate,
  listWorkouts,
  addWorkout,
  updateWorkout,
  deleteWorkout,
  getWorkoutStats,
};
