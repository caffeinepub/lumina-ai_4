import { useState, useEffect } from 'react';

interface GeolocationData {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

interface GeolocationState {
  data: GeolocationData | null;
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    data: null,
    loading: true,
    error: null,
    permissionDenied: false,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        data: null,
        loading: false,
        error: 'Geolocation is not supported by your browser',
        permissionDenied: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Use Nominatim (OpenStreetMap) for reverse geocoding
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
            {
              headers: {
                'User-Agent': 'LocationWebsite/1.0',
              },
            }
          );

          if (!response.ok) {
            throw new Error('Failed to fetch location details');
          }

          const data = await response.json();
          const address = data.address || {};

          setState({
            data: {
              latitude,
              longitude,
              city: address.city || address.town || address.village || address.county || 'Unknown',
              country: address.country || 'Unknown',
            },
            loading: false,
            error: null,
            permissionDenied: false,
          });
        } catch (error) {
          // If geocoding fails, still provide coordinates
          setState({
            data: {
              latitude,
              longitude,
              city: 'Unknown',
              country: 'Unknown',
            },
            loading: false,
            error: null,
            permissionDenied: false,
          });
        }
      },
      (error) => {
        const permissionDenied = error.code === error.PERMISSION_DENIED;
        setState({
          data: null,
          loading: false,
          error: permissionDenied
            ? 'Location permission denied. Please enable location access in your browser settings.'
            : 'Unable to retrieve your location. Please try again.',
          permissionDenied,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  return state;
}

