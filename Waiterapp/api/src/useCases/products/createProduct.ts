import type { Request, Response } from "express";
import { Product } from "../../app/models/Product.js";

//import { Product } from "../../app/models/Product.js";

export async function createProduct(req: Request, res: Response) {
  try {
    const imagePath = req.file?.filename;
    const { name, description, price, category, ingredients } = req.body;

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      ingredients: ingredients ? JSON.parse(ingredients) : [],
      imagePath: imagePath || ''
    });

   return res.json(product).status(201);
  } catch (error) {
    console.error('Erro ao criar produto', error);
    res.sendStatus(500);
  }
}
