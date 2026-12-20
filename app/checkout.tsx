import { useRouter } from 'expo-router';
import { CreditCard, MapPin, ShieldCheck, Truck } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../src/components/AppHeader';
import { OrderSummary } from '../src/components/OrderSummary';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useCartStore } from '../src/stores/cartStore';
import { Colors, Radius, Shadows, Spacing, Typography } from '../src/theme';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Visa ending in 4242', subtitle: 'Expires 09/28' },
  { id: 'apple', label: 'Apple Pay', subtitle: 'Express checkout' },
  { id: 'klarna', label: 'Pay in 4', subtitle: 'Interest-free installments' },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getOrderSummary, clearCart } = useCartStore();
  const summary = getOrderSummary();

  const [fullName, setFullName] = useState('Elena Vance');
  const [email, setEmail] = useState('elena.vance@myrk.studio');
  const [phone, setPhone] = useState('+1 (212) 555-0194');
  const [address, setAddress] = useState('42 Mercer Street, Apt 4B');
  const [city, setCity] = useState('New York, NY 10013');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handlePlaceOrder = () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim()
    ) {
      setValidationError(
        'Please complete all delivery and contact fields before placing your order.'
      );
      return;
    }

    setValidationError(null);
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `MYRK-${randomNum}`;
    const totalAmount = summary.total;

    clearCart();
    router.replace({
      pathname: '/order-confirmation',
      params: {
        orderNumber,
        total: String(totalAmount),
      },
    });
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="back"
        title="Checkout"
        showWishlist={false}
        showBag={false}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, Spacing.xl) + 24 },
          ]}
        >
          {/* Delivery Address */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <MapPin size={18} color={Colors.primaryGreen} strokeWidth={2} />
              <Text style={styles.cardTitle}>Delivery Address</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Full Name</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Full name"
                placeholderTextColor={Colors.secondaryText}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Street Address</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Street address"
                placeholderTextColor={Colors.secondaryText}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>City, State & Postal Code</Text>
              <TextInput
                value={city}
                onChangeText={setCity}
                placeholder="City, State, ZIP"
                placeholderTextColor={Colors.secondaryText}
                style={styles.input}
              />
            </View>
          </View>

          {/* Contact Information */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <ShieldCheck
                size={18}
                color={Colors.primaryGreen}
                strokeWidth={2}
              />
              <Text style={styles.cardTitle}>Contact Information</Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email Address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="email@example.com"
                placeholderTextColor={Colors.secondaryText}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Phone Number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="+1 (555) 000-0000"
                placeholderTextColor={Colors.secondaryText}
                style={styles.input}
              />
            </View>
          </View>

          {/* Shipping Information */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Truck size={18} color={Colors.primaryGreen} strokeWidth={2} />
              <Text style={styles.cardTitle}>Shipping Method</Text>
            </View>
            <View style={styles.shippingInfoBox}>
              <Text style={styles.shippingTitle}>
                Carbon-Neutral Courier (2–4 Business Days)
              </Text>
              <Text style={styles.shippingSubtitle}>
                {summary.shipping === 0
                  ? 'Complimentary on orders over $200'
                  : 'Flat rate $12'}
              </Text>
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CreditCard
                size={18}
                color={Colors.primaryGreen}
                strokeWidth={2}
              />
              <Text style={styles.cardTitle}>Payment Method</Text>
            </View>

            <View style={styles.paymentList}>
              {PAYMENT_METHODS.map((method) => {
                const isSelected = selectedPayment === method.id;
                return (
                  <Pressable
                    key={method.id}
                    onPress={() => setSelectedPayment(method.id)}
                    style={[
                      styles.paymentOption,
                      isSelected && styles.paymentOptionActive,
                    ]}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        isSelected && styles.radioOuterActive,
                      ]}
                    >
                      {isSelected ? <View style={styles.radioInner} /> : null}
                    </View>
                    <View style={styles.paymentTextCol}>
                      <Text style={styles.paymentLabel}>{method.label}</Text>
                      <Text style={styles.paymentSubtitle}>
                        {method.subtitle}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <OrderSummary summary={summary} />

          {validationError ? (
            <Text style={styles.errorText}>{validationError}</Text>
          ) : null}

          <PrimaryButton title="Place Order" onPress={handlePlaceOrder} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    gap: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
    ...Shadows.soft,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    ...Typography.captionMedium,
    color: Colors.secondaryText,
  },
  input: {
    height: 46,
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    ...Typography.body,
    color: Colors.primaryText,
  },
  shippingInfoBox: {
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 2,
  },
  shippingTitle: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
  },
  shippingSubtitle: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  paymentList: {
    gap: Spacing.sm,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.secondarySurface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  paymentOptionActive: {
    borderColor: Colors.primaryGreen,
    backgroundColor: Colors.background,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.secondaryText,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: Colors.primaryGreen,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primaryGreen,
  },
  paymentTextCol: {
    flex: 1,
    gap: 2,
  },
  paymentLabel: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  paymentSubtitle: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  errorText: {
    ...Typography.bodyMedium,
    color: Colors.discount,
    textAlign: 'center',
  },
});
