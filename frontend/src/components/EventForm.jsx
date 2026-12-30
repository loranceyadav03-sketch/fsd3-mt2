import { useState } from "react";

const initial = {
  eventName: "",
  description: "",
  eventDate: new Date().toISOString().slice(0, 10),
  location: "",
  category: "",
  organizer: ""
};

export default function EventForm({ onSubmit, submitLabel = "Create event" }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSubmit({ ...form, eventDate: new Date(form.eventDate) });
      setForm(initial);
    } catch (err) {
      setError(err.message);
    }
  }

  return <form className="form-card" onSubmit={handleSubmit}>
    {error && <p className="error">{error}</p>}
    <div className="form-grid">
      <label>Event name<input name="eventName" value={form.eventName} onChange={change} required /></label>
      <label>Category<input name="category" value={form.category} onChange={change} required placeholder="Workshop, Seminar..." /></label>
      <label>Location<input name="location" value={form.location} onChange={change} required /></label>
      <label>Event date<input type="date" name="eventDate" value={form.eventDate} onChange={change} required /></label>
      <label>Organizer<input name="organizer" value={form.organizer} onChange={change} required /></label>
      <label className="full">Description<textarea name="description" value={form.description} onChange={change} required rows="4" /></label>
    </div>
    <button className="button primary" type="submit">{submitLabel}</button>
  </form>;
}
