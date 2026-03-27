import { FlatList, Modal } from "react-native";
import { Product } from "../../types/product";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../Button";
import { Close } from "../Icons/Close";
import { Text } from "../Text";
import { CloseButton, Footer, FooterConteiner, Header, Image, Ingredient, IngredientsContaine, ModalBody, PriceConteiner } from "./styles";

interface ProductModalProps {
  visible: boolean;
  onClose: () => void;
  product: null | Product
}

export function ProductModal({ visible, onClose, product }: ProductModalProps) {
  if (!product) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <Image
        source={{
          uri: `http://192.168.0.3:3001/uploads/${product.imagePath}`,
        }}
      >
        <CloseButton onPress={onClose}>
          <Close />
        </CloseButton>
      </Image>
      <ModalBody>
        <Header>
          <Text size={24} weight="600"> {product.name}</Text>
          <Text color="#666" style={{ marginTop: 8 }}> {product.description}</Text>
        </Header>
        {product.ingredients.length > 0 && (
          <IngredientsContaine>
            <Text weight="600" color="#666">Ingredientes</Text>
            <FlatList
              data={product.ingredients}
              style={{ marginTop: 16 }}
              keyExtractor={ingredient => ingredient._id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item: ingredient }) => (
                <Ingredient>
                  <Text>{ingredient.icon}</Text>
                  <Text size={14} colo="#666" style={{ marginLeft: 20 }}>{ingredient.name}</Text>
                </Ingredient>
              )}
            />
          </IngredientsContaine>
        )}
      </ModalBody>
      <Footer>
        <FooterConteiner>
          <PriceConteiner>
            <Text color="#666">Preço</Text>
            <Text weight="600" size={20}>{formatCurrency(product.price)}</Text>
          </PriceConteiner>

          <Button onPress={() => alert('adicionou ao pedido')}>
            Adicionar ao pedido
          </Button>
        </FooterConteiner>
      </Footer>
    </Modal >
  )
}
