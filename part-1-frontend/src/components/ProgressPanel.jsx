export default function ProgressPanel({ progress }) {
  const workoutStats = progress?.workoutStats || {};
  const nutritionStats = progress?.nutritionStats || {};
  const daily = progress?.daily || [];
  const net = progress?.netCalories ?? 0;

  const maxVal = Math.max(
    1,
    ...daily.flatMap((d) => [d.caloriesBurned || 0, d.caloriesConsumed || 0])
  );

  return (
    <div className="stack">
      <section className="stats-grid stats-grid-4">
        <div className="stat-card tone-teal">
          <p className="stat-label">Total Workouts</p>
          <p className="stat-value">{workoutStats.totalWorkouts ?? 0}<span className="stat-unit">sessions</span></p>
        </div>
        <div className="stat-card tone-coral">
          <p className="stat-label">Burned</p>
          <p className="stat-value">{workoutStats.totalCaloriesBurned ?? 0}<span className="stat-unit">kcal</span></p>
        </div>
        <div className="stat-card tone-amber">
          <p className="stat-label">Consumed</p>
          <p className="stat-value">{nutritionStats.totalCaloriesConsumed ?? 0}<span className="stat-unit">kcal</span></p>
        </div>
        <div className={`stat-card ${net > 0 ? 'tone-amber' : 'tone-green'}`}>
          <p className="stat-label">Net Calories</p>
          <p className="stat-value">{net}<span className="stat-unit">kcal</span></p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Daily Calorie Trend</h2>
            <p className="muted">Consumed vs burned over your recent logged days.</p>
          </div>
          <div className="legend">
            <span className="legend-item"><span className="swatch swatch-amber"></span>Consumed</span>
            <span className="legend-item"><span className="swatch swatch-teal"></span>Burned</span>
          </div>
        </div>

        {daily.length === 0 ? (
          <p className="muted">No daily data yet. Log workouts and meals to see your trend.</p>
        ) : (
          <div className="chart">
            {daily.map((d) => (
              <div className="chart-col" key={d.date}>
                <div className="chart-bars">
                  <div
                    className="bar bar-amber"
                    style={{ height: `${Math.max(4, (d.caloriesConsumed / maxVal) * 180)}px` }}
                    title={`Consumed: ${d.caloriesConsumed}`}
                  >
                    <span className="bar-value">{d.caloriesConsumed}</span>
                  </div>
                  <div
                    className="bar bar-teal"
                    style={{ height: `${Math.max(4, (d.caloriesBurned / maxVal) * 180)}px` }}
                    title={`Burned: ${d.caloriesBurned}`}
                  >
                    <span className="bar-value">{d.caloriesBurned}</span>
                  </div>
                </div>
                <p className="chart-label">{d.date.slice(5)}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Macro Totals</h2>
            <p className="muted">Total macronutrients from logged nutrition entries.</p>
          </div>
        </div>
        <div className="macro-grid">
          <div className="macro-item">
            <p className="macro-value">{nutritionStats.totalProtein ?? 0}g</p>
            <p className="muted">Protein</p>
          </div>
          <div className="macro-item">
            <p className="macro-value">{nutritionStats.totalCarbs ?? 0}g</p>
            <p className="muted">Carbs</p>
          </div>
          <div className="macro-item">
            <p className="macro-value">{nutritionStats.totalFat ?? 0}g</p>
            <p className="muted">Fat</p>
          </div>
          <div className="macro-item">
            <p className="macro-value">{nutritionStats.totalEntries ?? 0}</p>
            <p className="muted">Meals logged</p>
          </div>
        </div>
      </section>
    </div>
  );
}
