import { AlertCircle, Loader2, MapPin } from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';
import { LocationDisplay } from './LocationDisplay';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';

export function LocationDetector() {
  const { data, loading, error, permissionDenied } = useGeolocation();

  if (loading) {
    return (
      <Card className="shadow-soft">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                Detecting Your Location
              </h3>
              <p className="text-muted-foreground">
                Please allow location access when prompted...
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant={permissionDenied ? 'destructive' : 'default'} className="shadow-soft">
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="font-display font-semibold">
          {permissionDenied ? 'Location Access Denied' : 'Location Error'}
        </AlertTitle>
        <AlertDescription className="mt-2">{error}</AlertDescription>
      </Alert>
    );
  }

  if (!data) {
    return (
      <Card className="shadow-soft">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <MapPin className="w-12 h-12 text-muted-foreground" />
            <div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                No Location Data
              </h3>
              <p className="text-muted-foreground">
                Unable to retrieve location information.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <LocationDisplay
      latitude={data.latitude}
      longitude={data.longitude}
      city={data.city}
      country={data.country}
    />
  );
}

