
import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { updateProfile, uploadResume } from "../controllers/userController.js";
import User from "../models/User.js";
import upload from "../middlewares/uploadMiddleware.js";


const router = express.Router();

// This route requires a valid JWT
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching profile.",
    });
  }
});

router.patch("/profile", authMiddleware, updateProfile); // connects the updateProfile controller to the /profile route

router.post(
  "/resume",
  authMiddleware,
  upload.single("resume"),
  uploadResume
);

export default router;
