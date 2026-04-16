const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  stock: { type: Number, required: true },
  price: { type: Number, required: true },
  image: { type: String, default: null },
  description: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 5 },
  
});

module.exports = mongoose.model("Product", productSchema);