import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Spacing } from '../theme';
import { Product } from '../types/product';
import { ProductCard } from './ProductCard';

interface ProductCarouselProps {
  products: Product[];
  cardWidth?: number;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products,
  cardWidth = 168,
}) => {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <ProductCard product={item} width={cardWidth} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
});
