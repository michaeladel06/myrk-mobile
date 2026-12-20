import { Clock, Search, TrendingUp, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../src/components/AppHeader';
import { EmptyState } from '../src/components/EmptyState';
import { FilterBottomSheet } from '../src/components/FilterBottomSheet';
import { ProductGrid } from '../src/components/ProductGrid';
import { SearchBar } from '../src/components/SearchBar';
import { PRODUCTS } from '../src/data/products';
import { useAppStore } from '../src/stores/appStore';
import { Colors, Radius, Spacing, Typography } from '../src/theme';
import {
  countActiveFilters,
  filterAndSortProducts,
} from '../src/utils/productFilters';

const POPULAR_SEARCHES = [
  'Linen',
  'Silk',
  'Loafers',
  'Cashmere',
  'Tote',
  'Oxford',
];

export default function SearchScreen() {
  const {
    searchQuery,
    setSearchQuery,
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
    filters,
    setFilters,
  } = useAppStore();

  const [filterVisible, setFilterVisible] = useState(false);

  const matchingProducts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return filterAndSortProducts({
      products: PRODUCTS,
      gender: 'all',
      category: 'All',
      searchQuery,
      filters,
    });
  }, [searchQuery, filters]);

  const activeFilterCount = countActiveFilters(filters);

  const handleSelectSuggestion = (term: string) => {
    setSearchQuery(term);
    addRecentSearch(term);
  };

  return (
    <View style={styles.screen}>
      <AppHeader variant="back" title="Search" />

      <SearchBar
        editable
        autoFocus
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={() => addRecentSearch(searchQuery)}
        onFilterPress={() => setFilterVisible(true)}
        activeFilterCount={activeFilterCount}
      />

      {!searchQuery.trim() ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.suggestionsContent}
        >
          {recentSearches.length > 0 ? (
            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleRow}>
                  <Clock
                    size={16}
                    color={Colors.secondaryText}
                    strokeWidth={1.8}
                  />
                  <Text style={styles.sectionTitle}>Recent Searches</Text>
                </View>
                <Pressable onPress={clearRecentSearches} hitSlop={8}>
                  <Text style={styles.clearText}>Clear All</Text>
                </Pressable>
              </View>

              <View style={styles.chipsWrap}>
                {recentSearches.map((term) => (
                  <View key={term} style={styles.recentChip}>
                    <Pressable
                      onPress={() => handleSelectSuggestion(term)}
                      hitSlop={4}
                    >
                      <Text style={styles.chipText}>{term}</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => removeRecentSearch(term)}
                      hitSlop={6}
                    >
                      <X
                        size={14}
                        color={Colors.secondaryText}
                        strokeWidth={2}
                      />
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <TrendingUp
                size={16}
                color={Colors.primaryGreen}
                strokeWidth={1.8}
              />
              <Text style={styles.sectionTitle}>Popular Searches</Text>
            </View>

            <View style={styles.chipsWrap}>
              {POPULAR_SEARCHES.map((term) => (
                <Pressable
                  key={term}
                  onPress={() => handleSelectSuggestion(term)}
                  style={styles.popularChip}
                >
                  <Text style={styles.chipText}>{term}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : matchingProducts.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <EmptyState
            icon={
              <Search
                size={32}
                color={Colors.primaryGreen}
                strokeWidth={1.6}
              />
            }
            title="No results found"
            description={`We couldn't find any pieces matching "${searchQuery.trim()}".`}
            actionTitle="Clear Search"
            onActionPress={() => setSearchQuery('')}
          />
        </View>
      ) : (
        <ProductGrid
          products={matchingProducts}
          ListHeaderComponent={
            <Text style={styles.resultsLabel}>
              {matchingProducts.length}{' '}
              {matchingProducts.length === 1 ? 'result' : 'results'} for "
              {searchQuery.trim()}"
            </Text>
          }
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
  suggestionsContent: {
    padding: Spacing.lg,
    gap: Spacing.xl,
  },
  section: {
    gap: Spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  sectionTitle: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  clearText: {
    ...Typography.captionMedium,
    color: Colors.primaryGreen,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  popularChip: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    ...Typography.bodyMedium,
    color: Colors.primaryText,
  },
  emptyWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  resultsLabel: {
    ...Typography.caption,
    color: Colors.secondaryText,
    marginBottom: Spacing.xs,
  },
  gridContent: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
});
