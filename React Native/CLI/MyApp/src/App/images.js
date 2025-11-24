import { 
  SafeAreaView,
  View,
  StatusBar,
  useColorScheme,
  Image
} from 'react-native';

import { Button } from '../components/Button';

import { styles } from './styles';
import  ferrari from '../images/ferrari.jpg'
import { useState } from 'react';

export default function App() {
  const [isBlurred, setIsBlurred] = useState(false);
  const theme = useColorScheme();
 
  return(
    <View style={{ flex: 1}}>
       <Image 
          source={{
              uri: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
          }}
          alt="GTR na estrada"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute'
          }}
        />
      <SafeAreaView style={styles.wrapper}>
        <View style={styles.container}>
            <Button onPress={() => setIsBlurred(!isBlurred)}>
              {isBlurred ? 'Mostrar imagem' : 'Borrar imagem'}
            </Button>
        
        </View>
        <StatusBar 
          barStyle="dark-content"
        />
      </SafeAreaView>
    </View>
  )
}