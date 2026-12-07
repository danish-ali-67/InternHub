
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User",  // connects to the User model
      required: true, // ensure that every application is associated with a student
    },

    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    resume: {
      type: String,
      required: true,
    },

    coverLetter: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "shortlisted", "rejected", "accepted"], // possible statuses for an application
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent a student from applying twice to the same internship
applicationSchema.index(
  { student: 1, internship: 1 },
  { unique: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
