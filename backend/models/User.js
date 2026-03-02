const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    id: String,

    username: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "student", "admin", "service_provider"],
      default: "user",
    },

    /* ===== SERVICE PROVIDER FIELDS ===== */

    companyName: String,
    serviceCategory: String,
    experience: Number,
    expertise: String,

    /* ===== DOCUMENT ===== */

    verificationDocument: String,
    verificationType: String,

    /* ===== VERIFICATION FLAG ===== */

    isVerified: {
      type: Boolean,
      default: false,
    },

    /* ===== RESET PASSWORD ===== */

    resetOTP: String,
    resetOTPExpiry: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);