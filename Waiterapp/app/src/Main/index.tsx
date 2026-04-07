import { useState } from "react";
import { Button } from "../components/Button";
import { Cart } from "../components/Cart";
import { Categories } from "../components/Categories";
import { Header } from "../components/Header";
import { Menu } from "../components/Menu";
import { TableModal } from "../components/TableModal";
import { CartItem } from "../types/CartItem";
import { Product } from "../types/Product";
import { CategoriesContainer, Container, Footer, FooterContainer, MenuContainer } from "./styles";

export function Main() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTable, setSelectedTable] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);


  function handleSaveTable(table: string) {
    setSelectedTable(table);
  }

  function handleResetOrder() {
    setSelectedTable('');
    setCartItems([]);
  }

  function handleAddToCart(product: Product) {
    if (!selectedTable) {
      setIsModalVisible(true);
      return;
    }

    setCartItems((prevState) => {
      const itemIndex = prevState.findIndex(cartItem => cartItem?.product._id === product._id);

      if (itemIndex < 0) {
        return prevState.concat({ product, quantity: 1 });
      }
      const newCartItems = [...prevState];
      const item = newCartItems[itemIndex];

      newCartItems[itemIndex] = { ...item, quantity: item.quantity + 1 };

      return newCartItems;
    });
  }

  function handleDecrementCartItem(product: Product) {
    setCartItems((prevState) => {
      const itemIndex = prevState.findIndex(cartItem => cartItem?.product._id === product._id);

      if (itemIndex < 0) {
        return prevState;
      }

      const newCartItems = [...prevState];
      const item = newCartItems[itemIndex];

      if (item.quantity === 1) {
        newCartItems.splice(itemIndex, 1);

        return newCartItems;
      }
      newCartItems[itemIndex] = { ...item, quantity: item.quantity - 1 };
      return newCartItems;
    });
  }

  return (
    <>
      <TableModal
        onclose={() => setIsModalVisible(false)}
        visible={isModalVisible}
        onSave={handleSaveTable}
      />
      <Container>

        <Header selectedTable={selectedTable} onCancelOrder={handleResetOrder} />

        <CategoriesContainer>
          <Categories />
        </CategoriesContainer>

        <MenuContainer>
          <Menu onAddToCart={handleAddToCart} />
        </MenuContainer>

        <Footer>
          <FooterContainer>
            {!selectedTable &&
              <Button onPress={() => setIsModalVisible(true)}>
                Novo Pedido
              </Button>
            }
            {selectedTable &&
              <Cart
                cartItems={cartItems}
                onAdd={handleAddToCart}
                onDecrement={handleDecrementCartItem}
                onConfirmOrder={handleResetOrder}
              />
            }
          </FooterContainer>
        </Footer>
      </Container>
    </>
  );
}
