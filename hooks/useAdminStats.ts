"use client";
import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/lib/api/admin";

export function useAdminStats() {
  return useQuery({ queryKey: ["admin", "stats"], queryFn: getDashboardStats });
}
