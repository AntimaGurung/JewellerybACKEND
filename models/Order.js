const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  totalPrice: { type: Number, required: true },
  date: { type: Date, required: true },
  status: {
    type: String,
    enum: ["pending", "shipped", "delivered"],
    required: true,
  },
});

module.exports = mongoose.model("Order", orderSchema);