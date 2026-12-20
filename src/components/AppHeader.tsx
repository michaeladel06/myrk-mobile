import { useRouter } from 'expo-router';
import { ArrowLeft, Heart, Share2, ShoppingBag } from 'lucide-react-native';
import React from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore } from '../stores/cartStore';
import { useWishlistStore } from '../stores/wishlistStore';
import { Colors, FontFamily, Radius, Spacing, Typography } from '../theme';
import { FavoriteButton } from './FavoriteButton';

interface AppHeaderProps {
  variant?: 'home' | 'back';
  title?: string;
  transparent?: boolean;
  showWishlist?: boolean;
  showBag?: boolean;
  showShare?: boolean;
  productIdForWishlist?: string;
  shareMessage?: string;
  onBackPress?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  variant = 'home',
  title,
  transparent = false,
  showWishlist = true,
  showBag = true,
  showShare = false,
  productIdForWishlist,
  shareMessage,
  onBackPress,
}) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const totalCartItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const wishlistCount = useWishlistStore((state) => state.wishlistIds.length);

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: shareMessage || 'Check out this piece from MYRK.',
      });
    } catch {
      // User dismissed share sheet
    }
  };

  if (variant === 'home') {
    return (
      <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
        <View style={styles.brandRow}>
          <Text style={styles.brandName}>Myrk</Text>
        </View>

        <View style={styles.actionsRow}>
          {showWishlist ? (
            <Pressable
              onPress={() => router.push('/(tabs)/wishlist')}
              style={styles.iconButton}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Open wishlist"
            >
              <Heart
                size={21}
                color={Colors.primaryText}
                strokeWidth={1.8}
              />
              {wishlistCount > 0 ? <View style={styles.dotBadge} /> : null}
            </Pressable>
          ) : null}

          {showBag ? (
            <Pressable
              onPress={() => router.push('/(tabs)/cart')}
              style={styles.iconButton}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Open shopping bag"
            >
              <ShoppingBag
                size={21}
                color={Colors.primaryText}
                strokeWidth={1.8}
              />
              {totalCartItems > 0 ? (
                <View style={styles.countBadge}>
                  <Text style={styles.countBadgeText}>
                    {totalCartItems > 99 ? '99+' : totalCartItems}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View
      pointerEvents={transparent ? 'box-none' : 'auto'}
      style={[
        styles.container,
        transparent && styles.transparentContainer,
        { paddingTop: insets.top + (transparent ? Spacing.md : Spacing.sm) },
      ]}
    >
      <Pressable
        onPress={handleBack}
        style={[styles.iconButton, transparent && styles.floatingIconButton]}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <ArrowLeft size={21} color={Colors.primaryText} strokeWidth={1.9} />
      </Pressable>

      {!transparent && title ? (
        <Text style={styles.centerTitle} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View pointerEvents="none" style={styles.spacer} />
      )}

      <View pointerEvents={transparent ? 'box-none' : 'auto'} style={styles.actionsRow}>
        {productIdForWishlist ? (
          <FavoriteButton
            productId={productIdForWishlist}
            variant="ghost"
            size={19}
            style={transparent ? styles.floatingIconButton : undefined}
          />
        ) : showWishlist ? (
          <Pressable
            onPress={() => router.push('/(tabs)/wishlist')}
            style={[styles.iconButton, transparent && styles.floatingIconButton]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Open wishlist"
          >
            <Heart size={20} color={Colors.primaryText} strokeWidth={1.8} />
            {wishlistCount > 0 ? <View style={styles.dotBadge} /> : null}
          </Pressable>
        ) : null}

        {showShare ? (
          <Pressable
            onPress={handleShare}
            style={[styles.iconButton, transparent && styles.floatingIconButton]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Share product"
          >
            <Share2 size={19} color={Colors.primaryText} strokeWidth={1.8} />
          </Pressable>
        ) : null}

        {showBag ? (
          <Pressable
            onPress={() => router.push('/(tabs)/cart')}
            style={styles.iconButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Open shopping bag"
          >
            <ShoppingBag
              size={20}
              color={Colors.primaryText}
              strokeWidth={1.8}
            />
            {totalCartItems > 0 ? (
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>
                  {totalCartItems > 99 ? '99+' : totalCartItems}
                </Text>
              </View>
            ) : null}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  transparentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  spacer: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandName: {
    fontFamily: FontFamily.logo,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.primaryText,
    letterSpacing: 0.5,
  },
  centerTitle: {
    ...Typography.h3,
    color: Colors.primaryText,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: Spacing.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  floatingIconButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(232, 236, 233, 0.9)',
    shadowColor: '#17231D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  countBadge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  countBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.white,
  },
  dotBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.primaryGreen,
  },
});
