import { 
  SafeAreaView,
  View,
  Text,
  Modal,
  StatusBar,
  Alert,
  useColorScheme
} from 'react-native';

import { Button } from '../components/Button'
import { styles } from './styles';
import { useState } from 'react';


export default function App() {
  const [visible, setVisible] = useState(false);
  const theme = useColorScheme();
  
  function handleShowAlert(){
    Alert.alert(
      'Warning',
      'Cuidado ao abrir o modal',
      [
        {
          text: 'Salvar'
        },
        {
          text: 'Fechar'
        }
      ],
      {
        cancelable: true,
      }
    );
  }

  return(
    <SafeAreaView style={styles.wrapper}>
      <StatusBar translucent />
      <View style={[
        styles.container,
        {
          backgroundColor: theme === 'dark' ? '#000' : '#fff'
        }
        ]}>
        <Button
          onPress={() => setVisible(true)}
        >
          Abrir Modal
        </Button>

         <Button
          onPress={handleShowAlert}
        >
          Mostrar Alerta
        </Button>
      </View>
      <StatusBar 
        barStyle="dark-content"
      />

      <Modal
        visible={visible}
        animationType="fade"
        statusBarTranslucent
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <StatusBar 
          barStyle="light-content"
        />
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={{ marginBottom: 16 }}>
              Conteudo do Modal 
            </Text>
            <Button 
              style={{ paddingHorizontal: 20}}
              onPress={() => setVisible(false)}
            > 
              Fechar 
            </Button>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}