const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      lowercase: true,
      required: [true, "Name is required"],
    },
    countryCode: {
      type: String,
      trim: true,
      default: "+971",
    },
    phone: {
      type: String,
      trim: true,
      required: [true, "Phone is required"],
    },
    shopName: {
      type: String,
      trim: true,
      required: [true, "Shop Name is required"],
      lowercase: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      required: [true, "Email is required"],
    },
    password: {
      type: String,
      trim: true,
      required: [true, "Password is required"],
    },
    role: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("User", userSchema);
