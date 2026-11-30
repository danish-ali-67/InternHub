
import mongoose from "mongoose";

const internshipSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        company: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        stipend: {
            type: Number,
            default: 0,
        },

        duration: {
            type: String,
            required: true,
        },

        skills: {
            type: [String],
            default: [],
        },

        deadline: {
            type: Date,
            required: true,
        },

        postedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        status: {
            type: String,
            enum: ["open", "closed"],
            default: "open",
        },
    },
    { timestamps: true }
);

const Internship = mongoose.model("Internship", internshipSchema);

export default Internship;
