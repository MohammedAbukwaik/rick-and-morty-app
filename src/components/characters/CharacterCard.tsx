import { Character } from "@/types/api";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard = ({ character }: CharacterCardProps) => {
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

  return (
    <Link to={`/character/${character.id}`}>
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer">
        <div className="aspect-square relative">
          <img
            src={character.image}
            alt={character.name}
            className="object-cover w-full h-full"
          />
          <Badge 
            className={`absolute top-2 right-2 ${getStatusColor(character.status)}`}
          >
            {character.status}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-1 truncate">{character.name}</h3>
          <p className="text-sm text-muted-foreground">
            {character.species} • {character.gender}
          </p>
          <p className="text-xs text-muted-foreground mt-2 truncate">
            {character.location.name}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
};
