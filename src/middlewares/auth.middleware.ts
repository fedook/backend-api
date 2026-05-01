import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticate = (req: any, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as { id: number };
    req.user = decoded; // Attaches the User ID to the request
    next();
  } catch (error) {
    res.status(403).json({ error: "Invalid or expired token" });
  }
};