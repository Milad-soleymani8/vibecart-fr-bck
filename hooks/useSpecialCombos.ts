"use client";
import { useQuery } from "@tanstack/react-query";
import { getActiveSpecialCombos } from "@/lib/api/special-combos";

export function useActiveSpecialCombos() {
  return useQuery({
    queryKey: ["special-combos", "active"],
    queryFn: getActiveSpecialCombos,
  });
}
