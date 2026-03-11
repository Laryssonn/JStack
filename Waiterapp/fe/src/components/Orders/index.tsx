import type { Order } from '../../types/Order';
import { OrdersBoard } from '../OrdersBoard';
import { Container } from './styles';

type Orders = {
  orders: Order[];
}

const filaDeEspera: Order[] = [
  {
    _id: '699f20515ec2f5efb4c9050e',
    table: '3',
    status: 'WAITING',
    products: [
      {
        product: {
          name: 'Coca cola',
          imagePath: '1772031188866-coca-cola.png',
          price: 7,
        },
        quantity: 2,
        _id: '699f20515ec2f5efb4c9050f'
      }
    ],
  },
  {
    _id: '699f20515ec2f5efb4c9050f',
    table: '7',
    status: 'WAITING',
    products: [
      {
        product: {
          name: 'Coca cola',
          imagePath: '1772031188866-coca-cola.png',
          price: 7,
        },
        quantity: 2,
        _id: '699f20515ec2f5efb4c9050f'
      },
      {
        product: {
          name: 'Pizza quatro queijos',
          imagePath: '1771983851466-quatro-queijos.png',
          price: 40,
        },
        quantity: 3,
        _id: '699e53ebbfd9145d84a67dff'
      }
    ],
  }
];

const inProgress = {
  orders: []
};

const done = {
  orders: []
};

export function Orders() {
  return (
    <Container>
      <OrdersBoard title="Fila de espera" icon="🕒" orders={filaDeEspera} />
      <OrdersBoard title="Em preparação" icon="👩‍🍳" orders={inProgress.orders} />
      <OrdersBoard title="Pronto!" icon="✅" orders={done.orders} />
    </Container>
  );
}
