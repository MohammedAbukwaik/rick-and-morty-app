import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";

export const useCharacter = (id: number) => {
  return useQuery({
    queryKey: ["character", id],
    queryFn: () => apiClient.getCharacter(id),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
