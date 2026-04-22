import { useState } from 'react';
import { toast } from 'react-toastify';
import type { Order } from '../../types/Order';
import { api } from '../../utils/api';
import { OrderModal } from '../OrderModal';
import { Board, OrdersContainer } from './styles';

interface OrdersBoardProps {
  title: string;
  icon: string;
  orders: Order[];
  onCancel: (orderID: string) => void;
}

export function OrdersBoard({ title, icon, orders, onCancel }: OrdersBoardProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleOpenModal(order: Order) {
    setSelectedOrder(order);
    setIsModalVisible(true);
  };

  function handleCloseModal() {
    setSelectedOrder(null);
    setIsModalVisible(false);
  };

  async function handleCancelOrder() {
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1000));
    await api.delete(`/orders/${selectedOrder?._id}`);

    toast.success(`O pedido da mesa ${selectedOrder?.table} foi cancelado com sucesso!`);
    setIsLoading(false);
    setIsModalVisible(false);
    onCancel(selectedOrder!._id);
  }

  return (
    <Board>
      <OrderModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        order={selectedOrder}
        onCancel={handleCancelOrder}
        isLoading={isLoading}
      />

      <header>
        <span>{icon}</span>
        <strong>{title}</strong>
        <span>({orders.length})</span>
      </header>
      {
        orders.length > 0 && (
          <OrdersContainer>
            {
              orders.map(order => (
                <button type="button" key={order._id} onClick={() => handleOpenModal(order)}>
                  <strong>Mesa {order.table}</strong>
                  <span>{order.products.length} itens</span>
                </button>
              ))
            }
          </OrdersContainer>
        )
      }
    </Board>
  );
}

