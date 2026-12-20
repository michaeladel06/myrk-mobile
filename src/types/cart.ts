import { Product, ProductColorOption, ProductSize } from './product';

export interface CartItem {
  cartItemId: string;
  product: Product;
  selectedSize: ProductSize;
  selectedColor: ProductColorOption;
  quantity: number;
}

export interface OrderSummaryData {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  itemCount: number;
}
