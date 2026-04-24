import { useEffect } from 'react';
import closeIcon from '../../assets/images/close-icon.svg';
import type { Order } from '../../types/Order';
import { formatCurrency } from '../../utils/formatCurrency';
import { Actions, ModalBody, OrderDetails, Overlay } from './styles';

interface OrderModalProps {
  visible: boolean;
  order: Order | null;
  onClose: () => void;
  onCancel: () => Promise<void>;
  onChangeStatus: () => Promise<void>;
  isLoading: boolean;
};

export function OrderModal({ visible, onClose, order, onCancel, isLoading, onChangeStatus }: OrderModalProps) {
  if (!visible || !order) {
    return null;
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    }
  }, [onClose]);

  return (
    <Overlay>
      <ModalBody>
        <header>
          <strong>Mesa {order.table}</strong>
          <button type='button' onClick={onClose}>
            <img src={closeIcon} alt="Ícone de fechar" />
          </button>
        </header>
        <div className="status-container">
          <small>Status do Pedido</small>
          <div>
            <span>
              {order.status === 'WAITING' && '🕑'}
              {order.status === 'IN_PRODUCTION' && '👨‍🍳'}
              {order.status === 'DONE' && '✅'}
            </span>
            <strong>
              {order.status === 'WAITING' && 'Fila de espera'}
              {order.status === 'IN_PRODUCTION' && 'Em produção'}
              {order.status === 'DONE' && 'Pronto'}
            </strong>


          </div>
        </div>
        <OrderDetails>
          <strong>Itens</strong>
          <div className="order-itens">
            {order.products.map(({ _id, product, quantity }) => (
              <div className="item" key={_id}>
                <img src={`http://localhost:3001/uploads/${product.imagePath}`} alt={product.name} width="56" height="28.51" />

                <span className='quantity'>{quantity}x</span>

                <div className="product-details">
                  <strong>{product.name}</strong>
                  <span>{formatCurrency(product.price)}</span>
                </div>
              </div>
            ))}
            <div className="total">
              <span>Total</span>
              <strong>{formatCurrency(order.products.reduce((acc, { quantity, product }) => acc + (product.price * quantity), 0))}</strong>
            </div>
          </div>
        </OrderDetails>

        <Actions>
          {order.status !== 'DONE' && (
            <button disabled={isLoading} className="primary" type="button" onClick={onChangeStatus}>
              <span>
                {order.status === 'WAITING' ? '👨‍🍳' : '✅'}
              </span>
              <strong>{order.status === 'WAITING' ? 'Iniciar Produção' : 'Finalizar Pedido'}</strong>
            </button>
          )}

          <button disabled={isLoading} className="secundary" type="button" onClick={onCancel}>
            Cancelar Pedido
          </button>
        </Actions>
      </ModalBody>
    </Overlay>
  );
};
