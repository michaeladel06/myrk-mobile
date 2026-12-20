import { X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLOR_PALETTE_OPTIONS } from '../data/products';
import { DEFAULT_FILTERS } from '../stores/appStore';
import { Colors, Radius, Spacing, Typography } from '../theme';
import {
  ProductColorName,
  ProductFilterState,
  ProductSize,
  SortOption,
} from '../types/product';
import { PrimaryButton } from './PrimaryButton';

interface FilterBottomSheetProps {
  visible: boolean;
  initialFilters: ProductFilterState;
  onClose: () => void;
  onApply: (filters: ProductFilterState) => void;
}

const SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL'];
const COLOR_NAMES: ProductColorName[] = [
  'Black',
  'White',
  'Beige',
  'Green',
  'Brown',
  'Blue',
];

const PRICE_RANGES: { label: string; min: number | null; max: number | null }[] = [
  { label: 'All Prices', min: null, max: null },
  { label: 'Under $100', min: null, max: 100 },
  { label: '$100 – $200', min: 100, max: 200 },
  { label: '$200+', min: 200, max: null },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Best Rated', value: 'best_rated' },
];

export const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  initialFilters,
  onClose,
  onApply,
}) => {
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState<ProductFilterState>(initialFilters);
  const [minText, setMinText] = useState(
    initialFilters.minPrice !== null ? String(initialFilters.minPrice) : ''
  );
  const [maxText, setMaxText] = useState(
    initialFilters.maxPrice !== null ? String(initialFilters.maxPrice) : ''
  );

  useEffect(() => {
    if (visible) {
      setDraft(initialFilters);
      setMinText(
        initialFilters.minPrice !== null ? String(initialFilters.minPrice) : ''
      );
      setMaxText(
        initialFilters.maxPrice !== null ? String(initialFilters.maxPrice) : ''
      );
    }
  }, [visible, initialFilters]);

  const toggleSize = (size: ProductSize) => {
    setDraft((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleColor = (color: ProductColorName) => {
    setDraft((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const handlePricePreset = (min: number | null, max: number | null) => {
    setDraft((prev) => ({ ...prev, minPrice: min, maxPrice: max }));
    setMinText(min !== null ? String(min) : '');
    setMaxText(max !== null ? String(max) : '');
  };

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
    setMinText('');
    setMaxText('');
  };

  const handleApply = () => {
    const parsedMin = minText.trim() ? Number(minText.trim()) : null;
    const parsedMax = maxText.trim() ? Number(maxText.trim()) : null;
    onApply({
      ...draft,
      minPrice: parsedMin !== null && !Number.isNaN(parsedMin) ? parsedMin : null,
      maxPrice: parsedMax !== null && !Number.isNaN(parsedMax) ? parsedMax : null,
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.dismissArea} onPress={onClose} />
        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, Spacing.lg) },
          ]}
        >
          <View style={styles.handleBar} />

          <View style={styles.header}>
            <Text style={styles.title}>Filter & Sort</Text>
            <Pressable
              onPress={onClose}
              style={styles.closeBtn}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close filters"
            >
              <X size={20} color={Colors.primaryText} strokeWidth={2} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Sort By */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sort By</Text>
              <View style={styles.chipsWrap}>
                {SORT_OPTIONS.map((option) => {
                  const isActive = draft.sortBy === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      onPress={() =>
                        setDraft((prev) => ({ ...prev, sortBy: option.value }))
                      }
                      style={[styles.chip, isActive && styles.activeChip]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.activeChipText,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Price Range */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.chipsWrap}>
                {PRICE_RANGES.map((range) => {
                  const isActive =
                    draft.minPrice === range.min && draft.maxPrice === range.max;
                  return (
                    <Pressable
                      key={range.label}
                      onPress={() => handlePricePreset(range.min, range.max)}
                      style={[styles.chip, isActive && styles.activeChip]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.activeChipText,
                        ]}
                      >
                        {range.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.priceInputsRow}>
                <View style={styles.priceInputBox}>
                  <Text style={styles.priceInputLabel}>Min ($)</Text>
                  <TextInput
                    value={minText}
                    onChangeText={(text) => {
                      setMinText(text);
                      const num = text.trim() ? Number(text) : null;
                      setDraft((prev) => ({
                        ...prev,
                        minPrice: num !== null && !Number.isNaN(num) ? num : null,
                      }));
                    }}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor={Colors.secondaryText}
                    style={styles.priceInput}
                  />
                </View>

                <View style={styles.priceDivider} />

                <View style={styles.priceInputBox}>
                  <Text style={styles.priceInputLabel}>Max ($)</Text>
                  <TextInput
                    value={maxText}
                    onChangeText={(text) => {
                      setMaxText(text);
                      const num = text.trim() ? Number(text) : null;
                      setDraft((prev) => ({
                        ...prev,
                        maxPrice: num !== null && !Number.isNaN(num) ? num : null,
                      }));
                    }}
                    keyboardType="numeric"
                    placeholder="500"
                    placeholderTextColor={Colors.secondaryText}
                    style={styles.priceInput}
                  />
                </View>
              </View>
            </View>

            {/* Size */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Size</Text>
              <View style={styles.sizeRow}>
                {SIZES.map((size) => {
                  const isActive = draft.sizes.includes(size);
                  return (
                    <Pressable
                      key={size}
                      onPress={() => toggleSize(size)}
                      style={[styles.sizeChip, isActive && styles.activeChip]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.activeChipText,
                        ]}
                      >
                        {size}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Color */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Color</Text>
              <View style={styles.chipsWrap}>
                {COLOR_NAMES.map((colorName) => {
                  const isActive = draft.colors.includes(colorName);
                  const hex = COLOR_PALETTE_OPTIONS[colorName].hex;
                  return (
                    <Pressable
                      key={colorName}
                      onPress={() => toggleColor(colorName)}
                      style={[styles.colorChip, isActive && styles.activeChip]}
                    >
                      <View
                        style={[
                          styles.colorDot,
                          { backgroundColor: hex },
                          colorName === 'White' && styles.whiteDotBorder,
                        ]}
                      />
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.activeChipText,
                        ]}
                      >
                        {colorName}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <PrimaryButton
              title="Reset"
              variant="outline"
              onPress={handleReset}
              style={styles.resetButton}
            />
            <PrimaryButton
              title="Apply Filters"
              variant="primary"
              onPress={handleApply}
              style={styles.applyButton}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    maxHeight: '86%',
    paddingTop: Spacing.sm,
  },
  handleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: Spacing.lg,
    gap: Spacing.xl,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    backgroundColor: Colors.secondarySurface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeChip: {
    backgroundColor: Colors.darkGreen,
    borderColor: Colors.darkGreen,
  },
  chipText: {
    ...Typography.captionMedium,
    color: Colors.primaryText,
  },
  activeChipText: {
    color: Colors.white,
  },
  sizeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sizeChip: {
    flex: 1,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.secondarySurface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    backgroundColor: Colors.secondarySurface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  whiteDotBorder: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  priceInputsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  priceInputBox: {
    flex: 1,
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  priceInputLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
    marginBottom: 2,
  },
  priceInput: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    paddingVertical: 0,
  },
  priceDivider: {
    width: 12,
    height: 1.5,
    backgroundColor: Colors.secondaryText,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  resetButton: {
    flex: 1,
  },
  applyButton: {
    flex: 2,
  },
});
