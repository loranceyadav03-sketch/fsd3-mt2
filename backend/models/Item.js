import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  reportType: { type: String, enum: ["Lost", "Found"], required: true },
  category: {
    type: String,
    enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"],
    required: true
  },
  location: { type: String, required: true, trim: true },
  reportDate: { type: Date, required: true },
  studentName: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, trim: true },
  contactEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
  },
  status: { type: String, enum: ["Open", "Claimed", "Returned"], default: "Open" }
}, { timestamps: true });

export default mongoose.model("Item", itemSchema);
