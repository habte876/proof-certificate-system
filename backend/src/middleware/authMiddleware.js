
import jwt from "jsonwebtoken";
import prisma from "../config/database.js";

// Verify the user's JWT and retrieve their current database role
export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  if (!token) {
    return res.status(401).json({
      status: "error",
      message: "Authentication required.",
    });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      status: "error",
      message: "Authentication service is not configured.",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Invalid or expired token.",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        institutionId: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "User account not found.",
      });
    }

    // Use the current database information, not the old JWT role
    req.user = user;

    next();
  } catch (error) {
    console.error("Authentication error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not authenticate user.",
    });
  }
};

// Check the user's current role
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: "error",
        message: "You do not have permission to perform this action.",
      });
    }

    next();
  };
};
