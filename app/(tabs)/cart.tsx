import { useRouter } from 'expo-router';
import { ArrowRight, ShoppingBag } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CartItem } from '../../src/components/CartItem';
import { EmptyState } from '../../src/components/EmptyState';
import { OrderSummary } from '../../src/components/OrderSummary';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useCartStore } from '../../src/stores/cartStore';
import { Colors, Spacing, Typography } from '../../src/theme';

export default function CartScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, updateQuantity, removeItem, clearCart, getOrderSummary } =
    useCartStore();

  const summary = getOrderSummary();

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <View>
          <Text style={styles.title}>Shopping Bag</Text>
          <Text style={styles.subtitle}>
            {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'}
          </Text>
        </View>

        {items.length > 0 ? (
          <Pressable
            onPress={clearCart}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Clear shopping bag"
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <EmptyState
            icon={
              <ShoppingBag
                size={32}
                color={Colors.primaryGreen}
                strokeWidth={1.6}
              />
            }
            title="Your bag is empty"
            description="Discover our latest seasonal arrivals and add your favorite pieces to the bag."
            actionTitle="Continue Shopping"
            onActionPress={() => router.push('/(tabs)')}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.itemsList}>
            {items.map((item) => (
              <CartItem
                key={item.cartItemId}
                item={item}
                onIncrease={() =>
                  updateQuantity(item.cartItemId, item.quantity + 1)
                }
                onDecrease={() =>
                  updateQuantity(item.cartItemId, item.quantity - 1)
                }
                onRemove={() => removeItem(item.cartItemId)}
              />
            ))}
          </View>

          <OrderSummary summary={summary} />

          <PrimaryButton
            title="Proceed to Checkout"
            onPress={() => router.push('/checkout')}
            rightIcon={
              <ArrowRight size={18} color={Colors.white} strokeWidth={2} />
            }
          />
        </ScrollView>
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
  clearText: {
    ...Typography.bodyMedium,
    color: Colors.discount,
  },
  emptyWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 80,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: 120,
    gap: Spacing.lg,
  },
  itemsList: {
    gap: Spacing.md,
  },
});
