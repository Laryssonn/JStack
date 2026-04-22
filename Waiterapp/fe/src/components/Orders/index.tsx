import { useEffect, useState } from 'react';
import type { Order } from '../../types/Order';
import { api } from '../../utils/api';
import { OrdersBoard } from '../OrdersBoard';
import { Container } from './styles';

type Orders = {
  orders: Order[];
}

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.get('/orders')
      .then(({ data }) => {
        setOrders(data);
      });
  }, []);

  const waiting = orders.filter((order) => order.status === 'WAITING');
  const inProduction = orders.filter((order) => order.status === 'IN_PRODUCTION');
  const done = orders.filter((order) => order.status === 'DONE');

  function handleCancelOrder(cancelOrderID: string) {
    setOrders(prevstate => prevstate.filter((order) => order._id !== cancelOrderID));
  }

  return (
    <Container>
      <OrdersBoard onCancel={handleCancelOrder} title="Fila de espera" icon="🕒" orders={waiting} />
      <OrdersBoard onCancel={handleCancelOrder} title="Em preparação" icon="👩‍🍳" orders={inProduction} />
      <OrdersBoard onCancel={handleCancelOrder} title="Pronto!" icon="✅" orders={done} />
    </Container>
  );
}
