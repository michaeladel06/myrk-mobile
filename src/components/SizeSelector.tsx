import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { ProductSize } from '../types/product';

interface SizeSelectorProps {
  availableSizes: ProductSize[];
  selectedSize: ProductSize | null;
  onSelectSize: (size: ProductSize) => void;
  error?: string | null;
}

const ALL_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL'];

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  availableSizes,
  selectedSize,
  onSelectSize,
  error,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Select Size</Text>
        {selectedSize ? (
          <Text style={styles.selectedText}>Size {selectedSize}</Text>
        ) : (
          <Text style={styles.hintText}>Required</Text>
        )}
      </View>

      <View style={styles.row}>
        {ALL_SIZES.map((size) => {
          const isAvailable = availableSizes.includes(size);
          const isSelected = selectedSize === size;

          return (
            <Pressable
              key={size}
              disabled={!isAvailable}
              onPress={() => onSelectSize(size)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected, disabled: !isAvailable }}
              style={[
                styles.chip,
                isSelected && styles.selectedChip,
                !isAvailable && styles.disabledChip,
                error && !selectedSize && isAvailable && styles.errorBorder,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.selectedChipText,
                  !isAvailable && styles.disabledChipText,
                ]}
              >
                {size}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  selectedText: {
    ...Typography.captionMedium,
    color: Colors.primaryGreen,
  },
  hintText: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    minWidth: 44,
    height: 36,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedChip: {
    backgroundColor: Colors.darkGreen,
    borderColor: Colors.darkGreen,
  },
  disabledChip: {
    backgroundColor: Colors.secondarySurface,
    opacity: 0.45,
  },
  errorBorder: {
    borderColor: Colors.discount,
  },
  chipText: {
    ...Typography.captionMedium,
    fontSize: 13,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  selectedChipText: {
    color: Colors.white,
  },
  disabledChipText: {
    color: Colors.secondaryText,
    textDecorationLine: 'line-through',
  },
  errorText: {
    ...Typography.captionMedium,
    color: Colors.discount,
  },
});
