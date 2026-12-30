import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  createRegistration,
  deleteRegistration,
  getEvent,
  getEventRegistrations
} from "../services/event.service.js";

const initial = {
  studentName: "",
  rollNumber: "",
  contactEmail: "",
  registrationDate: new Date().toISOString().slice(0, 10)
};

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  async function load() {
    try {
      const [eventData, registrationData] = await Promise.all([
        getEvent(id),
        getEventRegistrations(id)
      ]);
      setEvent(eventData);
      setRegistrations(registrationData);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { load(); }, [id]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function register(e) {
    e.preventDefault();
    setError("");
    try {
      await createRegistration({
        ...form,
        eventId: id,
        registrationDate: new Date(form.registrationDate)
      });
      setForm(initial);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(registrationId) {
    if (!window.confirm("Delete this student registration?")) return;
    try {
      await deleteRegistration(registrationId);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (error && !event) return <main className="page"><p className="error">{error}</p><Link to="/events">← Back to events</Link></main>;
  if (!event) return <main className="page">Loading event...</main>;

  return <main className="page narrow">
    <Link to="/events" className="text-link">← Back to events</Link>
    <div className="detail-card">
      <p className="eyebrow">{event.category}</p>
      <h1 className="page-title">{event.eventName}</h1>
      <p className="detail-description">{event.description}</p>
      <div className="detail-grid">
        <div><small>LOCATION</small><b>{event.location}</b></div>
        <div><small>EVENT DATE</small><b>{new Date(event.eventDate).toLocaleDateString()}</b></div>
        <div><small>ORGANIZER</small><b>{event.organizer}</b></div>
        <div><small>REGISTRATIONS</small><b>{registrations.length}</b></div>
      </div>
      {error && <p className="error">{error}</p>}
      <h2>Register a student</h2>
      <form className="form-grid" onSubmit={register}>
        <label>Student name<input name="studentName" value={form.studentName} onChange={change} required /></label>
        <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
        <label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required /></label>
        <label>Registration date<input type="date" name="registrationDate" value={form.registrationDate} onChange={change} required /></label>
        <button className="button primary" type="submit">Register student</button>
      </form>
      <h2>Registered students</h2>
      {!registrations.length && <div className="empty">No registrations yet.</div>}
      {registrations.map(registration => <div className="registration-row" key={registration._id}>
        <div><b>{registration.studentName}</b><span>{registration.rollNumber} • {registration.contactEmail}</span></div>
        <button className="button small danger-outline" onClick={() => remove(registration._id)}>Delete</button>
      </div>)}
    </div>
  </main>;
}
