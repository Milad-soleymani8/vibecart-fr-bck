"use client";
import { createContentHooks } from "@/lib/hooks/create-content-hooks";
import { specialComboApi } from "@/lib/api/special-combos";

export const {
  useActive: useActiveSpecialCombos,
  useAll: useAllSpecialCombos,
  useCreate: useCreateSpecialCombo,
  useUpdate: useUpdateSpecialCombo,
  useDelete: useDeleteSpecialCombo,
} = createContentHooks("special-combos", specialComboApi);
