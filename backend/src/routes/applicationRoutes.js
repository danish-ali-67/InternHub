import express from "express";
import { applyToInternship } from "../controllers/applicationController.js";
import protect, { studentOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/:id/apply", protect, studentOnly, applyToInternship);

export default router;