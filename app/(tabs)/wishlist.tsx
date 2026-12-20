import { useRouter } from 'expo-router';
import { Heart, ShoppingBag } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '../../src/components/EmptyState';
import { ProductGrid } from '../../src/components/ProductGrid';
import { PRODUCTS } from '../../src/data/products';
import { useCartStore } from '../../src/stores/cartStore';
import { useWishlistStore } from '../../src/stores/wishlistStore';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';

export default function WishlistScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const wishlistIds = useWishlistStore((state) => state.wishlistIds);
  const totalCartItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <View>
          <Text style={styles.title}>Wishlist</Text>
          <Text style={styles.subtitle}>
            {savedProducts.length}{' '}
            {savedProducts.length === 1 ? 'saved piece' : 'saved pieces'}
          </Text>
        </View>

        <Pressable
          onPress={() => router.push('/(tabs)/cart')}
          style={styles.bagButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Open shopping bag"
        >
          <ShoppingBag size={20} color={Colors.primaryText} strokeWidth={1.8} />
          {totalCartItems > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {totalCartItems > 99 ? '99+' : totalCartItems}
              </Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      {savedProducts.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <EmptyState
            icon={
              <Heart
                size={32}
                color={Colors.primaryGreen}
                strokeWidth={1.6}
              />
            }
            title="Your wishlist is empty"
            description="Save pieces you love by tapping the heart icon while browsing."
            actionTitle="Explore Collection"
            onActionPress={() => router.push('/(tabs)')}
          />
        </View>
      ) : (
        <ProductGrid
          products={savedProducts}
          contentContainerStyle={styles.gridContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.h1,
    color: Colors.primaryText,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.secondaryText,
    marginTop: 2,
  },
  bagButton: {
    width: 42,
    height: 42,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.white,
  },
  emptyWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 80,
  },
  gridContent: {
    paddingTop: Spacing.xs,
    paddingBottom: 120,
  },
});
