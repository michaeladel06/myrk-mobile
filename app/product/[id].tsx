import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle2, ShoppingBag, Star } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/AppHeader';
import { ColorSelector } from '../../src/components/ColorSelector';
import { EmptyState } from '../../src/components/EmptyState';
import { PriceDisplay } from '../../src/components/PriceDisplay';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { ProductCarousel } from '../../src/components/ProductCarousel';
import { ProductImageGallery } from '../../src/components/ProductImageGallery';
import { QuantitySelector } from '../../src/components/QuantitySelector';
import { SectionHeader } from '../../src/components/SectionHeader';
import { SizeSelector } from '../../src/components/SizeSelector';
import { PRODUCTS } from '../../src/data/products';
import { useCartStore } from '../../src/stores/cartStore';
import { Colors, Radius, Shadows, Spacing, Typography } from '../../src/theme';
import { ProductColorOption, ProductSize } from '../../src/types/product';
import { formatPrice } from '../../src/utils/formatters';

export default function ProductDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === id),
    [id]
  );

  const addItem = useCartStore((state) => state.addItem);

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColorOption | null>(
    product?.availableColors[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [addedModalVisible, setAddedModalVisible] = useState(false);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.id !== product.id && p.gender === product.gender
    ).slice(0, 6);
  }, [product]);

  if (!product) {
    return (
      <View style={styles.screen}>
        <AppHeader variant="back" title="Product Details" showBag />
        <View style={styles.notFoundWrapper}>
          <EmptyState
            icon={
              <ShoppingBag
                size={32}
                color={Colors.primaryGreen}
                strokeWidth={1.6}
              />
            }
            title="Product not found"
            description="This item may no longer be available."
            actionTitle="Back to Home"
            onActionPress={() => router.replace('/(tabs)')}
          />
        </View>
      </View>
    );
  }

  const activeColor = selectedColor ?? product.availableColors[0];

  const handleSelectSize = (size: ProductSize) => {
    setSelectedSize(size);
    if (sizeError) setSizeError(null);
  };

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError('Please select a size before adding to your bag.');
      return;
    }
    addItem(product, selectedSize, activeColor, quantity);
    setAddedModalVisible(true);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProductImageGallery images={product.images} />

        <AppHeader
          variant="back"
          transparent
          productIdForWishlist={product.id}
          showShare
          showBag={false}
          shareMessage={`Discover ${product.name} by ${product.brand} on MYRK — ${formatPrice(product.price)}`}
        />

        <View style={styles.detailsContainer}>
          {/* Season / Brand & Rating */}
          <View style={styles.topMetaRow}>
            <View style={styles.seasonBadge}>
              <Text style={styles.seasonText}>
                {product.seasonLabel || product.brand}
              </Text>
            </View>

            <View style={styles.ratingRow}>
              <Star
                size={15}
                color={Colors.star}
                fill={Colors.star}
                strokeWidth={1.5}
              />
              <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
              <Text style={styles.reviewText}>
                ({product.reviewCount} reviews)
              </Text>
            </View>
          </View>

          {/* Product Name & Price */}
          <View style={styles.titleBlock}>
            <Text style={styles.brandName}>{product.brand}</Text>
            <View style={styles.namePriceRow}>
              <Text style={styles.productName}>{product.name}</Text>
              <PriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                size="lg"
                layout="stacked"
                style={styles.priceRight}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* Size Selector */}
          <SizeSelector
            availableSizes={product.availableSizes}
            selectedSize={selectedSize}
            onSelectSize={handleSelectSize}
            error={sizeError}
          />

          {/* Color Selector */}
          <ColorSelector
            colors={product.availableColors}
            selectedColor={activeColor}
            onSelectColor={setSelectedColor}
          />

          {/* Quantity */}
          <View style={styles.quantitySection}>
            <View style={styles.quantityHeader}>
              <Text style={styles.sectionLabel}>Quantity</Text>
              <Text style={styles.stockText}>{product.stock} in stock</Text>
            </View>
            <QuantitySelector
              quantity={quantity}
              maxStock={product.stock}
              onIncrease={() =>
                setQuantity((q) => Math.min(q + 1, product.stock))
              }
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
            />
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionLabel}>Description</Text>
            <Text
              style={styles.descriptionText}
              numberOfLines={isDescriptionExpanded ? undefined : 3}
            >
              {product.description}
            </Text>
            <Pressable
              onPress={() => setIsDescriptionExpanded((prev) => !prev)}
              hitSlop={8}
            >
              <Text style={styles.readMoreText}>
                {isDescriptionExpanded ? 'Read Less' : 'Read More'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* You May Also Like */}
        {relatedProducts.length > 0 ? (
          <View style={styles.relatedSection}>
            <SectionHeader title="You May Also Like" />
            <ProductCarousel products={relatedProducts} cardWidth={160} />
          </View>
        ) : null}
      </ScrollView>

      {/* Bottom Purchase Bar */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, Spacing.md) },
        ]}
      >
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomPriceLabel}>Total</Text>
          <Text style={styles.bottomPriceValue}>
            {formatPrice(product.price * quantity)}
          </Text>
        </View>

        <PrimaryButton
          title="Add to Bag"
          onPress={handleAddToBag}
          leftIcon={
            <ShoppingBag size={18} color={Colors.white} strokeWidth={2} />
          }
          style={styles.addToBagButton}
        />
      </View>

      {/* Added to Bag Confirmation Modal */}
      <Modal
        visible={addedModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddedModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.successIconCircle}>
              <CheckCircle2
                size={32}
                color={Colors.success}
                strokeWidth={2}
              />
            </View>
            <Text style={styles.modalTitle}>Added to Your Bag</Text>
            <Text style={styles.modalSubtitle}>
              {product.name} (Size {selectedSize}, {activeColor.name}) ×{' '}
              {quantity}
            </Text>

            <View style={styles.modalActions}>
              <PrimaryButton
                title="View Bag"
                onPress={() => {
                  setAddedModalVisible(false);
                  router.push('/(tabs)/cart');
                }}
              />
              <PrimaryButton
                title="Continue Shopping"
                variant="outline"
                onPress={() => setAddedModalVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFoundWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 120,
  },
  detailsContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: Radius.xl + 4,
    borderTopRightRadius: Radius.xl + 4,
    marginTop: -20,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seasonBadge: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  seasonText: {
    ...Typography.label,
    color: Colors.primaryGreen,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  reviewText: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  titleBlock: {
    gap: 4,
  },
  namePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  brandName: {
    ...Typography.label,
    color: Colors.secondaryText,
  },
  productName: {
    ...Typography.h1,
    color: Colors.primaryText,
    flex: 1,
  },
  priceRight: {
    justifyContent: 'flex-end',
    flexShrink: 0,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  quantitySection: {
    gap: Spacing.sm,
  },
  quantityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  stockText: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  descriptionSection: {
    gap: Spacing.xs + 2,
  },
  descriptionText: {
    ...Typography.body,
    color: Colors.secondaryText,
    lineHeight: 22,
  },
  readMoreText: {
    ...Typography.bodyMedium,
    color: Colors.primaryGreen,
    fontWeight: '600',
  },
  relatedSection: {
    paddingTop: Spacing.xl,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    ...Shadows.floatingBar,
  },
  bottomPriceCol: {
    gap: 2,
  },
  bottomPriceLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  bottomPriceValue: {
    ...Typography.priceLarge,
    color: '#0D6B50',
  },
  addToBagButton: {
    flex: 1,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: Colors.background,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  successIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    ...Typography.h2,
    color: Colors.primaryText,
    textAlign: 'center',
  },
  modalSubtitle: {
    ...Typography.body,
    color: Colors.secondaryText,
    textAlign: 'center',
  },
  modalActions: {
    width: '100%',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
});
