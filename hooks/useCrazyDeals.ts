"use client";
import { useQuery } from "@tanstack/react-query";
import { getActiveCrazyDeals } from "@/lib/api/crazy-deals";

export function useActiveCrazyDeals() {
  return useQuery({
    queryKey: ["crazy-deals", "active"],
    queryFn: getActiveCrazyDeals,
  });
}
