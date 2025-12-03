import { Episode } from "@/types/api";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EpisodeListProps {
  episodes: Episode[];
}

export const EpisodeList = ({ episodes }: EpisodeListProps) => {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Episodes</h2>
      <div className="grid gap-3">
        {episodes.map((episode) => (
          <Card key={episode.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary">{episode.episode}</Badge>
                    <h3 className="font-semibold">{episode.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{episode.air_date}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
