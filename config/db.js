const mongoose = require("mongoose");

const MONGO_URI = "mongodb://127.0.0.1:27017/vendor_dashboard";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

module.exports = connectDB;