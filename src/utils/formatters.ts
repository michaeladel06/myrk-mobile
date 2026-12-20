export const formatPrice = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

export const formatDiscountPercent = (
  price: number,
  originalPrice?: number
): number | null => {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};
