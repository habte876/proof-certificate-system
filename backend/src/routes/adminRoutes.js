
import express from "express";
import {
  getPendingInstitutions,
  approveInstitution,
  rejectInstitution,
} from "../controllers/adminController.js";
import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// View pending institutions
router.get(
  "/institutions/pending",
  authenticateToken,
  authorizeRoles("SUPER_ADMIN"),
  getPendingInstitutions
);

// Approve an institution
router.patch(
  "/institutions/:id/approve",
  authenticateToken,
  authorizeRoles("SUPER_ADMIN"),
  approveInstitution
);

// Reject an institution
router.patch(
  "/institutions/:id/reject",
  authenticateToken,
  authorizeRoles("SUPER_ADMIN"),
  rejectInstitution
);

export default router;
