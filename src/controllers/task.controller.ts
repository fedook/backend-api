import { Response } from "express";
import { prisma } from "../lib/prisma";

export const createTask = async (req: any, res: Response) => {
  const task = await prisma.task.create({
    data: { ...req.body, userId: req.user.id } // Force linked ID
  });
  res.status(201).json(task);
};

export const getTasks = async (req: any, res: Response) => {
  const tasks = await prisma.task.findMany({ where: { userId: req.user.id } });
  res.json(tasks);
};

export const updateTask = async (req: any, res: Response) => {
  const { id } = req.params;
  const task = await prisma.task.updateMany({
    where: { id: Number(id), userId: req.user.id }, // Ownership check
    data: req.body
  });
  res.json(task);
};

export const deleteTask = async (req: any, res: Response) => {
  const { id } = req.params;
  await prisma.task.deleteMany({ where: { id: Number(id), userId: req.user.id } });
  res.status(204).send();
};