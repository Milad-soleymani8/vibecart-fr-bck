"use client";
import { createContentHooks } from "@/lib/hooks/create-content-hooks";
import { crazyDealApi } from "@/lib/api/crazy-deals";

export const {
  useActive: useActiveCrazyDeals,
  useAll: useAllCrazyDeals,
  useCreate: useCreateCrazyDeal,
  useUpdate: useUpdateCrazyDeal,
  useDelete: useDeleteCrazyDeal,
} = createContentHooks("crazy-deals", crazyDealApi);
