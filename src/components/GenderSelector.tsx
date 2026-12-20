import React, { useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { Gender } from '../types/product';

interface GenderSelectorProps {
  selected: Gender;
  onSelect: (gender: Gender) => void;
}

const OPTIONS: { label: string; value: Gender }[] = [
  { label: 'Women', value: 'women' },
  { label: 'Men', value: 'men' },
];

export const GenderSelector: React.FC<GenderSelectorProps> = ({
  selected,
  onSelect,
}) => {
  const [rowWidth, setRowWidth] = useState(0);
  const selectedIndex = Math.max(
    OPTIONS.findIndex((option) => option.value === selected),
    0
  );
  const prevIndexRef = useRef(selectedIndex);

  const indicatorX = useSharedValue(0);
  const stretchX = useSharedValue(1);
  const stretchY = useSharedValue(1);

  const tabWidth = rowWidth > 0 ? rowWidth / OPTIONS.length : 0;

  useEffect(() => {
    if (tabWidth <= 0) return;
    const targetX = selectedIndex * tabWidth;

    if (prevIndexRef.current !== selectedIndex) {
      prevIndexRef.current = selectedIndex;
      indicatorX.value = withSpring(targetX, {
        damping: 17,
        stiffness: 185,
        mass: 0.85,
      });
      stretchX.value = withSequence(
        withTiming(1.14, { duration: 110 }),
        withSpring(1, { damping: 14, stiffness: 210 })
      );
      stretchY.value = withSequence(
        withTiming(0.9, { duration: 110 }),
        withSpring(1, { damping: 14, stiffness: 210 })
      );
    } else {
      indicatorX.value = targetX;
    }
  }, [selectedIndex, tabWidth, indicatorX, stretchX, stretchY]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: tabWidth > 0 ? 1 : 0,
    width: tabWidth,
    transform: [
      { translateX: indicatorX.value },
      { scaleX: stretchX.value },
      { scaleY: stretchY.value },
    ],
  }));

  const handleRowLayout = (event: LayoutChangeEvent) => {
    setRowWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabsRow} onLayout={handleRowLayout}>
        <Animated.View
          pointerEvents="none"
          style={[styles.liquidIndicator, indicatorStyle]}
        />
        {OPTIONS.map((option) => {
          const isActive = selected === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onSelect(option.value)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              style={styles.pill}
            >
              <Text style={[styles.label, isActive && styles.activeLabel]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: 4,
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  liquidIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: Radius.sm,
    backgroundColor: Colors.darkGreen,
  },
  pill: {
    flex: 1,
    height: 40,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  label: {
    ...Typography.subtitle,
    color: Colors.secondaryText,
    fontWeight: '600',
  },
  activeLabel: {
    color: Colors.white,
  },
});
