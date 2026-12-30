import { useNavigate } from "react-router-dom";
import EventForm from "../components/EventForm.jsx";
import { createEvent } from "../services/event.service.js";

export default function CreateEvent() {
  const navigate = useNavigate();
  async function submit(data) {
    await createEvent(data);
    navigate("/events");
  }
  return <main className="page narrow">
    <p className="eyebrow">CREATE CAMPUS EVENT</p>
    <h1 className="page-title">Add a new event.</h1>
    <p className="muted intro">Create an event that students can discover and register for.</p>
    <EventForm onSubmit={submit} />
  </main>;
}
