import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppHeader } from '../../src/components/AppHeader';
import { CategoryList } from '../../src/components/CategoryList';
import { FilterBottomSheet } from '../../src/components/FilterBottomSheet';
import { GenderSelector } from '../../src/components/GenderSelector';
import { ProductCarousel } from '../../src/components/ProductCarousel';
import { PromoCarousel } from '../../src/components/PromoCarousel';
import { SearchBar } from '../../src/components/SearchBar';
import { SectionHeader } from '../../src/components/SectionHeader';
import { PROMO_BANNERS } from '../../src/data/banners';
import { CATEGORIES } from '../../src/data/categories';
import { PRODUCTS } from '../../src/data/products';
import { useAppStore } from '../../src/stores/appStore';
import { Colors, Spacing } from '../../src/theme';
import {
  CategoryItemData,
  ProductFilterState,
  PromoBannerData,
} from '../../src/types/product';
import { countActiveFilters } from '../../src/utils/productFilters';

export default function HomeScreen() {
  const router = useRouter();
  const { selectedGender, setGender, filters, setFilters } = useAppStore();
  const [filterVisible, setFilterVisible] = useState(false);

  const genderCategories = useMemo(
    () => CATEGORIES.filter((c) => c.gender === selectedGender),
    [selectedGender]
  );

  const genderProducts = useMemo(
    () => PRODUCTS.filter((p) => p.gender === selectedGender),
    [selectedGender]
  );

  const trendingProducts = useMemo(
    () => genderProducts.filter((p) => p.isBestSeller || p.isNew).slice(0, 6),
    [genderProducts]
  );

  const newArrivals = useMemo(
    () => genderProducts.filter((p) => p.isNew),
    [genderProducts]
  );

  const bestSellers = useMemo(
    () => genderProducts.filter((p) => p.isBestSeller),
    [genderProducts]
  );

  const activeFilterCount = countActiveFilters(filters);

  const handleCategoryPress = (category: CategoryItemData) => {
    router.push(`/category/${encodeURIComponent(category.slug)}`);
  };

  const handleBannerPress = (banner: PromoBannerData) => {
    setGender(banner.gender);
    router.push(`/category/${encodeURIComponent(banner.targetCategory)}`);
  };

  const handleApplyFilters = (nextFilters: ProductFilterState) => {
    setFilters(nextFilters);
    router.push('/category/All');
  };

  return (
    <View style={styles.screen}>
      <AppHeader variant="home" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SearchBar
          onPress={() => router.push('/search')}
          onFilterPress={() => setFilterVisible(true)}
          activeFilterCount={activeFilterCount}
        />

        <GenderSelector selected={selectedGender} onSelect={setGender} />

        <PromoCarousel
          banners={PROMO_BANNERS}
          onBannerPress={handleBannerPress}
        />

        <View style={styles.section}>
          <SectionHeader
            title="Categories"
            actionText="See All"
            onActionPress={() => router.push('/category/All')}
          />
          <CategoryList
            categories={genderCategories}
            onCategoryPress={handleCategoryPress}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Trending Now"
            actionText="See All"
            onActionPress={() => router.push('/category/Trending')}
          />
          <ProductCarousel products={trendingProducts} />
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="New Arrivals"
            actionText="See All"
            onActionPress={() =>
              router.push(`/category/${encodeURIComponent('New Arrivals')}`)
            }
          />
          <ProductCarousel products={newArrivals} />
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Best Sellers"
            actionText="See All"
            onActionPress={() =>
              router.push(`/category/${encodeURIComponent('Best Sellers')}`)
            }
          />
          <ProductCarousel products={bestSellers} />
        </View>
      </ScrollView>

      <FilterBottomSheet
        visible={filterVisible}
        initialFilters={filters}
        onClose={() => setFilterVisible(false)}
        onApply={handleApplyFilters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingTop: Spacing.xs,
    paddingBottom: 116,
    gap: Spacing.xl,
  },
  section: {
    // spacing handled by parent gap
  },
});
