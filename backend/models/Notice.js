const mongoose = require("mongoose");

const CATEGORIES = ["General", "Exam", "Event", "Holiday", "Urgent", "Result", "Fee"];

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: 3000,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      default: "General",
    },
    priority: {
      type: String,
      enum: ["Normal", "High"],
      default: "Normal",
    },
    postedBy: {
      type: String,
      default: "Admin",
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    attachmentUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Text index so we can do fast keyword search across title + description
noticeSchema.index({ title: "text", description: "text" });

noticeSchema.statics.CATEGORIES = CATEGORIES;

module.exports = mongoose.model("Notice", noticeSchema);