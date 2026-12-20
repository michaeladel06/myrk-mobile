import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CartItem, OrderSummaryData } from '../types/cart';
import { Product, ProductColorOption, ProductSize } from '../types/product';

export const makeCartItemId = (
  productId: string,
  size: ProductSize,
  colorName: string
): string => `${productId}__${size}__${colorName}`;

interface CartState {
  items: CartItem[];
  addItem: (
    product: Product,
    selectedSize: ProductSize,
    selectedColor: ProductColorOption,
    quantity?: number
  ) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateSelectedSize: (cartItemId: string, newSize: ProductSize) => void;
  updateSelectedColor: (
    cartItemId: string,
    newColor: ProductColorOption
  ) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getDiscount: () => number;
  getTotalQuantity: () => number;
  getOrderSummary: () => OrderSummaryData;
}

const FREE_SHIPPING_THRESHOLD = 200;
const STANDARD_SHIPPING = 12;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, selectedSize, selectedColor, quantity = 1) => {
        const cartItemId = makeCartItemId(
          product.id,
          selectedSize,
          selectedColor.name
        );
        set((state) => {
          const existing = state.items.find(
            (item) => item.cartItemId === cartItemId
          );
          if (existing) {
            const nextQty = Math.min(
              existing.quantity + quantity,
              product.stock
            );
            return {
              items: state.items.map((item) =>
                item.cartItemId === cartItemId
                  ? { ...item, quantity: nextQty }
                  : item
              ),
            };
          }
          const initialQty = Math.min(Math.max(1, quantity), product.stock);
          return {
            items: [
              ...state.items,
              {
                cartItemId,
                product,
                selectedSize,
                selectedColor,
                quantity: initialQty,
              },
            ],
          };
        });
      },

      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        }));
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) => {
            if (item.cartItemId !== cartItemId) return item;
            return {
              ...item,
              quantity: Math.min(quantity, item.product.stock),
            };
          }),
        }));
      },

      updateSelectedSize: (cartItemId, newSize) => {
        set((state) => {
          const target = state.items.find((i) => i.cartItemId === cartItemId);
          if (!target || target.selectedSize === newSize) return state;

          const newId = makeCartItemId(
            target.product.id,
            newSize,
            target.selectedColor.name
          );
          const duplicate = state.items.find((i) => i.cartItemId === newId);
          if (duplicate) {
            return {
              items: state.items
                .filter((i) => i.cartItemId !== cartItemId)
                .map((i) =>
                  i.cartItemId === newId
                    ? {
                        ...i,
                        quantity: Math.min(
                          i.quantity + target.quantity,
                          target.product.stock
                        ),
                      }
                    : i
                ),
            };
          }

          return {
            items: state.items.map((i) =>
              i.cartItemId === cartItemId
                ? { ...i, cartItemId: newId, selectedSize: newSize }
                : i
            ),
          };
        });
      },

      updateSelectedColor: (cartItemId, newColor) => {
        set((state) => {
          const target = state.items.find((i) => i.cartItemId === cartItemId);
          if (!target || target.selectedColor.name === newColor.name) {
            return state;
          }

          const newId = makeCartItemId(
            target.product.id,
            target.selectedSize,
            newColor.name
          );
          const duplicate = state.items.find((i) => i.cartItemId === newId);
          if (duplicate) {
            return {
              items: state.items
                .filter((i) => i.cartItemId !== cartItemId)
                .map((i) =>
                  i.cartItemId === newId
                    ? {
                        ...i,
                        quantity: Math.min(
                          i.quantity + target.quantity,
                          target.product.stock
                        ),
                      }
                    : i
                ),
            };
          }

          return {
            items: state.items.map((i) =>
              i.cartItemId === cartItemId
                ? { ...i, cartItemId: newId, selectedColor: newColor }
                : i
            ),
          };
        });
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),

      getDiscount: () =>
        get().items.reduce((sum, item) => {
          if (
            item.product.originalPrice &&
            item.product.originalPrice > item.product.price
          ) {
            return (
              sum +
              (item.product.originalPrice - item.product.price) * item.quantity
            );
          }
          return sum;
        }, 0),

      getTotalQuantity: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getOrderSummary: () => {
        const items = get().items;
        const subtotal = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
        const discount = items.reduce((sum, item) => {
          if (
            item.product.originalPrice &&
            item.product.originalPrice > item.product.price
          ) {
            return (
              sum +
              (item.product.originalPrice - item.product.price) * item.quantity
            );
          }
          return sum;
        }, 0);
        const shipping =
          items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
            ? 0
            : STANDARD_SHIPPING;
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

        return {
          subtotal,
          discount,
          shipping,
          total: subtotal + shipping,
          itemCount,
        };
      },
    }),
    {
      name: 'myrk-cart-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
