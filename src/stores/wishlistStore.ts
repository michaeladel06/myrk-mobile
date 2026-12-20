import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface WishlistState {
  wishlistIds: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  isFavorited: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlistIds: [],

      addToWishlist: (productId) => {
        set((state) => {
          if (state.wishlistIds.includes(productId)) return state;
          return { wishlistIds: [...state.wishlistIds, productId] };
        });
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          wishlistIds: state.wishlistIds.filter((id) => id !== productId),
        }));
      },

      toggleFavorite: (productId) => {
        const exists = get().wishlistIds.includes(productId);
        if (exists) {
          get().removeFromWishlist(productId);
        } else {
          get().addToWishlist(productId);
        }
      },

      isFavorited: (productId) => get().wishlistIds.includes(productId),

      clearWishlist: () => set({ wishlistIds: [] }),
    }),
    {
      name: 'myrk-wishlist-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
