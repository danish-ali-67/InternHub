
import express from "express";

import { createInternship, getAllInternships, getInternshipById } from "../controllers/internshipController.js";

import protect, { recruiterOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// two api created
// Only authenticated recruiters can create internships
router.post("/", protect, recruiterOnly, createInternship);
// Anyone can view all internships
router.get("/", getAllInternships);
// Anyone can view a specific internship
router.get("/:id", getInternshipById);

export default router;
