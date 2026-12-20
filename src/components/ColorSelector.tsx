import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { ProductColorOption } from '../types/product';

interface ColorSelectorProps {
  colors: ProductColorOption[];
  selectedColor: ProductColorOption;
  onSelectColor: (color: ProductColorOption) => void;
}

export const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors,
  selectedColor,
  onSelectColor,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Color</Text>
        <Text style={styles.colorName}>{selectedColor.name}</Text>
      </View>

      <View style={styles.row}>
        {colors.map((color) => {
          const isSelected = selectedColor.name === color.name;
          return (
            <Pressable
              key={color.name}
              onPress={() => onSelectColor(color)}
              accessibilityRole="button"
              accessibilityLabel={`Color ${color.name}`}
              accessibilityState={{ selected: isSelected }}
              style={[styles.outerRing, isSelected && styles.activeRing]}
            >
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: color.hex },
                  color.name === 'White' && styles.whiteSwatchBorder,
                ]}
              />
            </Pressable>
          );
        })}
      </View>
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
  colorName: {
    ...Typography.captionMedium,
    color: Colors.secondaryText,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  outerRing: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  activeRing: {
    borderColor: Colors.primaryGreen,
  },
  swatch: {
    width: 20,
    height: 20,
    borderRadius: Radius.xs,
  },
  whiteSwatchBorder: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
});
