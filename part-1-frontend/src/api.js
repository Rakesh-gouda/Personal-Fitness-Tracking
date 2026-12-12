const API_BASE = 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getDashboard: () => request('/dashboard'),
  getWorkouts: () => request('/workouts'),
  addWorkout: (payload) => request('/workouts', { method: 'POST', body: JSON.stringify(payload) }),
  deleteWorkout: (id) => request(`/workouts/${id}`, { method: 'DELETE' }),
  getNutrition: () => request('/nutrition'),
  addNutrition: (payload) => request('/nutrition', { method: 'POST', body: JSON.stringify(payload) }),
  deleteNutrition: (id) => request(`/nutrition/${id}`, { method: 'DELETE' }),
  getProgress: () => request('/progress'),
};
