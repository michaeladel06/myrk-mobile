import { Heart } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useWishlistStore } from '../stores/wishlistStore';
import { Colors } from '../theme';

interface FavoriteButtonProps {
  productId: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  variant?: 'floating' | 'ghost';
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  productId,
  size = 18,
  style,
  variant = 'floating',
}) => {
  const isFavorited = useWishlistStore((state) =>
    state.wishlistIds.includes(productId)
  );
  const toggleFavorite = useWishlistStore((state) => state.toggleFavorite);

  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(1.25, { damping: 10, stiffness: 350 }),
      withSpring(1, { damping: 12, stiffness: 250 })
    );
    toggleFavorite(productId);
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={
        isFavorited ? 'Remove from wishlist' : 'Add to wishlist'
      }
      style={[
        variant === 'floating' ? styles.floating : styles.ghost,
        animatedStyle,
        style,
      ]}
    >
      <Heart
        size={size}
        color={isFavorited ? Colors.discount : Colors.primaryText}
        fill={isFavorited ? Colors.discount : 'transparent'}
        strokeWidth={1.8}
      />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  floating: {
    width: 34,
    height: 34,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#17231D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  ghost: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
});
