import ShopAllProducts from "@/components/ShopAllProducts";
import FilterModal from "@/components/FilterModal";
import { ProductFilterProvider } from "@/contexts/product-filter-context";

export default function ShopPage() {
  return (
    <ProductFilterProvider>
      <ShopAllProducts />
      <FilterModal />
    </ProductFilterProvider>
  );
}
