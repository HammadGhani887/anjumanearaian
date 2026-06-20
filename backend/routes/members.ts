import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "secret";

// Member Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const member = await prisma.member.findFirst({ where: { email } });
  
  if (!member) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Allow simple password check for migration phase or bcrypt
  const isMatch = password === member.password || await bcrypt.compare(password, member.password);
  
  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ id: member.id, role: "member" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, member });
});

// Register new member
router.post("/register", async (req, res) => {
  try {
    const { familyInfo, ...memberData } = req.body;
    
    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(memberData.password, salt);

    // Generate Member No ARA-2026-00001
    const count = await prisma.member.count();
    const seq = String(count + 1).padStart(5, "0");
    const memberNo = `ARA-${new Date().getFullYear()}-${seq}`;

    const newMember = await prisma.member.create({
      data: {
        ...memberData,
        password: hashedPassword,
        memberNo,
        familyInfo: {
          create: familyInfo
        }
      },
      include: { familyInfo: true }
    });

    res.status(201).json(newMember);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Get all members (Admin)
router.get("/", async (req, res) => {
  const members = await prisma.member.findMany({ include: { familyInfo: true } });
  res.json(members);
});

// Update member status
router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status, adminNote, rejectionReason } = req.body;
  const updated = await prisma.member.update({
    where: { id },
    data: { 
      status, 
      adminNote, 
      rejectionReason,
      approvedAt: status === "approved" ? new Date() : null
    }
  });
  res.json(updated);
});

// Get current logged-in member
router.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const member = await prisma.member.findUnique({
      where: { id: decoded.id },
      include: { familyInfo: true }
    });
    if (!member) return res.status(404).json({ error: "Not found" });
    res.json(member);
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
});

export default router;
