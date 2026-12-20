import { create } from 'zustand';
import { Gender, ProductFilterState } from '../types/product';

export const DEFAULT_FILTERS: ProductFilterState = {
  minPrice: null,
  maxPrice: null,
  sizes: [],
  colors: [],
  sortBy: 'recommended',
};

interface AppState {
  selectedGender: Gender;
  selectedCategory: string;
  searchQuery: string;
  recentSearches: string[];
  filters: ProductFilterState;
  setGender: (gender: Gender) => void;
  setCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  setFilters: (filters: ProductFilterState) => void;
  resetFilters: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedGender: 'women',
  selectedCategory: 'All',
  searchQuery: '',
  recentSearches: ['Linen Dress', 'Cashmere', 'Loafers'],
  filters: DEFAULT_FILTERS,

  setGender: (gender) =>
    set({
      selectedGender: gender,
      selectedCategory: 'All',
    }),

  setCategory: (category) => set({ selectedCategory: category }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  addRecentSearch: (query) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    set((state) => {
      const filtered = state.recentSearches.filter(
        (item) => item.toLowerCase() !== trimmed.toLowerCase()
      );
      return { recentSearches: [trimmed, ...filtered].slice(0, 6) };
    });
  },

  removeRecentSearch: (query) =>
    set((state) => ({
      recentSearches: state.recentSearches.filter((item) => item !== query),
    })),

  clearRecentSearches: () => set({ recentSearches: [] }),

  setFilters: (filters) => set({ filters }),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}));
