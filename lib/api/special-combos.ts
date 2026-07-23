import { createContentApi } from "./content-crud";
import type { SpecialCombo, SpecialComboInput } from "@/types/special-combo";

export const specialComboApi = createContentApi<
  SpecialCombo,
  SpecialComboInput
>("/api/special-combos");
