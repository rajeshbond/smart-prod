"use client";

import { useQuery } from "@tanstack/react-query";
import { getAssemblyShift } from "@/services/production";

export default function useAssemblyShift(station) {
  return useQuery({
    queryKey: ["assembly-shift", station],

    queryFn: () => getAssemblyShift(station),

    refetchInterval: 10000,

    refetchIntervalInBackground: true,

    refetchOnWindowFocus: true,

    staleTime: 5000,

    retry: 2,
  });
}