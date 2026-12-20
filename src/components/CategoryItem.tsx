import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { CategoryItemData } from '../types/product';
import { OptimizedImage } from './OptimizedImage';

interface CategoryItemProps {
  category: CategoryItemData;
  onPress: (category: CategoryItemData) => void;
}

export const CategoryItem: React.FC<CategoryItemProps> = ({
  category,
  onPress,
}) => {
  return (
    <Pressable
      onPress={() => onPress(category)}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      <View style={styles.imageWrapper}>
        <OptimizedImage uri={category.image} style={styles.image} />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 74,
    gap: Spacing.xs + 2,
  },
  imageWrapper: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    ...Typography.captionMedium,
    color: Colors.primaryText,
    textAlign: 'center',
  },
});
