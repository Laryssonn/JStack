import type { Request, Response } from "express";
import { Product } from "../../app/models/Product.js";

export async function listProducts(req: Request, res: Response) {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    console.error('Erro ao listar produtos', error);
    res.sendStatus(500);
  }
}
