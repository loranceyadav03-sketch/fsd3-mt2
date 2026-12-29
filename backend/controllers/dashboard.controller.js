import Item from "../models/Item.js";

export async function getDashboard(req, res) {
  try {
    const [totalReports, totalLost, totalFound, totalOpen, totalReturned] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Returned" })
    ]);
    res.json({ totalReports, totalLost, totalFound, totalOpen, totalReturned });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
