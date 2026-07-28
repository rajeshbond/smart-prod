"use client";

import { useQuery } from "@tanstack/react-query";
import { getAssemblyShift } from "@/services/production";

export default function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard"],

    queryFn: async () => {
      const [rh, lh] = await Promise.all([
        getAssemblyShift("RH"),
        getAssemblyShift("LH"),
      ]);

      return {
        rh,
        lh,
      };
    },

    refetchInterval: 10000,
    refetchOnWindowFocus: false,
    staleTime: 9000,
    retry: 2,
    retryDelay: 2000,
  });
}