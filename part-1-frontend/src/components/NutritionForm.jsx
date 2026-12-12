import { useState } from 'react';

const initial = {
  food: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  date: new Date().toISOString().slice(0, 10),
  mealType: 'Breakfast',
};

export default function NutritionForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    await onAdd({
      ...form,
      calories: Number(form.calories),
      protein: Number(form.protein || 0),
      carbs: Number(form.carbs || 0),
      fat: Number(form.fat || 0),
    });
    setSubmitting(false);
    setForm((f) => ({ ...initial, date: f.date, mealType: f.mealType }));
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Log Nutrition</h2>
          <p className="muted">Track meals and calories to understand your daily intake.</p>
        </div>
      </div>
      <form className="form-grid" onSubmit={submit}>
        <label className="field">
          <span>Food</span>
          <input name="food" value={form.food} onChange={update} placeholder="e.g. Chicken salad" required />
        </label>
        <label className="field">
          <span>Meal type</span>
          <select name="mealType" value={form.mealType} onChange={update}>
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snack</option>
          </select>
        </label>
        <label className="field">
          <span>Calories</span>
          <input name="calories" type="number" min="1" value={form.calories} onChange={update} placeholder="400" required />
        </label>
        <label className="field">
          <span>Date</span>
          <input name="date" type="date" value={form.date} onChange={update} required />
        </label>
        <label className="field">
          <span>Protein (g)</span>
          <input name="protein" type="number" min="0" value={form.protein} onChange={update} placeholder="30" />
        </label>
        <label className="field">
          <span>Carbs (g)</span>
          <input name="carbs" type="number" min="0" value={form.carbs} onChange={update} placeholder="40" />
        </label>
        <label className="field">
          <span>Fat (g)</span>
          <input name="fat" type="number" min="0" value={form.fat} onChange={update} placeholder="10" />
        </label>
        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Entry'}
          </button>
        </div>
      </form>
    </section>
  );
}
