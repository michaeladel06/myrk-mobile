import React, { useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Colors, Spacing } from '../theme';
import { PromoBannerData } from '../types/product';
import { PromoBanner } from './PromoBanner';

interface PromoCarouselProps {
  banners: PromoBannerData[];
  onBannerPress: (banner: PromoBannerData) => void;
}

export const PromoCarousel: React.FC<PromoCarouselProps> = ({
  banners,
  onBannerPress,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();
  const snapInterval = width - Spacing.lg * 2 + Spacing.md;
  const listRef = useRef<FlatList<PromoBannerData>>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / snapInterval);
    if (index >= 0 && index < banners.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={banners}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.itemWrapper}>
            <PromoBanner banner={item} onPress={onBannerPress} />
          </View>
        )}
      />

      <View style={styles.dotsRow}>
        {banners.map((banner, index) => {
          const isActive = index === activeIndex;
          return (
            <View
              key={banner.id}
              style={[styles.dot, isActive && styles.activeDot]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  itemWrapper: {
    // spacing handled by gap
  },
  dotsRow: {
    position: 'absolute',
    bottom: Spacing.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  activeDot: {
    width: 14,
    backgroundColor: '#6D857B',
  },
});
