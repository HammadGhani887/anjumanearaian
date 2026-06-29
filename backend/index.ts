import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import fs from "fs";

import prisma from "./lib/prisma";
import membersRouter from "./routes/members";
import businessesRouter from "./routes/businesses";
import matrimonialRouter from "./routes/matrimonial";
import contentRouter from "./routes/content";
import { loginLimiter, apiLimiter, uploadLimiter } from "./middleware/rateLimiter";
import { requireSuperAdmin, requireAdmin } from "./middleware/auth";

dotenv.config();

const app = express();

// ─── CORS — Restrict to known origins only ──────────────────────────────────
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (server-to-server, mobile apps)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// ─── Body Parsing ────────────────────────────────────────────────────────────
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// ─── Global Rate Limiter ─────────────────────────────────────────────────────
app.use("/api/", apiLimiter);

// ─── File Upload — Secure Config ─────────────────────────────────────────────
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname).toLowerCase());
  },
});

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
];

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only images (JPG, PNG, WebP, GIF) and PDF allowed."));
    }
  },
});

// Serve uploads — public static for non-sensitive files
app.use("/uploads", express.static(uploadDir));

import mediaRouter from "./routes/media";
import overseasRouter from "./routes/overseas";
import leadershipRouter from "./routes/leadership";
import messagesRouter from "./routes/messages";
import revenueRouter from "./routes/revenue";

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/members", membersRouter);
app.use("/api/businesses", businessesRouter);
app.use("/api/matrimonial", matrimonialRouter);
app.use("/api/content", contentRouter);
app.use("/api/media", mediaRouter);
app.use("/api/overseas", overseasRouter);
app.use("/api/leadership", leadershipRouter);
app.use("/api/messages", messagesRouter);
app.use("/api/revenue", revenueRouter);

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`[ERROR] ${req.method} ${req.url} →`, err.message || err);
  res.status(500).json({ error: "Internal Server Error", details: err.message || "An unexpected error occurred" });
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("[UnhandledRejection]", reason);
});
process.on("uncaughtException", (err) => {
  console.error("[UncaughtException]", err);
});

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── Auth — Admin Login ───────────────────────────────────────────────────────
app.post("/api/auth/admin/login", loginLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ error: "Email/Username and password are required" });
      return;
    }

    // Look up admin from DB by username
    const admin = await prisma.admin.findFirst({
      where: { username }
    });
    if (!admin) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = jwt.sign(
      { id: admin.id, role: "admin" },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    res.json({ token, user: { id: admin.id, username: admin.username, role: admin.role } });
  } catch (err) {
    next(err);
  }
});

// ─── List Admins (Super Admin Only) ───────────────────────────────────────────
app.get("/api/auth/admin/list", requireSuperAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const admins = await prisma.admin.findMany({
      select: { id: true, username: true, role: true, createdAt: true },
      orderBy: { createdAt: "asc" }
    });
    res.json(admins);
  } catch (err) {
    next(err);
  }
});

// ─── Reset Admin Password (Super Admin Only) ──────────────────────────────────
app.put("/api/auth/admin/reset-password", requireSuperAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { targetAdminId, newPassword } = req.body;
    if (!targetAdminId || !newPassword) {
      res.status(400).json({ error: "targetAdminId and newPassword are required" });
      return;
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await prisma.admin.update({
      where: { id: targetAdminId },
      data: { password: hashedPassword }
    });

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    next(err);
  }
});

// ─── Settings Route (Public) ──────────────────────────────────────────────────
app.get("/api/settings", async (req: Request, res: Response, next: NextFunction) => {
  try {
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
        },
      });
    }
    res.json(settings);
  } catch (err) {
    next(err);
  }
});

// ─── Update Settings (Admin) ──────────────────────────────────────────────────
app.put("/api/settings", requireAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const updateData: any = {
      whatsappNumber: payload.whatsappNumber,
      contactEmail: payload.contactEmail,
      contactPhone: payload.contactPhone,
      address: payload.address,
      facebookUrl: payload.facebookUrl,
      twitterUrl: payload.twitterUrl,
      instagramUrl: payload.instagramUrl,
      linkedinUrl: payload.linkedinUrl,
      heroSlides: payload.heroSlides,
      paymentMethods: payload.paymentMethods,
      membershipTiers: payload.membershipTiers,
      matrimonialPackages: payload.matrimonialPackages,
      constitutionPdfUrl: payload.constitutionPdfUrl,
      constitutionPdfName: payload.constitutionPdfName,
      memorandumPdfUrl: payload.memorandumPdfUrl,
      memorandumPdfName: payload.memorandumPdfName,
      rulesPdfUrl: payload.rulesPdfUrl,
      rulesPdfName: payload.rulesPdfName,
    };
    const createData: any = {
      id: "settings",
      whatsappNumber: payload.whatsappNumber || "923008655522",
      contactEmail: payload.contactEmail || "info@anjumanearaian.org",
      contactPhone: payload.contactPhone || "+92 300 865 5522",
      address: payload.address || "Central Secretariat, Anjuman-e-Araian, Faisalabad, Pakistan",
      facebookUrl: payload.facebookUrl || "https://facebook.com",
      twitterUrl: payload.twitterUrl || "https://twitter.com",
      instagramUrl: payload.instagramUrl || "https://instagram.com",
      linkedinUrl: payload.linkedinUrl || "https://linkedin.com",
      heroSlides: payload.heroSlides || [],
      paymentMethods: payload.paymentMethods || [],
      membershipTiers: payload.membershipTiers || [],
      matrimonialPackages: payload.matrimonialPackages || [],
      constitutionPdfUrl: payload.constitutionPdfUrl,
      constitutionPdfName: payload.constitutionPdfName,
      memorandumPdfUrl: payload.memorandumPdfUrl,
      memorandumPdfName: payload.memorandumPdfName,
      rulesPdfUrl: payload.rulesPdfUrl,
      rulesPdfName: payload.rulesPdfName,
    };
    const settings = await prisma.siteSettings.upsert({
      where: { id: "settings" },
      update: updateData,
      create: createData,
    });
    res.json(settings);
  } catch (err) {
    next(err);
  }
});

// ─── File Upload Route ────────────────────────────────────────────────────────
app.post(
  "/api/upload",
  uploadLimiter,
  upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        res.status(400).json({ error: "No file uploaded" });
        return;
      }
      res.json({ url: `/uploads/${req.file.filename}` });
    } catch (err) {
      next(err);
    }
  }
);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  console.error(`[ERROR] ${req.method} ${req.path} →`, err.message);

  res.status(status).json({
    error: isProduction && status === 500 ? "Internal server error" : err.message,
  });
});

// ─── Admin Seed — Create default admin if none exists ─────────────────────────
async function seedAdmin() {
  try {
    const count = await prisma.admin.count();
    if (count === 0) {
      const username = process.env.ADMIN_USERNAME || "admin";
      const rawPassword = process.env.ADMIN_PASSWORD;

      if (!rawPassword) {
        console.warn("[WARN] ADMIN_PASSWORD not set in .env — using insecure default!");
      }

      const password = rawPassword || "ChangeMe@2024!";
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(password, salt);

      await prisma.admin.create({
        data: { username, password: hashedPassword, role: "admin" },
      });

      console.log(`[SETUP] Admin account created. Username: "${username}"`);
      if (!rawPassword) {
        console.warn(`[WARN] Password defaulted to "ChangeMe@2024!" — change it immediately!`);
      }
    }
  } catch (err) {
    console.error("[ERROR] Failed to seed admin:", err);
  }
}

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`[SERVER] Running on port ${PORT} (${process.env.NODE_ENV || "development"})`);
  await seedAdmin();
});
