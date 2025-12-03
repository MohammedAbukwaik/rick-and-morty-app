import { useState } from "react";
import { useCharacters } from "@/hooks/useCharacters";
import { CharacterCard } from "@/components/characters/CharacterCard";
import { CharacterSearch } from "@/components/characters/CharacterSearch";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Characters = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error } = useCharacters({
    name: searchQuery,
    page,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page on new search
  };

  const handleNextPage = () => {
    if (data?.info.next) {
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (data?.info.prev) {
      setPage(page - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Rick and Morty Characters</h1>
          <p className="text-muted-foreground">
            Explore the multiverse of characters
          </p>
        </header>

        <div className="mb-6">
          <CharacterSearch onSearch={handleSearch} defaultValue={searchQuery} />
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error instanceof Error ? error.message : "Failed to load characters"}
            </AlertDescription>
          </Alert>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {data.results.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>

            <div className="flex justify-center items-center gap-4">
              <Button
                onClick={handlePrevPage}
                disabled={!data.info.prev}
                variant="outline"
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {data.info.pages}
              </span>
              <Button
                onClick={handleNextPage}
                disabled={!data.info.next}
                variant="outline"
              >
                Next
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Characters;
