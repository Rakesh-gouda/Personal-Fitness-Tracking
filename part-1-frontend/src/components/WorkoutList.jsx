export default function WorkoutList({ workouts, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Workout History</h2>
          <p className="muted">Your logged workouts, newest first.</p>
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
                <th>Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Calories</th>
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {workouts.map((w) => (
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
