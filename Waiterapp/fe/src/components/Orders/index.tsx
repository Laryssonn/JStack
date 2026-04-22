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

  return (
    <Container>
      <OrdersBoard title="Fila de espera" icon="🕒" orders={waiting} />
      <OrdersBoard title="Em preparação" icon="👩‍🍳" orders={inProduction} />
      <OrdersBoard title="Pronto!" icon="✅" orders={done} />
    </Container>
  );
}
