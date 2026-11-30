
import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// This route requires a valid JWT
router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "You accessed a protected route successfully!",
    user: req.user,
  });
});

export default router;
