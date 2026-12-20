import { useLocalSearchParams, useRouter } from 'expo-router';
import { PackageSearch } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../../src/components/AppHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { FilterBottomSheet } from '../../src/components/FilterBottomSheet';
import { ProductGrid } from '../../src/components/ProductGrid';
import { SearchBar } from '../../src/components/SearchBar';
import { FILTER_CHIPS_BY_GENDER } from '../../src/data/categories';
import { PRODUCTS } from '../../src/data/products';
import { useAppStore } from '../../src/stores/appStore';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import {
  countActiveFilters,
  filterAndSortProducts,
} from '../../src/utils/productFilters';

export default function CategoryProductsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const initialCategory = params.category
    ? decodeURIComponent(params.category)
    : 'All';

  const { selectedGender, filters, setFilters, resetFilters } = useAppStore();
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [filterVisible, setFilterVisible] = useState(false);

  useEffect(() => {
    if (params.category) {
      setActiveCategory(decodeURIComponent(params.category));
    }
  }, [params.category]);

  const chips = FILTER_CHIPS_BY_GENDER[selectedGender];
  const hasMatchingChip = chips.some(
    (chip) => chip.toLowerCase() === activeCategory.toLowerCase()
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts({
        products: PRODUCTS,
        gender: selectedGender,
        category: activeCategory,
        filters,
      }),
    [selectedGender, activeCategory, filters]
  );

  const activeFilterCount = countActiveFilters(filters);

  const headerTitle =
    activeCategory === 'All'
      ? selectedGender === 'women'
        ? "Women's Collection"
        : "Men's Collection"
      : activeCategory;

  return (
    <View style={styles.screen}>
      <AppHeader variant="back" title={headerTitle} />

      <View style={styles.controls}>
        <SearchBar
          onPress={() => router.push('/search')}
          onFilterPress={() => setFilterVisible(true)}
          activeFilterCount={activeFilterCount}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {chips.map((chip) => {
            const isActive = hasMatchingChip
              ? activeCategory.toLowerCase() === chip.toLowerCase()
              : chip === 'All';
            return (
              <Pressable
                key={chip}
                onPress={() => setActiveCategory(chip)}
                style={[styles.chip, isActive && styles.activeChip]}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
              >
                <Text
                  style={[styles.chipText, isActive && styles.activeChipText]}
                >
                  {chip}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.metaRow}>
          <Text style={styles.resultCount}>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </Text>
          {activeFilterCount > 0 ? (
            <Pressable onPress={resetFilters} hitSlop={8}>
              <Text style={styles.resetText}>Reset Filters</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {filteredProducts.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <EmptyState
            icon={
              <PackageSearch
                size={32}
                color={Colors.primaryGreen}
                strokeWidth={1.6}
              />
            }
            title="No matching pieces"
            description="Try adjusting your filters or exploring another category."
            actionTitle="Reset Filters"
            onActionPress={() => {
              resetFilters();
              setActiveCategory('All');
            }}
          />
        </View>
      ) : (
        <ProductGrid
          products={filteredProducts}
          contentContainerStyle={styles.gridContent}
        />
      )}

      <FilterBottomSheet
        visible={filterVisible}
        initialFilters={filters}
        onClose={() => setFilterVisible(false)}
        onApply={setFilters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  controls: {
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  chipsRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 9,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  resultCount: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  resetText: {
    ...Typography.captionMedium,
    color: Colors.primaryGreen,
  },
  emptyWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  gridContent: {
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxl,
  },
});
