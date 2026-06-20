import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Get all matrimonial profiles (Admin only)
router.get("/", async (req, res) => {
  const profiles = await prisma.matrimonial.findMany();
  res.json(profiles);
});

// Submit new matrimonial profile
router.post("/submit", async (req, res) => {
  try {
    const data = req.body;
    const newProfile = await prisma.matrimonial.create({
      data: {
        name: data.name || "",
        gender: data.gender || "",
        age: data.age || "",
        city: data.city || "",
        education: data.education || "",
        profession: data.profession || "",
        familyBackground: data.familyBackground || "",
        requirements: data.requirements || "",
        contact: data.contact || "",
        photoUrl: data.photoUrl || null,
        additionalPhotos: data.additionalPhotos || null,
        paymentProofUrl: data.paymentProofUrl || null,
      }
    });
    res.status(201).json(newProfile);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update status
router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status, paymentStatus, adminNote } = req.body;
  const updated = await prisma.matrimonial.update({
    where: { id },
    data: { status, paymentStatus, adminNote }
  });
  res.json(updated);
});

export default router;
