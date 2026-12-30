import mongoose from "mongoose";
import Event from "../models/Event.js";
import StudentRegistration from "../models/StudentRegistration.js";

function validId(id, res, label = "registration") {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: `Invalid ${label} ID` });
    return false;
  }
  return true;
}

export async function createRegistration(req, res) {
  try {
    if (!validId(req.body.eventId, res, "event")) return;
    if (!await Event.exists({ _id: req.body.eventId }))
      return res.status(404).json({ message: "Event not found" });
    const registration = await StudentRegistration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000)
      return res.status(409).json({ message: "This roll number is already registered for the event" });
    res.status(400).json({ message: error.message });
  }
}

export async function getRegistrations(req, res) {
  try {
    const filter = {};
    if (req.query.eventId) {
      if (!validId(req.query.eventId, res, "event")) return;
      filter.eventId = req.query.eventId;
    }
    const registrations = await StudentRegistration.find(filter)
      .populate("eventId", "eventName eventDate location")
      .sort({ registrationDate: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getRegistrationById(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    const registration = await StudentRegistration.findById(req.params.id).populate("eventId");
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateRegistration(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    if (req.body.eventId && !validId(req.body.eventId, res, "event")) return;
    if (req.body.eventId && !await Event.exists({ _id: req.body.eventId }))
      return res.status(404).json({ message: "Event not found" });
    const registration = await StudentRegistration.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json(registration);
  } catch (error) {
    if (error.code === 11000)
      return res.status(409).json({ message: "This roll number is already registered for the event" });
    res.status(400).json({ message: error.message });
  }
}

export async function deleteRegistration(req, res) {
  try {
    if (!validId(req.params.id, res)) return;
    const registration = await StudentRegistration.findByIdAndDelete(req.params.id);
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json({ message: "Registration deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getEventRegistrations(req, res) {
  try {
    if (!validId(req.params.eventId, res, "event")) return;
    if (!await Event.exists({ _id: req.params.eventId }))
      return res.status(404).json({ message: "Event not found" });
    const registrations = await StudentRegistration.find({ eventId: req.params.eventId })
      .sort({ registrationDate: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
