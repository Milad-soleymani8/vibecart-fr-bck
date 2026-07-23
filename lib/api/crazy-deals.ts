import { createContentApi } from "./content-crud";
import type { CrazyDeal, CrazyDealInput } from "@/types/crazy-deal";

export const crazyDealApi = createContentApi<CrazyDeal, CrazyDealInput>(
  "/api/crazy-deals",
);
