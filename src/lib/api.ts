import { Character, Episode, ApiResponse, CharacterFilters } from "@/types/api";

const BASE_URL = "https://rickandmortyapi.com/api";

class ApiClient {
  private async fetch<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return response.json();
  }

  async getCharacters(filters: CharacterFilters = {}): Promise<ApiResponse<Character>> {
    const params = new URLSearchParams();
    
    if (filters.name) params.append("name", filters.name);
    if (filters.status) params.append("status", filters.status);
    if (filters.species) params.append("species", filters.species);
    if (filters.gender) params.append("gender", filters.gender);
    if (filters.page) params.append("page", filters.page.toString());

    const query = params.toString() ? `?${params.toString()}` : "";
    return this.fetch<ApiResponse<Character>>(`/character${query}`);
  }

  async getCharacter(id: number): Promise<Character> {
    return this.fetch<Character>(`/character/${id}`);
  }

  async getEpisode(id: number): Promise<Episode> {
    return this.fetch<Episode>(`/episode/${id}`);
  }

  async getMultipleEpisodes(ids: number[]): Promise<Episode[]> {
    if (ids.length === 0) return [];
    if (ids.length === 1) {
      const episode = await this.getEpisode(ids[0]);
      return [episode];
    }
    return this.fetch<Episode[]>(`/episode/${ids.join(",")}`);
  }

  extractIdFromUrl(url: string): number {
    const parts = url.split("/");
    return parseInt(parts[parts.length - 1], 10);
  }
}

export const apiClient = new ApiClient();
