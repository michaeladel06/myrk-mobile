import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { PromoBannerData } from '../types/product';
import { OptimizedImage } from './OptimizedImage';

interface PromoBannerProps {
  banner: PromoBannerData;
  onPress: (banner: PromoBannerData) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  banner,
  onPress,
}) => {
  const { width } = useWindowDimensions();
  const cardWidth = width - Spacing.lg * 2;

  return (
    <Pressable
      onPress={() => onPress(banner)}
      style={[styles.card, { width: cardWidth }]}
      accessibilityRole="button"
      accessibilityLabel={`${banner.title} - ${banner.ctaText}`}
    >
      <OptimizedImage uri={banner.image} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.labelBadge}>
          <Text style={styles.labelText}>{banner.label}</Text>
        </View>

        <View>
          <Text style={styles.title}>{banner.title}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {banner.description}
          </Text>
        </View>

        <View style={styles.ctaButton}>
          <Text style={styles.ctaText}>{banner.ctaText}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 232,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: '#D6E4DD',
  },
  image: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: Spacing.lg,
  },
  labelBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  labelText: {
    fontFamily: Typography.bodyMedium.fontFamily,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  title: {
    ...Typography.h2,
    fontSize: 20,
    lineHeight: 24,
    color: Colors.darkGreen,
    maxWidth: '62%',
    marginBottom: 4,
  },
  description: {
    ...Typography.caption,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.primaryText,
    maxWidth: '58%',
  },
  ctaButton: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.darkGreen,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: 10,
    borderRadius: Radius.sm + 2,
  },
  ctaText: {
    ...Typography.captionMedium,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
});
