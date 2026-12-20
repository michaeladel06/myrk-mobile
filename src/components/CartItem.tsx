import { useRouter } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, Shadows, Spacing, Typography } from '../theme';
import { CartItem as CartItemType } from '../types/cart';
import { formatPrice } from '../utils/formatters';
import { OptimizedImage } from './OptimizedImage';
import { QuantitySelector } from './QuantitySelector';

interface CartItemProps {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const router = useRouter();
  const { product, selectedSize, selectedColor, quantity } = item;

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => router.push(`/product/${product.id}`)}
        style={styles.imageWrapper}
      >
        <OptimizedImage uri={product.images[0]} style={styles.image} />
      </Pressable>

      <View style={styles.details}>
        <View style={styles.topRow}>
          <View style={styles.titleCol}>
            <Text style={styles.brand} numberOfLines={1}>
              {product.brand}
            </Text>
            <Pressable onPress={() => router.push(`/product/${product.id}`)}>
              <Text style={styles.name} numberOfLines={1}>
                {product.name}
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={onRemove}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${product.name}`}
            style={styles.removeBtn}
          >
            <Trash2 size={17} color={Colors.secondaryText} strokeWidth={1.8} />
          </Pressable>
        </View>

        <View style={styles.variantsRow}>
          <View style={styles.variantPill}>
            <Text style={styles.variantText}>Size {selectedSize}</Text>
          </View>
          <View style={styles.variantPill}>
            <View
              style={[
                styles.colorDot,
                { backgroundColor: selectedColor.hex },
              ]}
            />
            <Text style={styles.variantText}>{selectedColor.name}</Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            {formatPrice(product.price * quantity)}
          </Text>

          <QuantitySelector
            quantity={quantity}
            maxStock={product.stock}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            compact
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
    ...Shadows.soft,
  },
  imageWrapper: {
    width: 88,
    aspectRatio: 3 / 4,
    borderRadius: Radius.md,
    overflow: 'hidden',
    backgroundColor: Colors.secondarySurface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  titleCol: {
    flex: 1,
    gap: 2,
  },
  brand: {
    ...Typography.label,
    fontSize: 10,
    color: Colors.secondaryText,
  },
  name: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  removeBtn: {
    padding: 4,
  },
  variantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    marginVertical: Spacing.xs,
  },
  variantPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.secondarySurface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.xs,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  variantText: {
    ...Typography.caption,
    color: Colors.primaryText,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    ...Typography.price,
    color: Colors.primaryText,
  },
});
