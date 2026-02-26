import type { Request, Response } from "express";
import { Product } from "../../app/models/Product.js";

export async function listProductsByCategory(req: Request, res: Response) {
  try {
    const products = await Product.find().where('category').equals(req.params.categoryId);
    res.json(products);
  } catch (error) {
    console.error('Erro ao listar produtos da categoria:', error);
    res.sendStatus(500);
  }
}
