
import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { updateProfile } from "../controllers/userController.js";

const router = express.Router();

// This route requires a valid JWT
router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "You accessed a protected route successfully!",
    user: req.user,
  });
});

router.patch("/profile", authMiddleware, updateProfile); // connects the updateProfile controller to the /profile route

export default router;
