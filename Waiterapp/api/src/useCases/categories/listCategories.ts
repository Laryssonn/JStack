import type { Request, Response } from "express";
import { Category } from "../../app/models/Category.js";

export async function listCategories(req: Request, res: Response) {
  try {
    const categories = await Category.find();

    res.json(categories);
  } catch (error) {
    console.error('Erro ao listar categorias', error);
    res.sendStatus(500);
  }
}
