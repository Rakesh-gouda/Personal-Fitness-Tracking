const WEEKLY_WORKOUT_GOAL = 4;

function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function startOfWeek(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const offset = (start.getDay() + 6) % 7; // Monday = 0
  start.setDate(start.getDate() - offset);
  return start;
}

function countWeeklyWorkouts(daily) {
  const weekStart = toDateKey(startOfWeek(new Date()));
  const today = toDateKey(new Date());
  return daily
    .filter((day) => day.date >= weekStart && day.date <= today)
    .reduce((sum, day) => sum + (Number(day.workouts) || 0), 0);
}

function computeStreak(daily) {
  const activeDays = new Set(
    daily.filter((day) => (Number(day.workouts) || 0) > 0).map((day) => day.date)
  );

  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  // Allow the streak to stay alive if today has not been logged yet.
  if (!activeDays.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (activeDays.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export default function Dashboard({ dashboard }) {
  const totals = dashboard?.totals || {};
  const recent = dashboard?.recentDaily || [];

  const weeklyWorkouts = countWeeklyWorkouts(recent);
  const goalPercent = Math.min(100, Math.round((weeklyWorkouts / WEEKLY_WORKOUT_GOAL) * 100));
  const goalReached = weeklyWorkouts >= WEEKLY_WORKOUT_GOAL;
  const streak = computeStreak(recent);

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

      <section className="goal-grid">
        <div className="panel goal-card">
          <div className="panel-head">
            <div>
              <h2>Weekly Goal</h2>
              <p className="muted">Log {WEEKLY_WORKOUT_GOAL} workouts this week.</p>
            </div>
            <span className={`pill ${goalReached ? 'pill-done' : ''}`}>{goalPercent}%</span>
          </div>
          <div className="goal-values">
            <p className="goal-big">
              {weeklyWorkouts}
              <span className="goal-of">/ {WEEKLY_WORKOUT_GOAL}</span>
            </p>
            <p className="muted small">
              {goalReached
                ? 'Goal reached — great work!'
                : `${WEEKLY_WORKOUT_GOAL - weeklyWorkouts} more to go`}
            </p>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Weekly workout goal progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={goalPercent}
          >
            <div
              className={`progress-fill ${goalReached ? 'is-complete' : ''}`}
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>

        <div className="panel goal-card">
          <div className="panel-head">
            <div>
              <h2>Current Streak</h2>
              <p className="muted">Consecutive days with a logged workout.</p>
            </div>
            <span className={`pill ${streak > 0 ? 'pill-done' : ''}`}>
              {streak > 0 ? 'Active' : 'Rest day'}
            </span>
          </div>
          <div className="goal-values">
            <p className="goal-big">
              {streak}
              <span className="goal-of">day{streak === 1 ? '' : 's'}</span>
            </p>
            <p className="muted small">
              {streak > 0
                ? 'Keep the momentum going!'
                : 'Log a workout today to start a streak.'}
            </p>
          </div>
        </div>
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
