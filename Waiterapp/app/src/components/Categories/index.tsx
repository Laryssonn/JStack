import { useState } from "react";
import { FlatList } from "react-native";
import { Category } from "../../types/Category";
import { Text } from "../Text";
import { CategoryContainer, Icon } from "./styles";

interface CategoriesProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => Promise<void>;
}

export function Categories({ categories, onSelectCategory }: CategoriesProps) {
  const [selectedCategory, setSelectedCategory] = useState('');

  function handleSelectCategory(categoryId: string) {
    const category = selectedCategory === categoryId ? '' : categoryId;

    onSelectCategory(category);
    setSelectedCategory(category)
  }

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingLeft: 8 }}
      data={categories}
      keyExtractor={category => category._id}
      renderItem={({ item: category }) => {
        const opacity = selectedCategory === category._id ? 1 : 0.5;

        return (
          <CategoryContainer onPress={() => { handleSelectCategory(category._id) }}>
            <Icon>
              <Text opacity={opacity} weight="700">{category.icon}</Text>
            </Icon>

            <Text opacity={opacity} size={14} weight="600"> {category.name} </Text>
          </CategoryContainer>
        )
      }} />
  );
}
