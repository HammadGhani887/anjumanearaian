import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Get all businesses (Admin)
router.get("/", async (req, res) => {
  const businesses = await prisma.business.findMany();
  res.json(businesses);
});

// Get approved businesses (Public Directory)
router.get("/published", async (req, res) => {
  const businesses = await prisma.business.findMany({
    where: { status: "approved" }
  });
  res.json(businesses);
});

// Submit new business
router.post("/submit", async (req, res) => {
  try {
    const data = req.body;
    const newBusiness = await prisma.business.create({
      data: {
        businessName: data.businessName || "",
        ownerName: data.ownerName || "",
        category: data.category || "",
        city: data.city || "",
        address: data.address || "",
        phone: data.phone || "",
        whatsapp: data.whatsapp || "",
        email: data.email || "",
        website: data.website || "",
        socialLinks: data.socialLinks || "",
        productsServices: data.productsServices || "",
        discountOffer: data.discountOffer || "",
        description: data.description || "",
        sponsorshipPackage: data.sponsorshipPackage || "",
        logoUrl: data.logoUrl || null,
        paymentProofUrl: data.paymentProofUrl || null,
        additionalPhotos: data.additionalPhotos || null,
      }
    });
    res.status(201).json(newBusiness);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update status
router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status, paymentStatus, adminNote } = req.body;
  const updated = await prisma.business.update({
    where: { id },
    data: { status, paymentStatus, adminNote }
  });
  res.json(updated);
});

export default router;
