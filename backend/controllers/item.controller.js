import mongoose from "mongoose";
import Item from "../models/Item.js";

export async function createItem(req, res) {
  try {
    const { status, ...report } = req.body;
    const item = await Item.create({ ...report, status: "Open" });
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function getItems(req, res) {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};
    if (reportType) filter.reportType = reportType;
    if (category) filter.category = category;
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.itemName = { $regex: escapedSearch, $options: "i" };
    }
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getItemById(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateItem(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteItem(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid item ID" });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
