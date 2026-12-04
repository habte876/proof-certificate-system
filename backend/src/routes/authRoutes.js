import express from "express";
import { login } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public login endpoint
router.post("/login", login);

// Protected current-user endpoint
router.get("/me", authenticateToken, (req, res) => {
  res.json({
    status: "success",
    data: {
      user: req.user,
    },
  });
});

export default router;