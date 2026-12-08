import userRoutes from "./src/routes/userRoutes.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import internshipRoutes from "./src/routes/internshipRoutes.js";
import applicationRoutes from "./src/routes/applicationRoutes.js";

// const express = require("express");
// const dotenv = require("dotenv");
// const cors = require("cors");

// const connectDB = require("./src/config/db");
// const authRoutes = require("./src/routes/authRoutes");

dotenv.config();  // important if use dotenv


const app = express();
app.use(cors());  // CORS helps the browser allow communication between different origins.
app.use(express.json());


const PORT = process.env.PORT || 5000;

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use("/api/internships", applicationRoutes);
app.use("/api/internships", internshipRoutes); 



app.get("/", (req, res) =>
{
    res.json({
        success: true, 
        message: "InternHub API is running !"
    });
});
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
