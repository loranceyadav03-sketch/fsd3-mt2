import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },
  studentName: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, trim: true },
  contactEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
  },
  registrationDate: { type: Date, required: true, default: Date.now }
}, { timestamps: true });

registrationSchema.index({ eventId: 1, rollNumber: 1 }, { unique: true });

export default mongoose.model("StudentRegistration", registrationSchema);
