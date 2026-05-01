import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "../lib/prisma.js";
import { sendVerificationEmail } from "../utils/mailer";

export const signup = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const token = crypto.randomBytes(32).toString("hex");

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, verificationToken: token }
  });

  await sendVerificationEmail(email, token);
  res.status(201).json({ message: "Check email to verify account." });
};

export const verifyEmail = async (req: Request, res: Response) => {
  const { token } = req.params;
  const user = await prisma.user.findFirst({ where: { verificationToken: token } });

  if (!user) return res.status(400).json({ error: "Invalid token" });

  await prisma.user.update({
    where: { id: user.id },
    data: { isVerified: true, verificationToken: null }
  });

  res.json({ message: "Email verified successfully!" });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  if (!user.isVerified) return res.status(401).json({ error: "Please verify email first" });

  const accessToken = jwt.sign({ id: user.id }, process.env.JWT_ACCESS_SECRET!, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET!, { expiresIn: "7d" });

  res.json({ accessToken, refreshToken });
};