import type { Request, Response } from 'express';
import { Order } from '../../app/models/Order.js';

export async function cancelOrder(req: Request, res: Response) {
  try {
    const { orderId } = req.params;
    await Order.findByIdAndDelete(orderId);

   return res.json({ message: 'Pedido cancelado com sucesso' }).status(204);
  } catch (error) {
    console.error('Erro ao cancelar pedido:', error);
    res.sendStatus(500);
  }
}
