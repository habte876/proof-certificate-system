
import express from "express";
import cors from "cors";
import "dotenv/config";
import prisma from "./config/database.js";
import institutionRoutes from "./routes/institutionRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Institution routes
app.use("/api/institutions", institutionRoutes);
// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Proof of Certificate Verification System API is running!",
  });
});

// Database connection test
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "success",
      message: "Backend and PostgreSQL are connected!",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      status: "error",
      message: "Database connection failed",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
