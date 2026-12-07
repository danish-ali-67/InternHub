import express from "express";
import { applyToInternship, getMyApplications, getRecruiterApplicants, updateApplicationStatus } from "../controllers/applicationController.js";
import protect, { studentOnly, recruiterOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/:id/apply", protect, studentOnly, applyToInternship);
router.get("/my-applications", protect, studentOnly, getMyApplications);
router.get("/recruiter/applications", protect, recruiterOnly, getRecruiterApplicants);
router.patch("/applications/:id/status", protect, recruiterOnly, updateApplicationStatus);

export default router;