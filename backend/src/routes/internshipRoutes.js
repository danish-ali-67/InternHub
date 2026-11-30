
import express from "express";

import { createInternship, getAllInternships } from "../controllers/internshipController.js";

import protect, { recruiterOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// two api created
// Only authenticated recruiters can create internships
router.post("/", protect, recruiterOnly, createInternship);
// Anyone can view all internships
router.get("/", getAllInternships);

export default router;
