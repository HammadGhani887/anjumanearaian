import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Get all content (Admin)
router.get("/", async (req, res) => {
  const content = await prisma.content.findMany();
  res.json(content);
});

// Get published content (Public)
router.get("/published", async (req, res) => {
  const content = await prisma.content.findMany({
    where: { status: "published" },
    orderBy: { date: "desc" }
  });
  res.json(content);
});

// Create new content
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newContent = await prisma.content.create({
      data: {
        type: data.type || "news",
        title: data.title || "",
        body: data.body || "",
        date: data.date || new Date().toISOString(),
        time: data.time || null,
        location: data.location || null,
        category: data.category || "General",
        status: data.status || "draft",
        images: data.images || null,
      }
    });
    res.status(201).json(newContent);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update content
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const updated = await prisma.content.update({
    where: { id },
    data
  });
  res.json(updated);
});

// Delete content
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await prisma.content.delete({ where: { id } });
  res.json({ success: true });
});

export default router;
