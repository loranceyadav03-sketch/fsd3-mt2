import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  eventName: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  eventDate: { type: Date, required: true },
  location: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  organizer: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
