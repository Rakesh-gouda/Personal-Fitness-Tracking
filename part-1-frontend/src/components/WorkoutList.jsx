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

export default function WorkoutList({ workouts, onDelete }) {
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' });

  const sortedWorkouts = useMemo(() => {
    const column = COLUMNS.find((c) => c.key === sort.key) || COLUMNS[0];
    const direction = sort.direction === 'asc' ? 1 : -1;

    return [...workouts].sort((a, b) => {
      const result = compareWorkouts(a, b, column);
      if (result !== 0) return result * direction;
      // Keep the order stable for equal values, newest date first.
      return String(b.date ?? '').localeCompare(String(a.date ?? ''));
    });
  }, [workouts, sort]);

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

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Workout History</h2>
          <p className="muted">Click a column heading to sort your logged workouts.</p>
        </div>
        <span className="pill">{workouts.length} total</span>
      </div>

      {workouts.length === 0 ? (
        <p className="muted">No workouts yet. Log your first workout above.</p>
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
