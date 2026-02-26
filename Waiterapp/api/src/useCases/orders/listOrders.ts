import type { Request, Response } from "express";

import { Order } from "../../app/models/Order.js";

 export async function listOrders(req: Request, res: Response) {
  try {
    const orders = await Order.find().sort({ createdAt: 1 }).populate('products.product');

    res.json(orders);
  } catch (error) {
      console.error('Erro ao listar pedidos:', error);
      res.sendStatus(500);
    }
 }
