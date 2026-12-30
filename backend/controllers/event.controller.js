import mongoose from "mongoose";
import Event from "../models/Event.js";
import StudentRegistration from "../models/StudentRegistration.js";

function validId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid event ID" });
    return false;
  }
  return true;
}

export async function createEvent(req, res) {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function getEvents(req, res) {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getEventById(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateEvent(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteEvent(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    const registrationCount = await StudentRegistration.countDocuments({ eventId: req.params.id });
    if (registrationCount > 0)
      return res.status(409).json({ message: "Delete registrations before deleting this event" });
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
