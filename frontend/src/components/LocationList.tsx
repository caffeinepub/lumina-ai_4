import { MapPin, Calendar, Navigation, Loader2 } from 'lucide-react';
import { useGetAllLocations } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export function LocationList() {
  const { data: locations, isLoading, error } = useGetAllLocations();

  if (isLoading) {
    return (
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Saved Locations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Saved Locations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive text-center py-4">
            Failed to load saved locations. Please try again.
          </p>
        </CardContent>
      </Card>
    );
  }

  const sortedLocations = [...(locations || [])].sort((a, b) => {
    return Number(b.timestamp - a.timestamp);
  });

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-display flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Saved Locations
          </CardTitle>
          <Badge variant="secondary" className="font-semibold">
            {sortedLocations.length} {sortedLocations.length === 1 ? 'location' : 'locations'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {sortedLocations.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground text-lg font-medium mb-2">
              No saved locations yet
            </p>
            <p className="text-muted-foreground text-sm">
              Save your current location to start building your journey
            </p>
          </div>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {sortedLocations.map((location) => (
                <div
                  key={location.id.toString()}
                  className="p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-2 truncate">
                        {location.description}
                      </h4>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Navigation className="w-4 h-4 flex-shrink-0" />
                          <span className="font-mono text-xs">
                            {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 flex-shrink-0" />
                          <span>
                            {new Date(Number(location.timestamp) / 1_000_000).toLocaleString(
                              undefined,
                              {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              }
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

