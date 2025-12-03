import { useParams, Link } from "react-router-dom";
import { useCharacter } from "@/hooks/useCharacter";
import { useEpisodes } from "@/hooks/useEpisodes";
import { EpisodeList } from "@/components/characters/EpisodeList";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const CharacterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const characterId = parseInt(id || "0", 10);

  const {
    data: character,
    isLoading: isLoadingCharacter,
    isError: isCharacterError,
    error: characterError,
  } = useCharacter(characterId);

  const {
    data: episodes,
    isLoading: isLoadingEpisodes,
  } = useEpisodes(character?.episode || []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Alive":
        return "bg-primary";
      case "Dead":
        return "bg-destructive";
      default:
        return "bg-muted";
    }
  };

  if (isLoadingCharacter) {
    return (
      <div className="min-h-screen bg-background flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isCharacterError) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {characterError instanceof Error
                ? characterError.message
                : "Failed to load character"}
            </AlertDescription>
          </Alert>
          <Link to="/">
            <Button variant="outline" className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Characters
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!character) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Characters
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <Card className="overflow-hidden">
              <img
                src={character.image}
                alt={character.name}
                className="w-full object-cover"
              />
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{character.name}</h1>
              <Badge className={getStatusColor(character.status)}>
                {character.status}
              </Badge>
            </div>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    Species
                  </h3>
                  <p className="text-lg">{character.species}</p>
                </div>

                {character.type && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">
                      Type
                    </h3>
                    <p className="text-lg">{character.type}</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    Gender
                  </h3>
                  <p className="text-lg">{character.gender}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    Origin
                  </h3>
                  <p className="text-lg">{character.origin.name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    Last Known Location
                  </h3>
                  <p className="text-lg">{character.location.name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">
                    Number of Episodes
                  </h3>
                  <p className="text-lg">{character.episode.length}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {isLoadingEpisodes ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : episodes && episodes.length > 0 ? (
          <EpisodeList episodes={episodes} />
        ) : null}
      </div>
    </div>
  );
};

export default CharacterDetail;
