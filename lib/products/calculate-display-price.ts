type VariantPrice = {
  price: number;
  originalPrice: number | null;
};

export function calculateDisplayPrice(variant: VariantPrice) {
  const displayPrice = variant.price;
  const displayOriginalPrice = variant.originalPrice;

  const displayDiscountPercent =
    displayOriginalPrice && displayOriginalPrice > displayPrice
      ? Math.round(
          ((displayOriginalPrice - displayPrice) / displayOriginalPrice) * 100,
        )
      : 0;

  return {
    displayPrice,
    displayOriginalPrice,
    displayDiscountPercent,
  };
}
