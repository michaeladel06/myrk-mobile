import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { Colors, Radius, Shadows, Spacing, Typography } from '../src/theme';
import { formatPrice } from '../src/utils/formatters';

export default function OrderConfirmationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { orderNumber, total } = useLocalSearchParams<{
    orderNumber?: string;
    total?: string;
  }>();

  const totalNum = total ? Number(total) : 0;

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top + Spacing.xl,
          paddingBottom: Math.max(insets.bottom, Spacing.xl),
        },
      ]}
    >
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <CheckCircle2 size={44} color={Colors.success} strokeWidth={1.8} />
        </View>

        <Text style={styles.title}>Order Confirmed</Text>
        <Text style={styles.subtitle}>
          Thank you for shopping with MYRK. Your pieces are being prepared at
          our atelier.
        </Text>

        <View style={styles.detailsBox}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Order Number</Text>
            <Text style={styles.detailValue}>
              {orderNumber || 'MYRK-10482'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total Charged</Text>
            <Text style={styles.detailValue}>
              {totalNum > 0 ? formatPrice(totalNum) : '$0'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Estimated Delivery</Text>
            <Text style={styles.detailValue}>2–4 Business Days</Text>
          </View>
        </View>

        <PrimaryButton
          title="Continue Shopping"
          onPress={() => router.replace('/(tabs)')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl + 4,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
    ...Shadows.soft,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.h1,
    color: Colors.primaryText,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.secondaryText,
    textAlign: 'center',
    maxWidth: 280,
  },
  detailsBox: {
    width: '100%',
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.sm + 2,
    marginVertical: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  detailValue: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  button: {
    width: '100%',
    marginTop: Spacing.xs,
  },
});
