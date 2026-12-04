
import prisma from "../config/database.js";

// Get all institutions waiting for Super Admin approval
export const getPendingInstitutions = async (req, res) => {
  try {
    const institutions = await prisma.institution.findMany({
      where: {
        status: "PENDING",
      },
      select: {
        id: true,
        name: true,
        registrationNumber: true,
        email: true,
        phone: true,
        address: true,
        website: true,
        contactPerson: true,
        status: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return res.status(200).json({
      status: "success",
      count: institutions.length,
      data: institutions,
    });
  } catch (error) {
    console.error("Get pending institutions error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not retrieve pending institutions.",
    });
  }
};


export const approveInstitution = async (req, res) => {
  try {
    const { id } = req.params;

    const institution = await prisma.institution.findUnique({
      where: { id },
    });

    if (!institution) {
      return res.status(404).json({
        status: "error",
        message: "Institution not found.",
      });
    }

    if (institution.status !== "PENDING") {
      return res.status(400).json({
        status: "error",
        message: "Only pending institutions can be approved.",
      });
    }

    const approvedInstitution = await prisma.institution.update({
      where: { id },
      data: {
        status: "ACTIVE",
        reviewedAt: new Date(),
        rejectionReason: null,
      },
      select: {
        id: true,
        name: true,
        registrationNumber: true,
        email: true,
        status: true,
        reviewedAt: true,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Institution approved successfully.",
      data: approvedInstitution,
    });
  } catch (error) {
    console.error("Approve institution error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not approve institution.",
    });
  }
};


export const rejectInstitution = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    if (
      typeof rejectionReason !== "string" ||
      !rejectionReason.trim()
    ) {
      return res.status(400).json({
        status: "error",
        message: "A rejection reason is required.",
      });
    }

    const institution = await prisma.institution.findUnique({
      where: { id },
    });

    if (!institution) {
      return res.status(404).json({
        status: "error",
        message: "Institution not found.",
      });
    }

    if (institution.status !== "PENDING") {
      return res.status(400).json({
        status: "error",
        message: "Only pending institutions can be rejected.",
      });
    }

    const rejectedInstitution = await prisma.institution.update({
      where: { id },
      data: {
        status: "REJECTED",
        rejectionReason: rejectionReason.trim(),
        reviewedAt: new Date(),
      },
      select: {
        id: true,
        name: true,
        registrationNumber: true,
        status: true,
        rejectionReason: true,
        reviewedAt: true,
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Institution rejected successfully.",
      data: rejectedInstitution,
    });
  } catch (error) {
    console.error("Reject institution error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not reject institution.",
    });
  }
};
