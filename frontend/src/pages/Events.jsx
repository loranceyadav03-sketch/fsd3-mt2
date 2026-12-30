import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteEvent, getEvents } from "../services/event.service.js";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      setEvents(await getEvents());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!window.confirm("Delete this event? Registrations must be deleted first.")) return;
    try {
      await deleteEvent(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return <main className="page">
    <p className="eyebrow">CAMPUS EVENTS</p>
    <h1 className="page-title">Browse events</h1>
    <p className="muted intro">Discover campus events and register your student details.</p>
    <Link className="button primary" to="/events/create">+ Create event</Link>
    {error && <p className="error">{error}</p>}
    {!events.length && !error && <div className="empty">No events found.</div>}
    <div className="item-grid event-grid">
      {events.map(event => <article className="item-card" key={event._id}>
        <div className="item-top"><span className="type-tag found">{event.category}</span></div>
        <h3>{event.eventName}</h3>
        <p className="muted clamp">{event.description}</p>
        <div className="item-meta"><span>⌖ {event.location}</span><span>{new Date(event.eventDate).toLocaleDateString()}</span></div>
        <div className="card-actions">
          <Link className="button small" to={`/events/${event._id}`}>View / Register</Link>
          <button className="button small danger-outline" onClick={() => remove(event._id)}>Delete</button>
        </div>
      </article>)}
    </div>
  </main>;
}
