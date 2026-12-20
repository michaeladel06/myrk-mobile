import { Gender, Product, ProductFilterState } from '../types/product';

interface FilterProductsParams {
  products: Product[];
  gender?: Gender | 'all';
  category?: string;
  searchQuery?: string;
  filters?: ProductFilterState;
}

export const filterAndSortProducts = ({
  products,
  gender = 'all',
  category = 'All',
  searchQuery = '',
  filters,
}: FilterProductsParams): Product[] => {
  let result = [...products];

  if (gender !== 'all') {
    result = result.filter((p) => p.gender === gender);
  }

  if (category && category !== 'All') {
    if (category === 'Trending') {
      result = result.filter((p) => p.isBestSeller || p.isNew);
    } else if (category === 'New Arrivals') {
      result = result.filter((p) => p.isNew);
    } else if (category === 'Best Sellers') {
      result = result.filter((p) => p.isBestSeller);
    } else {
      result = result.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }
  }

  const trimmedQuery = searchQuery.trim().toLowerCase();
  if (trimmedQuery) {
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmedQuery) ||
        p.brand.toLowerCase().includes(trimmedQuery) ||
        p.category.toLowerCase().includes(trimmedQuery) ||
        p.description.toLowerCase().includes(trimmedQuery)
    );
  }

  if (filters) {
    if (filters.minPrice !== null) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== null) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.sizes.length > 0) {
      result = result.filter((p) =>
        filters.sizes.some((size) => p.availableSizes.includes(size))
      );
    }
    if (filters.colors.length > 0) {
      result = result.filter((p) =>
        filters.colors.some((colorName) =>
          p.availableColors.some((c) => c.name === colorName)
        )
      );
    }

    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'best_rated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'recommended':
      default:
        result.sort(
          (a, b) =>
            Number(b.isBestSeller) * 2 +
            Number(b.isNew) -
            (Number(a.isBestSeller) * 2 + Number(a.isNew))
        );
        break;
    }
  }

  return result;
};

export const countActiveFilters = (filters: ProductFilterState): number => {
  let count = 0;
  if (filters.minPrice !== null || filters.maxPrice !== null) count += 1;
  if (filters.sizes.length > 0) count += 1;
  if (filters.colors.length > 0) count += 1;
  if (filters.sortBy !== 'recommended') count += 1;
  return count;
};
