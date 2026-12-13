
import express from "express";

import { createInternship, getAllInternships, getInternshipById, getMyInternships, closeInternship, updateInternship} from "../controllers/internshipController.js";

import protect, { recruiterOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// two api created
// Only authenticated recruiters can create internships
router.post("/", protect, recruiterOnly, createInternship);
// Anyone can view all internships
router.get("/", getAllInternships);

router.get("/my-internships", protect, recruiterOnly, getMyInternships);

// Only authenticated recruiters can close their own internships
router.patch("/:id/close", protect, recruiterOnly, closeInternship);
router.patch("/:id", protect, recruiterOnly, updateInternship);

// Anyone can view a specific internship
router.get("/:id", getInternshipById);





export default router;
