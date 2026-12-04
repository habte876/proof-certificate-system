
import prisma from "../config/database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// User login
export const login = async (req, res) => {
  try {
    // Get email and password from the request
    const { email, password } = req.body;

    // Validate required information
    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        status: "error",
        message: "Email and password are required.",
      });
    }

    // Find the user by email
    const user = await prisma.user.findUnique({
      where: {
        email: email.trim().toLowerCase(),
      },
    });

    // Check whether the user exists and the password is correct
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password.",
      });
    }

    // Check JWT configuration
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not configured.");

      return res.status(500).json({
        status: "error",
        message: "Authentication service is not configured.",
      });
    }

    // Generate an authentication token
    const token = jwt.sign(
      {
        role: user.role,
        institutionId: user.institutionId,
      },
      process.env.JWT_SECRET,
      {
        subject: user.id,
        expiresIn: "1h",
      }
    );

    // Return the token and safe user information
    return res.status(200).json({
      status: "success",
      message: "Login successful.",
      data: {
        token,
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          institutionId: user.institutionId,
        },
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      status: "error",
      message: "Something went wrong during login.",
    });
  }
};
