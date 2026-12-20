import { useRouter } from 'expo-router';
import React, { useId } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { Product } from '../types/product';
import { formatDiscountPercent } from '../utils/formatters';
import { FavoriteButton } from './FavoriteButton';
import { OptimizedImage } from './OptimizedImage';
import { PriceDisplay } from './PriceDisplay';

interface ProductCardProps {
  product: Product;
  width?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: (product: Product) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  width,
  style,
  onPress,
}) => {
  const router = useRouter();
  const gradientId = `cardFade-${useId().replace(/:/g, '')}`;
  const scale = useSharedValue(1);
  const pressedOpacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: pressedOpacity.value,
    transform: [{ scale: scale.value }],
  }));

  const discountPct = formatDiscountPercent(
    product.price,
    product.originalPrice
  );

  let badgeLabel: string | null = null;
  let isSaleBadge = false;

  if (discountPct) {
    badgeLabel = `-${discountPct}%`;
    isSaleBadge = true;
  } else if (product.isNew) {
    badgeLabel = 'New In';
  } else if (product.isBestSeller) {
    badgeLabel = 'Best Seller';
  }

  const handlePress = () => {
    if (onPress) {
      onPress(product);
    } else {
      router.push(`/product/${product.id}`);
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={() => {
        scale.value = withSpring(0.965, {
          damping: 18,
          stiffness: 220,
          mass: 0.8,
        });
        pressedOpacity.value = withTiming(0.94, { duration: 120 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, {
          damping: 15,
          stiffness: 200,
          mass: 0.8,
        });
        pressedOpacity.value = withTiming(1, { duration: 160 });
      }}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${product.brand}`}
      style={[
        styles.card,
        width ? { width } : styles.flexCard,
        animatedStyle,
        style,
      ]}
    >
      <View style={styles.cardInner}>
        {/* Full-bleed image inside the near-square card */}
        <OptimizedImage uri={product.images[0]} style={styles.image} />

        {/* Top-right squircle Favorite button */}
        <View style={styles.favoriteWrapper}>
          <FavoriteButton productId={product.id} size={16} />
        </View>

        {/* Soft bottom fade so metadata is crisp and legible over the image */}
        <View pointerEvents="none" style={styles.bottomFadeContainer}>
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={Colors.secondarySurface} stopOpacity="0" />
                <Stop offset="0.28" stopColor={Colors.secondarySurface} stopOpacity="0.22" />
                <Stop offset="0.58" stopColor={Colors.secondarySurface} stopOpacity="0.72" />
                <Stop offset="0.82" stopColor={Colors.secondarySurface} stopOpacity="0.94" />
                <Stop offset="1" stopColor={Colors.secondarySurface} stopOpacity="0.98" />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
          </Svg>
        </View>

        {/* Metadata overlaid inside the bottom of the same card */}
        <View style={styles.overlayContent}>
          {badgeLabel ? (
            <View
              style={[
                styles.badge,
                isSaleBadge && styles.saleBadge,
              ]}
            >
              <Text
                style={[
                  styles.badgeText,
                  isSaleBadge && styles.saleBadgeText,
                ]}
              >
                {badgeLabel}
              </Text>
            </View>
          ) : null}

          <Text style={styles.name} numberOfLines={1}>
            {product.name}
          </Text>

          <PriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            size="sm"
            style={styles.price}
          />
        </View>
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    aspectRatio: 0.78,
    borderRadius: Radius.lg,
    backgroundColor: Colors.secondarySurface,
    shadowColor: '#17231D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  cardInner: {
    flex: 1,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
    justifyContent: 'flex-end',
    backgroundColor: Colors.secondarySurface,
  },
  flexCard: {
    flex: 1,
  },
  image: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  favoriteWrapper: {
    position: 'absolute',
    top: Spacing.sm + 2,
    right: Spacing.sm + 2,
    zIndex: 3,
  },
  bottomFadeContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
    zIndex: 1,
  },
  overlayContent: {
    zIndex: 2,
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm + 2,
    paddingTop: Spacing.xs,
    gap: 4,
  },
  price: {
    alignSelf: 'flex-start',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radius.sm + 2,
    marginBottom: 4,
    shadowColor: '#17231D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  saleBadge: {
    backgroundColor: Colors.discount,
  },
  badgeText: {
    ...Typography.captionMedium,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  saleBadgeText: {
    color: Colors.white,
  },
  name: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
  },
});
