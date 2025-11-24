import { 
    SafeAreaView, 
    View,
    DrawerLayoutAndroid,
    ActivityIndicator,
} from "react-native";

import { styles } from './styles';
import { Button } from '../components/Button';
import { AppText } from "../components/AppText";
import { useEffect, useRef, useState, useTransition } from "react";

export default function App() {
    const drawerRef = useRef();
    const [isLoading, startTransition] = useTransition();
    const [todo, setTodo] = useState(null);

    function handleOpenMenu() {
        drawerRef.current?.openDrawer();
    }

    useEffect(() => {
        async function  load() {
            const response = await fetch('http://10.0.2.2:3000/todos/1');
            const todoObject = await response.json();

            await new Promise(resolve => {
                setTimeout(resolve, 3000);
            });
            
            setTodo(todoObject);
        }

        startTransition(async () =>{
            await load();
        });

    }, []);

    return (
        <DrawerLayoutAndroid 
            ref={drawerRef} 
            drawerPosition="right"
            drawerWidth={100}
            drawerLockMode="locked-closed"
            renderNavigationView={() =>(
                <View>
                    <AppText>Navigation</AppText>
                </View>
            )}
        >
            <SafeAreaView style={styles.wrapper}>
                <View style={styles.container}>
                    <Button onPress={handleOpenMenu}>
                        Abrir menus
                    </Button>
                    <AppText style={{ fontSize: 32}}>
                        Hello JStack!
                    </AppText>

                    {isLoading && (
                        <ActivityIndicator/>
                    )}

                    {todo && (
                        <AppText style={{ fontSize: 48, color: 'red'}}>
                           {todo.title}
                        </AppText>
                    )}
                    
                </View>
            </SafeAreaView>
        </DrawerLayoutAndroid>
        
    )
}