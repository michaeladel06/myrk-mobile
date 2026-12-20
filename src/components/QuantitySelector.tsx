import { Minus, Plus } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';

interface QuantitySelectorProps {
  quantity: number;
  maxStock: number;
  onIncrease: () => void;
  onDecrease: () => void;
  compact?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  maxStock,
  onIncrease,
  onDecrease,
  compact = false,
}) => {
  const canDecrease = quantity > 1;
  const canIncrease = quantity < maxStock;

  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      <Pressable
        onPress={onDecrease}
        disabled={!canDecrease}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        style={[
          styles.button,
          compact && styles.compactButton,
          !canDecrease && styles.disabledButton,
        ]}
      >
        <Minus
          size={compact ? 14 : 16}
          color={canDecrease ? Colors.primaryText : Colors.secondaryText}
          strokeWidth={2}
        />
      </Pressable>

      <Text style={[styles.value, compact && styles.compactValue]}>
        {quantity}
      </Text>

      <Pressable
        onPress={onIncrease}
        disabled={!canIncrease}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        style={[
          styles.button,
          compact && styles.compactButton,
          !canIncrease && styles.disabledButton,
        ]}
      >
        <Plus
          size={compact ? 14 : 16}
          color={canIncrease ? Colors.primaryText : Colors.secondaryText}
          strokeWidth={2}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 4,
    height: 44,
    alignSelf: 'flex-start',
  },
  compactContainer: {
    height: 34,
    borderRadius: Radius.sm,
  },
  button: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
  },
  compactButton: {
    width: 28,
    height: 28,
  },
  disabledButton: {
    opacity: 0.4,
  },
  value: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    minWidth: 32,
    textAlign: 'center',
    fontWeight: '600',
  },
  compactValue: {
    ...Typography.bodyMedium,
    minWidth: 24,
  },
});
