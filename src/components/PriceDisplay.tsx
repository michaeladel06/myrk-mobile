import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { formatDiscountPercent, formatPrice } from '../utils/formatters';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  layout?: 'row' | 'stacked';
  showDiscountBadge?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  originalPrice,
  size = 'md',
  layout = 'row',
  showDiscountBadge = false,
  style,
}) => {
  const hasDiscount = originalPrice !== undefined && originalPrice > price;
  const discountPct = formatDiscountPercent(price, originalPrice);

  if (layout === 'stacked') {
    return (
      <View style={[styles.stackedContainer, style]}>
        {hasDiscount ? (
          <Text
            style={[
              styles.originalPrice,
              size === 'lg' && styles.originalPriceLg,
            ]}
          >
            {formatPrice(originalPrice)}
          </Text>
        ) : null}

        <Text
          style={[
            styles.price,
            styles.detailsPrice,
            size === 'sm' && styles.priceSm,
            size === 'lg' && styles.priceLg,
          ]}
        >
          {formatPrice(price)}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Text
        style={[
          styles.price,
          size === 'sm' && styles.priceSm,
          size === 'lg' && styles.priceLg,
        ]}
      >
        {formatPrice(price)}
      </Text>

      {hasDiscount ? (
        <Text
          style={[styles.originalPrice, size === 'lg' && styles.originalPriceLg]}
        >
          {formatPrice(originalPrice)}
        </Text>
      ) : null}

      {showDiscountBadge && discountPct ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>-{discountPct}%</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  stackedContainer: {
    alignItems: 'flex-end',
    gap: 1,
  },
  price: {
    ...Typography.price,
    color: Colors.primaryText,
  },
  detailsPrice: {
    color: '#0D6B50',
  },
  priceSm: {
    fontSize: 14,
    lineHeight: 18,
  },
  priceLg: {
    ...Typography.priceLarge,
  },
  discountedPrice: {
    color: Colors.discount,
  },
  originalPrice: {
    ...Typography.caption,
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
  originalPriceLg: {
    fontSize: 15,
    lineHeight: 20,
  },
  badge: {
    backgroundColor: Colors.discount,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  badgeText: {
    ...Typography.label,
    fontSize: 10,
    color: Colors.white,
  },
});
