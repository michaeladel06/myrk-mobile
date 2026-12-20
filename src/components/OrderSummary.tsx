import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, Shadows, Spacing, Typography } from '../theme';
import { OrderSummaryData } from '../types/cart';
import { formatPrice } from '../utils/formatters';

interface OrderSummaryProps {
  summary: OrderSummaryData;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ summary }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Order Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Subtotal ({summary.itemCount}{' '}
          {summary.itemCount === 1 ? 'item' : 'items'})
        </Text>
        <Text style={styles.value}>{formatPrice(summary.subtotal)}</Text>
      </View>

      {summary.discount > 0 ? (
        <View style={styles.row}>
          <Text style={styles.label}>Savings</Text>
          <Text style={styles.discountValue}>
            -{formatPrice(summary.discount)}
          </Text>
        </View>
      ) : null}

      <View style={styles.row}>
        <Text style={styles.label}>Estimated Shipping</Text>
        <Text
          style={[
            styles.value,
            summary.shipping === 0 && styles.freeShippingValue,
          ]}
        >
          {summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping)}
        </Text>
      </View>

      {summary.shipping > 0 ? (
        <Text style={styles.shippingHint}>
          Free express shipping on orders over $200
        </Text>
      ) : null}

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatPrice(summary.total)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm + 2,
    ...Shadows.soft,
  },
  heading: {
    ...Typography.h3,
    color: Colors.primaryText,
    marginBottom: Spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...Typography.body,
    color: Colors.secondaryText,
  },
  value: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
  },
  discountValue: {
    ...Typography.bodyMedium,
    color: Colors.discount,
  },
  freeShippingValue: {
    color: Colors.success,
    fontWeight: '600',
  },
  shippingHint: {
    ...Typography.caption,
    color: Colors.primaryGreen,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  totalLabel: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  totalValue: {
    ...Typography.priceLarge,
    color: Colors.primaryText,
  },
});
