
import prisma from "../config/database.js";

// Register a new institution
export const registerInstitution = async (req, res) => {
  try {
    // Get institution information from the request body
    const {
      name,
      registrationNumber,
      email,
      phone,
      address,
      website,
      contactPerson,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !registrationNumber ||
      !email ||
      !phone ||
      !address ||
      !contactPerson
    ) {
      return res.status(400).json({
        status: "error",
        message: "Please provide all required institution information.",
      });
    }

    // Check whether the email or registration number already exists
    const existingInstitution = await prisma.institution.findFirst({
      where: {
        OR: [
          { email: email.trim().toLowerCase() },
          { registrationNumber: registrationNumber.trim() },
        ],
      },
    });

    if (existingInstitution) {
      return res.status(409).json({
        status: "error",
        message:
          "An institution with this email or registration number already exists.",
      });
    }

    // Create the institution in the database
    const institution = await prisma.institution.create({
      data: {
        name: name.trim(),
        registrationNumber: registrationNumber.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        address: address.trim(),
        website: website?.trim() || null,
        contactPerson: contactPerson.trim(),
        // Status is automatically PENDING by default
      },
      select: {
        id: true,
        name: true,
        registrationNumber: true,
        email: true,
        status: true,
        createdAt: true,
      },
    });

    // Send successful response
    return res.status(201).json({
      status: "success",
      message: "Institution registration submitted successfully.",
      data: institution,
    });
  } catch (error) {
    console.error("Institution registration error:", error);

    return res.status(500).json({
      status: "error",
      message: "Something went wrong while registering the institution.",
    });
  }
};
