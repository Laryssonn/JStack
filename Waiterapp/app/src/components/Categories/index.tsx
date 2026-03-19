import { useState } from "react";
import { FlatList } from "react-native";
import { categories } from "../../mocks/categories";
import { Text } from "../Text";
import { Category, Icon } from "./styles";



export function Categories() {
  const [selectedCategory, setSelectedCategory] = useState('');

  function handleSelectCategory(categoryId: string) {
    const category = selectedCategory === categoryId ? '' : categoryId;

    setSelectedCategory(category)
  }

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingLeft: 24 }}
      data={categories}
      keyExtractor={category => category._id}
      renderItem={({ item: category }) => {
        const opacity = selectedCategory === category._id ? 1 : 0.5;

        return (
          <Category onPress={() => { handleSelectCategory(category._id) }}>
            <Icon>
              <Text opacity={opacity} weight="700">{category.icon}</Text>
            </Icon>

            <Text opacity={opacity} size={14} weight="600"> {category.name} </Text>
          </Category>
        )
      }} />
  );
}
