
import express from "express";
import { registerInstitution } from "../controllers/institutionController.js";

const router = express.Router();

// Institution registration endpoint
router.post("/register", registerInstitution);

export default router;
