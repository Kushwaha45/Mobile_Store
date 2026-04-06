import mongoose from "mongoose";

export default mongoose.model(
  "DailyRecord",
  new mongoose.Schema({
    date: { type: String, required: true },
    products: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        productName: String,
        quantity: Number,
        unitPrice: Number,
        totalPrice: Number,
        profit: Number
      }
    ],
    totalProfit: { type: Number, default: 0 },
    totalLoss: { type: Number, default: 0 },
    netAmount: { type: Number, default: 0 },
    totalItemsSold: { type: Number, default: 0 }
  }, { timestamps: true })
);
