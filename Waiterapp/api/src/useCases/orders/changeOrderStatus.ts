import type { Request, Response } from "express";

import { Order } from "../../app/models/Order.js";

export async function changeOrderStatus(req: Request, res: Response) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if(!['WAITING', 'IN_PRODUCTION', 'DONE'].includes(status)) {
      return res.status(400).json({ error: 'Status inválido' });
    }

    const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }

    res.sendStatus(204);
  } catch (error) {
    console.error('Erro ao alterar status do pedido:', error);
    res.sendStatus(500);
  }
}
