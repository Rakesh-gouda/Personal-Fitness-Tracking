export default function Dashboard({ dashboard }) {
  const totals = dashboard?.totals || {};
  const recent = dashboard?.recentDaily || [];

  const cards = [
    { label: 'Workouts', value: totals.workouts ?? 0, unit: 'sessions', tone: 'teal' },
    { label: 'Minutes Active', value: totals.minutes ?? 0, unit: 'min', tone: 'blue' },
    { label: 'Calories Burned', value: totals.caloriesBurned ?? 0, unit: 'kcal', tone: 'coral' },
    { label: 'Calories Consumed', value: totals.caloriesConsumed ?? 0, unit: 'kcal', tone: 'amber' },
    { label: 'Net Calories', value: totals.netCalories ?? 0, unit: 'kcal', tone: (totals.netCalories ?? 0) > 0 ? 'amber' : 'green' },
  ];

  return (
    <div className="stack">
      <section className="stats-grid">
        {cards.map((c) => (
          <div key={c.label} className={`stat-card tone-${c.tone}`}>
            <p className="stat-label">{c.label}</p>
            <p className="stat-value">
              {c.value}
              <span className="stat-unit">{c.unit}</span>
            </p>
          </div>
        ))}
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Recent Daily Activity</h2>
            <p className="muted">A quick look at your recent logged days.</p>
          </div>
        </div>

        {recent.length === 0 ? (
          <p className="muted">No activity logged yet. Add a workout or meal to get started.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Workouts</th>
                  <th>Calories Burned</th>
                  <th>Meals</th>
                  <th>Calories Consumed</th>
                  <th>Net</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((day) => {
                  const net = (day.caloriesConsumed || 0) - (day.caloriesBurned || 0);
                  return (
                    <tr key={day.date}>
                      <td>{day.date}</td>
                      <td>{day.workouts}</td>
                      <td>{day.caloriesBurned}</td>
                      <td>{day.meals}</td>
                      <td>{day.caloriesConsumed}</td>
                      <td className={net > 0 ? 'text-amber' : 'text-green'}>{net}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
