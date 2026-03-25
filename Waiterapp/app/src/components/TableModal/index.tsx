import { useState } from "react"
import { Modal, Platform, TouchableOpacity } from "react-native"
import { Button } from "../Button"
import { Close } from "../Icons/Close"
import { Text } from "../Text"
import { Form, Header, Input, ModalBody, Overlay } from "./styles"

interface TableModalProps {
  visible: boolean;
  onclose: () => void;
  onSave: (table: string) => void;
}

export function TableModal({ visible, onclose, onSave }: TableModalProps) {
  const [table, setTable] = useState('');

  function handleSave() {
    setTable('');
    onSave(table);
    onclose();
  }

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <Overlay behavior={Platform.OS === 'android' ? 'height' : 'padding'}>
        <ModalBody>
          <Header>
            <Text weight="600"> Informe a mesa</Text>
            <TouchableOpacity onPress={onclose}>
              <Close color="#666" />
            </TouchableOpacity>
          </Header>
          <Form>
            <Input
              placeholder="Numero da mesa"
              placeholderTextColor="#666"
              keyboardType="number-pad"
              onChangeText={setTable}

            />
            <Button onPress={handleSave} disabled={!table}>
              Salvar
            </Button>
          </Form>
        </ModalBody>
      </Overlay>
    </Modal>
  )
}
