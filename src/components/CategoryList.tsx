import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Spacing } from '../theme';
import { CategoryItemData } from '../types/product';
import { CategoryItem } from './CategoryItem';

interface CategoryListProps {
  categories: CategoryItemData[];
  onCategoryPress: (category: CategoryItemData) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  onCategoryPress,
}) => {
  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <CategoryItem category={item} onPress={onCategoryPress} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
});
