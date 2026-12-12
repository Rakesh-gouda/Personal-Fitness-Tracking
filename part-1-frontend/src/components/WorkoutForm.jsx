import { useState } from 'react';

const initial = {
  type: '',
  durationMinutes: '',
  caloriesBurned: '',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
};

export default function WorkoutForm({ onAdd }) {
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
      durationMinutes: Number(form.durationMinutes),
      caloriesBurned: Number(form.caloriesBurned),
    });
    setSubmitting(false);
    setForm((f) => ({ ...initial, date: f.date }));
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Log a Workout</h2>
          <p className="muted">Add your exercise session to track activity and calories burned.</p>
        </div>
      </div>
      <form className="form-grid" onSubmit={submit}>
        <label className="field">
          <span>Workout type</span>
          <input name="type" value={form.type} onChange={update} placeholder="e.g. Running" required />
        </label>
        <label className="field">
          <span>Duration (minutes)</span>
          <input name="durationMinutes" type="number" min="1" value={form.durationMinutes} onChange={update} placeholder="30" required />
        </label>
        <label className="field">
          <span>Calories burned</span>
          <input name="caloriesBurned" type="number" min="0" value={form.caloriesBurned} onChange={update} placeholder="250" required />
        </label>
        <label className="field">
          <span>Date</span>
          <input name="date" type="date" value={form.date} onChange={update} required />
        </label>
        <label className="field field-full">
          <span>Notes (optional)</span>
          <input name="notes" value={form.notes} onChange={update} placeholder="How did it feel?" />
        </label>
        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Workout'}
          </button>
        </div>
      </form>
    </section>
  );
}
