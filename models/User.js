const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["customer", "vendor"],
      default: "customer",
    },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // vendor fields
    businessName: { type: String },
    vendorId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);