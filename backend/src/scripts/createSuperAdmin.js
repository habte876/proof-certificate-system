
import "dotenv/config";
import bcrypt from "bcrypt";
import prisma from "../config/database.js";

const createSuperAdmin = async () => {
  try {
    const { SUPER_ADMIN_NAME, SUPER_ADMIN_EMAIL, SUPER_ADMIN_PASSWORD } =
      process.env;

    // Validate the provided information
    if (!SUPER_ADMIN_NAME || !SUPER_ADMIN_EMAIL || !SUPER_ADMIN_PASSWORD) {
      throw new Error("Please provide all Super Admin information.");
    }

    if (SUPER_ADMIN_PASSWORD.length < 12) {
      throw new Error("Password must contain at least 12 characters.");
    }

    const email = SUPER_ADMIN_EMAIL.trim().toLowerCase();

    // Prevent duplicate Super Admin accounts during initial setup
    const existingAdmin = await prisma.user.findFirst({
      where: { role: "SUPER_ADMIN" },
    });

    if (existingAdmin) {
      throw new Error("A Super Admin account already exists.");
    }

    // Check whether the email is already used
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new Error("This email already belongs to another user.");
    }

    // Hash the password before saving it
    const passwordHash = await bcrypt.hash(SUPER_ADMIN_PASSWORD, 12);

    // Create the Super Admin
    const admin = await prisma.user.create({
      data: {
        fullName: SUPER_ADMIN_NAME.trim(),
        email,
        passwordHash,
        role: "SUPER_ADMIN",
        institutionId: null,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
      },
    });

    console.log("Super Admin created successfully!");
    console.log(admin);
  } catch (error) {
    console.error("Super Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
};

createSuperAdmin();
