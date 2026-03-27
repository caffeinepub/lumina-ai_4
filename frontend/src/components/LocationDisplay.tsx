import { MapPin, Globe, Navigation } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface LocationDisplayProps {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export function LocationDisplay({ latitude, longitude, city, country }: LocationDisplayProps) {
  return (
    <Card className="shadow-medium border-2 border-primary/20 animate-fade-in">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <img
              src="/assets/generated/location-pin.dim_64x64.png"
              alt="Location pin"
              className="w-16 h-16"
            />
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                Your Current Location
              </h3>
              <p className="text-muted-foreground">
                We've detected your geographic position
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/10">
                <Globe className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                    City & Country
                  </p>
                  <p className="text-base font-semibold text-foreground">
                    {city && country ? `${city}, ${country}` : 'Unknown'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/10">
                <Navigation className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                    Coordinates
                  </p>
                  <p className="text-base font-semibold text-foreground font-mono">
                    {latitude.toFixed(6)}, {longitude.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

