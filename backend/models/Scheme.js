const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema(
  {
    schemeName: {
      type: String,
      required: true,
    },
    description: String,
    scholarshipAmount: Number,

    incomeLimit: Number,
    educationLevel: String,
    ageLimit: Number,
    category: String,
    gender: String,
    deadline: Date,

    documents: [String],
    extraConditions: String,

    status: {
      type: String,
      enum: ["draft", "active", "closed"],
      default: "draft",
    },

    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donor",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Scheme || mongoose.model("Scheme", schemeSchema);
