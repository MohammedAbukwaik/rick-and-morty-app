import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { CharacterFilters } from "@/types/api";

export const useCharacters = (filters: CharacterFilters = {}) => {
  return useQuery({
    queryKey: ["characters", filters],
    queryFn: () => apiClient.getCharacters(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
