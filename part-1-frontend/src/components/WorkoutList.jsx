import { useMemo, useState } from 'react';

const COLUMNS = [
  { key: 'date', label: 'Date', type: 'text', initialDirection: 'desc' },
  { key: 'type', label: 'Type', type: 'text', initialDirection: 'asc' },
  { key: 'durationMinutes', label: 'Duration', type: 'number', initialDirection: 'desc' },
  { key: 'caloriesBurned', label: 'Calories', type: 'number', initialDirection: 'desc' },
];

function compareWorkouts(a, b, column) {
  const left = a[column.key];
  const right = b[column.key];

  if (column.type === 'number') {
    return (Number(left) || 0) - (Number(right) || 0);
  }

  return String(left ?? '').localeCompare(String(right ?? ''));
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString();
}

export default function WorkoutList({ workouts, onDelete }) {
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' });
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const workoutTypes = useMemo(() => {
    const types = new Set(workouts.map((w) => w.type).filter(Boolean));
    return [...types].sort((a, b) => a.localeCompare(b));
  }, [workouts]);

  const visibleWorkouts = useMemo(() => {
    const term = query.trim().toLowerCase();

    return workouts.filter((workout) => {
      if (typeFilter !== 'all' && workout.type !== typeFilter) return false;
      if (!term) return true;

      const haystack = `${workout.type ?? ''} ${workout.notes ?? ''}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [workouts, query, typeFilter]);

  const sortedWorkouts = useMemo(() => {
    const column = COLUMNS.find((c) => c.key === sort.key) || COLUMNS[0];
    const direction = sort.direction === 'asc' ? 1 : -1;

    return [...visibleWorkouts].sort((a, b) => {
      const result = compareWorkouts(a, b, column);
      if (result !== 0) return result * direction;
      // Keep the order stable for equal values, newest date first.
      return String(b.date ?? '').localeCompare(String(a.date ?? ''));
    });
  }, [visibleWorkouts, sort]);

  const totals = useMemo(
    () =>
      visibleWorkouts.reduce(
        (acc, workout) => {
          acc.minutes += Number(workout.durationMinutes) || 0;
          acc.calories += Number(workout.caloriesBurned) || 0;
          return acc;
        },
        { minutes: 0, calories: 0 }
      ),
    [visibleWorkouts]
  );

  const hasFilters = query.trim() !== '' || typeFilter !== 'all';

  function handleSort(column) {
    setSort((current) => {
      if (current.key === column.key) {
        return {
          key: column.key,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key: column.key, direction: column.initialDirection };
    });
  }

  function clearFilters() {
    setQuery('');
    setTypeFilter('all');
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Workout History</h2>
          <p className="muted">Search, filter, and click a column heading to sort your logged workouts.</p>
        </div>
        <span className="pill">{workouts.length} total</span>
      </div>

      <div className="list-toolbar">
        <label className="toolbar-field toolbar-search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by workout type or notes"
          />
        </label>
        <label className="toolbar-field">
          <span>Workout type</span>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All types</option>
            {workoutTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        {hasFilters && (
          <button type="button" className="btn btn-ghost" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      <div className="list-summary">
        <span className="pill">
          {sortedWorkouts.length} of {workouts.length} shown
        </span>
        <span className="summary-chip">Total time: {formatNumber(totals.minutes)} min</span>
        <span className="summary-chip">Total burned: {formatNumber(totals.calories)} kcal</span>
      </div>

      {workouts.length === 0 ? (
        <p className="muted">No workouts yet. Log your first workout above.</p>
      ) : sortedWorkouts.length === 0 ? (
        <p className="muted">
          No workouts match your search. Try a different type or{' '}
          <button type="button" className="link-button" onClick={clearFilters}>
            clear the filters
          </button>
          .
        </p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {COLUMNS.map((column) => {
                  const isActive = sort.key === column.key;
                  return (
                    <th
                      key={column.key}
                      aria-sort={
                        isActive ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'
                      }
                    >
                      <button
                        type="button"
                        className={`th-sort ${isActive ? 'is-active' : ''}`}
                        onClick={() => handleSort(column)}
                      >
                        {column.label}
                        <span className="sort-arrow" aria-hidden="true">
                          {isActive ? (sort.direction === 'asc' ? '▲' : '▼') : '↕'}
                        </span>
                      </button>
                    </th>
                  );
                })}
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sortedWorkouts.map((w) => (
                <tr key={w.id}>
                  <td>{w.date}</td>
                  <td><span className="tag tag-teal">{w.type}</span></td>
                  <td>{w.durationMinutes} min</td>
                  <td>{w.caloriesBurned} kcal</td>
                  <td className="muted">{w.notes || '-'}</td>
                  <td className="align-right">
                    <button className="btn btn-ghost btn-danger-text" onClick={() => onDelete(w.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
