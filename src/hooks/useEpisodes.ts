import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";

export const useEpisodes = (episodeUrls: string[]) => {
  const episodeIds = episodeUrls.map(url => apiClient.extractIdFromUrl(url));

  return useQuery({
    queryKey: ["episodes", episodeIds],
    queryFn: () => apiClient.getMultipleEpisodes(episodeIds),
    enabled: episodeIds.length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
