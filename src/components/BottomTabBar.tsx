import { Tabs } from 'expo-router';
import { Heart, Home, ShoppingBag, User } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore } from '../stores/cartStore';
import { Colors, Radius, Shadows, Spacing } from '../theme';

const PILL_WIDTH = 48;
const PILL_HEIGHT = 44;

type TabsBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

interface TabIconProps {
  routeName: string;
  isFocused: boolean;
  cartCount: number;
}

const TabIcon: React.FC<TabIconProps> = ({
  routeName,
  isFocused,
  cartCount,
}) => {
  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(isFocused ? 1.06 : 0.94, {
          damping: 15,
          stiffness: 240,
        }),
      },
    ],
  }));

  const color = isFocused ? Colors.white : Colors.secondaryText;
  const strokeWidth = isFocused ? 2.1 : 1.8;

  const renderIcon = () => {
    switch (routeName) {
      case 'index':
        return <Home size={23} color={color} strokeWidth={strokeWidth} />;
      case 'wishlist':
        return <Heart size={23} color={color} strokeWidth={strokeWidth} />;
      case 'cart':
        return (
          <ShoppingBag size={23} color={color} strokeWidth={strokeWidth} />
        );
      case 'profile':
        return <User size={23} color={color} strokeWidth={strokeWidth} />;
      default:
        return <Home size={23} color={color} strokeWidth={strokeWidth} />;
    }
  };

  return (
    <Animated.View style={[styles.iconPill, animatedIconStyle]}>
      {renderIcon()}
      {routeName === 'cart' && cartCount > 0 ? (
        <View
          style={[styles.badge, isFocused && styles.activeBadge]}
        >
          <Text
            style={[styles.badgeText, isFocused && styles.activeBadgeText]}
          >
            {cartCount > 99 ? '99+' : cartCount}
          </Text>
        </View>
      ) : null}
    </Animated.View>
  );
};

export const BottomTabBar: React.FC<TabsBarProps> = ({
  state,
  descriptors,
  emitter,
  navigateToTab,
}) => {
  const insets = useSafeAreaInsets();
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const [rowWidth, setRowWidth] = useState(0);
  const prevIndexRef = useRef(state.index);

  const indicatorX = useSharedValue(0);
  const stretchX = useSharedValue(1);
  const stretchY = useSharedValue(1);

  const tabCount = Math.max(state.routes.length, 1);
  const tabWidth = rowWidth > 0 ? rowWidth / tabCount : 0;

  useEffect(() => {
    if (tabWidth <= 0) return;
    const targetX = state.index * tabWidth + (tabWidth - PILL_WIDTH) / 2;

    if (prevIndexRef.current !== state.index) {
      prevIndexRef.current = state.index;
      indicatorX.value = withSpring(targetX, {
        damping: 17,
        stiffness: 185,
        mass: 0.85,
      });
      stretchX.value = withSequence(
        withTiming(1.22, { duration: 110 }),
        withSpring(1, { damping: 14, stiffness: 210 })
      );
      stretchY.value = withSequence(
        withTiming(0.88, { duration: 110 }),
        withSpring(1, { damping: 14, stiffness: 210 })
      );
    } else {
      indicatorX.value = targetX;
    }
  }, [state.index, tabWidth, indicatorX, stretchX, stretchY]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: tabWidth > 0 ? 1 : 0,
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
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, Spacing.md) },
      ]}
    >
      <View style={styles.bar}>
        <View style={styles.tabsRow} onLayout={handleRowLayout}>
          <Animated.View
            pointerEvents="none"
            style={[styles.liquidIndicator, indicatorStyle]}
          />
          {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabItem}
            >
              <TabIcon
                routeName={route.name}
                isFocused={isFocused}
                cartCount={cartCount}
              />
            </Pressable>
          );
        })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    alignItems: 'center',
  },
  bar: {
    width: '78%',
    maxWidth: 280,
    height: 64,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl + 4,
    paddingHorizontal: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.floatingBar,
  },
  tabsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  liquidIndicator: {
    position: 'absolute',
    left: 0,
    width: PILL_WIDTH,
    height: PILL_HEIGHT,
    borderRadius: Radius.lg,
    backgroundColor: Colors.darkGreen,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    zIndex: 1,
  },
  iconPill: {
    width: PILL_WIDTH,
    height: PILL_HEIGHT,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  activeBadge: {
    backgroundColor: Colors.surface,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.white,
  },
  activeBadgeText: {
    color: Colors.darkGreen,
  },
});
