import DailyRecord from "../models/DailyRecord.js";
import Product from "../models/Product.js";

export const getRecords = async (req, res) => {
  try {
    const records = await DailyRecord.find()
      .populate("products.productId", "productName category sellingPrice")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch records" });
  }
};

export const createRecord = async (req, res) => {
  try {
    const { date, products, totalProfit, totalLoss, netAmount, totalItemsSold } = req.body;

    // Handle both old format (manual entry) and new format (from sales transactions)
    if (!date) {
      return res.status(400).json({ message: "date is required" });
    }

    // If products array is provided, it's a sale transaction
    if (Array.isArray(products) && products.length > 0) {
      const record = await DailyRecord.create({
        date,
        products,
        totalProfit: totalProfit || 0,
        totalLoss: totalLoss || 0,
        netAmount: netAmount || 0,
        totalItemsSold: totalItemsSold || 0,
      });

      return res.status(201).json(record);
    }

    // Otherwise, it's a manual record entry
    if (totalProfit == null || totalLoss == null || netAmount == null) {
      return res.status(400).json({
        message: "Either products array or (totalProfit, totalLoss, netAmount) are required",
      });
    }

    const record = await DailyRecord.create({
      date,
      totalProfit: Number(totalProfit),
      totalLoss: Number(totalLoss),
      netAmount: Number(netAmount),
      totalItemsSold: 0,
    });

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to create record" });
  }
};

export const updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, totalProfit, totalLoss, netAmount } = req.body;

    const record = await DailyRecord.findByIdAndUpdate(
      id,
      { date, totalProfit, totalLoss, netAmount },
      { new: true }
    );

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update record" });
  }
};

export const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;

    const record = await DailyRecord.findByIdAndDelete(id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json({ message: "Record deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete record" });
  }
};
