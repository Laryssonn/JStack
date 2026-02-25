import type { Request, Response } from "express";
import { Category } from "../../app/models/Category.js";

export async function createCategory(req: Request, res: Response) {
  try{
    const {icon, name} = req.body;
    const category = await Category.create({ icon, name });
    res.status(201).json(category);
  } catch (error) {
    console.error('Erro ao criar categoria', error);
    res.sendStatus(500);
  }
}
