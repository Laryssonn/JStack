import { 
  SafeAreaView,
  View,
  Text,
  FlatList, 
  RefreshControl,
  ActivityIndicator,
  SectionList
} from 'react-native';

import { styles } from './styles';
import { useEffect, useState } from 'react';

const posts = Array.from({ length: 50}, (_, index) => ({
  id: Math.random(),
  title: `Post #${index +1}`
}))

function ListItem({ title }) {
  useEffect(() => {
    console.log(`Montou o ${title}`);

    return () => {
      console.log(`Desontou o ${title}`);
    }
  }, []);

  return (
    <View style={styles.postContainer}> 
      <Text style={styles.postTitle}>
        {title}
      </Text>
    </View>
  );
}

function Header({ title }) {
  return (
    <View 
      style={{ 
        backgroundColor: '#ccc',
        padding: 16,
        borderRadius: 8
      }}>
      <Text> {title} </Text>
    </View>
  )
}

function Footer() {
  return (
    <View 
      style={{ 
        backgroundColor: '#000',
        padding: 24,
        borderRadius: 8
      }}>
      <Text style={{ color: '#fff'}}> Desenvolvido por Larysson Nascimento </Text>
    </View>
  )
}

function EmptyState() {
  return (
    <View 
      style={{ 
        backgroundColor: '#555',
        padding: 24,
        borderRadius: 8
      }}>
      <Text> Nenhum item foi adicionado </Text>
    </View>
  )
}

function Divider() {
  return (
    <View 
      style={{ 
        height: 1,
        backgroundColor: '#ccc',
        marginVertical: 8,
        borderRadius: 8
      }}>
      <Text> Nenhum item foi adicionado </Text>
    </View>
  )
}


export default function App(){
  const [isRefreshing, setIsRefreshing] = useState(false);

  function handleRefresh(){
    setIsRefreshing(true);
    console.log('Atualizar...');
    setTimeout(() => setIsRefreshing(false), 5000)
  }

  return (
    <SafeAreaView style={styles.wrapper}>
      <ActivityIndicator
        animating={false}
        color='#f00'
        style={{ backgroundColor: 'green'}}
      />

      <SectionList 
        refreshControl={(
          <RefreshControl
            onRefresh={handleRefresh}
            refreshing={isRefreshing}
            colors={['green','#f00']}
            progressBackgroundColor={'black'}
          />
        )}

        ListHeaderComponent={<Header title='Posts'/>}
        ListFooterComponent={Footer}
        ListEmptyComponent={EmptyState}
        ItemSeparatorComponent={Divider}
        stickyHeaderIndices={[0, 3]}

        style={styles.container}
        contentContainerStyle={{gap: 16}}
        sections={[
          {
            data: posts.slice(0, 5),
          },
          {
            data: posts.slice(5, 20),
            renderItem: ({ item: post}) => (
              <View style={{ backgroundColor: 'red'}}>
                <Text>{post.title}</Text>
              </View>
            ),
           },
           {
            data: posts.slice(20, 40),
          }

        ]}
        keyExtractor={(post) => post.id}
        renderItem={({ item: post }) => (
          <ListItem title={post.title}/>
        )}
        getItemLayout={(data, index) => ({
          index,
          length: 64 + 16,
          offset: index * (64 + 16),
        })}
      />
    </SafeAreaView>
  );
}
