import type { Request, Response } from 'express';
import { Order } from '../../app/models/Order.js';

export async function createOrder(req: Request, res: Response) {
  try {
    const { table, products } = req.body;

    if (!table || !products) {
      return res.status(400).json({ error: 'Missing table or products' });
    }
    const order = await Order.create({
      table,
      products
    });

   return res.json(order).status(201);
  } catch (error) {
    console.error('Erro ao criar pedido:', error);
    res.sendStatus(500);
  }
}
