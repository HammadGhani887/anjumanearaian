import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import fs from "fs";
import membersRouter from "./routes/members";
import businessesRouter from "./routes/businesses";
import matrimonialRouter from "./routes/matrimonial";
import contentRouter from "./routes/content";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Configure Multer for file uploads
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

app.use(cors());
app.use(express.json({ limit: '50mb' })); // For base64 fallbacks during migration
app.use("/uploads", express.static(uploadDir));

app.use("/api/members", membersRouter);
app.use("/api/businesses", businessesRouter);
app.use("/api/matrimonial", matrimonialRouter);
app.use("/api/content", contentRouter);

// --- Auth Routes ---
app.post("/api/auth/admin/login", async (req, res) => {
  const { password } = req.body;
  // Hardcoded for now per requirements, but eventually from DB
  if (password === "admin123") {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });
    res.json({ token, user: { role: "admin" } });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

// --- Settings Route ---
app.get("/api/settings", async (req, res) => {
  let settings = await prisma.siteSettings.findUnique({ where: { id: "settings" } });
  if (!settings) {
    settings = await prisma.siteSettings.create({
      data: {
        id: "settings",
        whatsappNumber: "923008655522",
        contactEmail: "info@anjumanearaian.org",
        contactPhone: "+92 300 865 5522",
        address: "Central Secretariat, Anjuman-e-Araian, Faisalabad, Pakistan",
        facebookUrl: "https://facebook.com",
        twitterUrl: "https://twitter.com",
        instagramUrl: "https://instagram.com",
        linkedinUrl: "https://linkedin.com",
      }
    });
  }
  res.json(settings);
});

// --- Upload Route ---
app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ url: `/uploads/${req.file.filename}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
