export default function NutritionList({ entries, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Nutrition Log</h2>
          <p className="muted">Meals and snacks you've recorded.</p>
        </div>
        <span className="pill">{entries.length} total</span>
      </div>

      {entries.length === 0 ? (
        <p className="muted">No nutrition entries yet. Add your first meal above.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Meal</th>
                <th>Food</th>
                <th>Calories</th>
                <th>Protein</th>
                <th>Carbs</th>
                <th>Fat</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {entries.map((n) => (
                <tr key={n.id}>
                  <td>{n.date}</td>
                  <td><span className="tag tag-amber">{n.mealType}</span></td>
                  <td>{n.food}</td>
                  <td>{n.calories} kcal</td>
                  <td>{n.protein}g</td>
                  <td>{n.carbs}g</td>
                  <td>{n.fat}g</td>
                  <td className="align-right">
                    <button className="btn btn-ghost btn-danger-text" onClick={() => onDelete(n.id)}>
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
