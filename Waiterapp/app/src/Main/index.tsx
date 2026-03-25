import { useState } from "react";
import { Button } from "../components/Button";
import { Categories } from "../components/Categories";
import { Header } from "../components/Header";
import { Menu } from "../components/Menu";
import { TableModal } from "../components/TableModal";
import { CategoriesContainer, Container, Footer, FooterContainer, MenuContainer } from "./styles";

export function Main() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  function handleSaveTable(table: string) {
    setSelectedTable(table);
  }

  function handleCancelOrder() {
    setSelectedTable('');
  }

  return (
    <>
      <TableModal
        onclose={() => setIsModalVisible(false)}
        visible={isModalVisible}
        onSave={handleSaveTable}
      />
      <Container>

        <Header selectedTable={selectedTable} onCancelOrder={handleCancelOrder} />

        <CategoriesContainer>
          <Categories />
        </CategoriesContainer>

        <MenuContainer>
          <Menu />
        </MenuContainer>

        <Footer>
          <FooterContainer>
            {!selectedTable &&
              <Button onPress={() => setIsModalVisible(true)}>
                Novo Pedido
              </Button>
            }
          </FooterContainer>
        </Footer>

      </Container>
    </>
  );
}
