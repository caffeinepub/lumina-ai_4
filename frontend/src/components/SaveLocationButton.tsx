import { Save, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAddLocation } from '../hooks/useQueries';
import { useGeolocation } from '../hooks/useGeolocation';
import { toast } from 'sonner';

export function SaveLocationButton() {
  const { data: locationData } = useGeolocation();
  const addLocationMutation = useAddLocation();

  const handleSave = async () => {
    if (!locationData) {
      toast.error('No location data available to save');
      return;
    }

    try {
      const description = locationData.city && locationData.country
        ? `${locationData.city}, ${locationData.country}`
        : `${locationData.latitude.toFixed(6)}, ${locationData.longitude.toFixed(6)}`;

      await addLocationMutation.mutateAsync({
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        description,
      });

      toast.success('Location saved successfully!', {
        description: `Saved: ${description}`,
      });
    } catch (error) {
      toast.error('Failed to save location', {
        description: error instanceof Error ? error.message : 'Please try again',
      });
    }
  };

  const isDisabled = !locationData || addLocationMutation.isPending;

  return (
    <Button
      onClick={handleSave}
      disabled={isDisabled}
      size="lg"
      className="w-full md:w-auto shadow-soft font-semibold"
    >
      {addLocationMutation.isPending ? (
        <>
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          Saving...
        </>
      ) : addLocationMutation.isSuccess ? (
        <>
          <Check className="w-5 h-5 mr-2" />
          Saved!
        </>
      ) : (
        <>
          <Save className="w-5 h-5 mr-2" />
          Save This Location
        </>
      )}
    </Button>
  );
}

