// const mongoose = require("mongoose");
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,

        },
         password: {
            type: String,
            required: true,
            minlength: 6,
        },
        role: {
            type: String,
            enum: ["student", "recruiter", "admin"],
            default: "student",
        },
        skills: {
            type: [String],
            default: [],
        },
        resume: {
            type: String,
            default: "",
        },
        profilePicture: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }

);

const User = mongoose.model("User", userSchema);

export default User;

