import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import Dashboard from './components/Dashboard';
import WorkoutForm from './components/WorkoutForm';
import WorkoutList from './components/WorkoutList';
import NutritionForm from './components/NutritionForm';
import NutritionList from './components/NutritionList';
import ProgressPanel from './components/ProgressPanel';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'workouts', label: 'Workouts' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'progress', label: 'Progress' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [workouts, setWorkouts] = useState([]);
  const [nutrition, setNutrition] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadAll() {
    setLoading(true);
    setError('');
    try {
      const [d, w, n, p] = await Promise.all([
        api.getDashboard(),
        api.getWorkouts(),
        api.getNutrition(),
        api.getProgress(),
      ]);
      setDashboard(d);
      setWorkouts(w);
      setNutrition(n);
      setProgress(p);
    } catch (err) {
      setError(err.message || 'Failed to load data. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function flash(message) {
    setNotice(message);
    setTimeout(() => setNotice(''), 2200);
  }

  async function handleAddWorkout(payload) {
    try {
      await api.addWorkout(payload);
      flash('Workout added.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteWorkout(id) {
    try {
      await api.deleteWorkout(id);
      flash('Workout deleted.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddNutrition(payload) {
    try {
      await api.addNutrition(payload);
      flash('Nutrition entry added.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteNutrition(id) {
    try {
      await api.deleteNutrition(id);
      flash('Nutrition entry deleted.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  }

  const todayLabel = useMemo(() => new Date().toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }), []);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">FT</div>
          <div>
            <p className="brand-name">FitTrack</p>
            <p className="brand-sub">Fitness Tracking</p>
          </div>
        </div>

        <nav className="nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-dot" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-foot">
          <p className="muted small">Team project</p>
          <p className="small">5-part modular build</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Your health, at a glance</p>
            <h1 className="page-title">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h1>
            <p className="muted">{todayLabel}</p>
          </div>
          <button className="btn btn-secondary" onClick={loadAll} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </header>

        {error && <div className="banner banner-error">{error}</div>}
        {notice && <div className="banner banner-success">{notice}</div>}

        {loading && !dashboard ? (
          <div className="loading-card">
            <div className="spinner" />
            <p>Loading your fitness data...</p>
            <p className="muted small">If this takes long, start the backend in <code>part-2-backend</code>.</p>
          </div>
        ) : (
          <div className="content">
            {activeTab === 'dashboard' && <Dashboard dashboard={dashboard} />}

            {activeTab === 'workouts' && (
              <div className="stack">
                <WorkoutForm onAdd={handleAddWorkout} />
                <WorkoutList workouts={workouts} onDelete={handleDeleteWorkout} />
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="stack">
                <NutritionForm onAdd={handleAddNutrition} />
                <NutritionList entries={nutrition} onDelete={handleDeleteNutrition} />
              </div>
            )}

            {activeTab === 'progress' && <ProgressPanel progress={progress} />}
          </div>
        )}
      </main>
    </div>
  );
}
