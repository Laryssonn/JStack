import { useEffect, useState } from 'react';
import socketIO from 'socket.io-client';
import type { Order } from '../../types/Order';
import { api } from '../../utils/api';
import { OrdersBoard } from '../OrdersBoard';
import { Container } from './styles';

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.get('/orders')
      .then(({ data }) => {
        setOrders(data);
      });
  }, []);

  useEffect(() => {
    const socket = socketIO(api.getUri(), {
      transports: ['websocket'],
    });

    socket.on('orders@new', (order: Order) => setOrders(prevState => prevState.concat(order)));
  }, []);

  const waiting = orders.filter((order) => order.status === 'WAITING');
  const inProduction = orders.filter((order) => order.status === 'IN_PRODUCTION');
  const done = orders.filter((order) => order.status === 'DONE');

  function handleCancelOrder(cancelOrderID: string) {
    setOrders(prevstate => prevstate.filter((order) => order._id !== cancelOrderID));
  }

  function handleOrderStatusChange(orderID: string, status: Order['status']) {
    setOrders((prevState) => prevState.map((order) => (
      order._id === orderID ? { ...order, status } : order
    )));
  }

  return (
    <Container>
      <OrdersBoard
        onCancelOrder={handleCancelOrder}
        onChangeOrderStatus={handleOrderStatusChange}
        title="Fila de espera"
        icon="🕒"
        orders={waiting}
      />

      <OrdersBoard
        onCancelOrder={handleCancelOrder}
        onChangeOrderStatus={handleOrderStatusChange}
        title="Em preparação"
        icon="👩‍🍳"
        orders={inProduction}
      />

      <OrdersBoard
        onCancelOrder={handleCancelOrder}
        onChangeOrderStatus={handleOrderStatusChange}
        title="Pronto!" icon="✅"
        orders={done}
      />
    </Container>
  );
}
