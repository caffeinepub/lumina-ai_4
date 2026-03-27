import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { LocationEntry } from '../backend';

export function useGetAllLocations() {
  const { actor, isFetching } = useActor();

  return useQuery<LocationEntry[]>({
    queryKey: ['locations'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLocations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLocation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      latitude,
      longitude,
      description,
    }: {
      latitude: number;
      longitude: number;
      description: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      const timestamp = BigInt(Date.now() * 1_000_000); // Convert to nanoseconds
      return actor.addLocation(latitude, longitude, timestamp, description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
    },
  });
}

