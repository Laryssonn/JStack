import styled from 'styled-components';

export const Overlay = styled.div`
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4.5px);
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ModalBody = styled.div`
  background: #fff;
  width: 480px;
  border-radius: 8px;
  padding: 32px;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    button {
      display: flex;
      border: 0;
      background: transparent;
    }

    strong {
      font-size: 24px;
    }
  }

  .status-container {
    margin-top: 32px;

    small {
      font-size: 14px;
      opacity: 0.8;
    }

    div {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }
  }
`;

export const OrderDetails = styled.div`
  margin-top: 32px;

  > strong {
    font-weight: 500;
    font-size: 14px;
    opacity: 0.8;
  }

  .order-itens {
    margin-top: 16px;
  }

  .item {
    display: flex;

    & + .item {
      margin-top: 16px;
    }

    img {
      border-radius: 6px;
    }

    .quantity {
      font-size: 14px;
      color: #666;
      display: block;
      min-width: 20px;
      margin-left: 12px;
    }

    .product-details {
      margin-left: 4px;

      strong {
        display: block;
        margin-bottom: 4px;
      }

      span {
        font-size: 14px;
        color: #666;
      }
    }
  }
  .total {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 24px;

      span {
        font-weight: 500;
        font-size: 14px;
        opacity: 0.8;
      }
    }
`;

export const Actions = styled.footer`
  display: flex;
  flex-direction: column;
  margin-top: 32px;
  justify-content: center;
  margin-top: 32px;

  .primary {
    background: #333;
    border: 0;
    border-radius: 48px;
    color: #fff;
    padding: 12px 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .secundary {
    background: transparent;
    border: 0;
    color: #d73035;
    font-weight: bold;
    padding: 12px 24px;
    margin-top: 12px;
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
