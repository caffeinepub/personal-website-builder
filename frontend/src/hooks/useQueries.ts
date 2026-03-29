import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { BuilderState } from '../backend';

export const PROFILE_STATE_KEY = ['profileState'];

export function useGetState() {
  const { actor, isFetching } = useActor();

  return useQuery<BuilderState | null>({
    queryKey: PROFILE_STATE_KEY,
    queryFn: async () => {
      if (!actor) return null;
      try {
        const state = await actor.getState();
        return state;
      } catch {
        // State not found (first time user)
        return null;
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useSaveState() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (state: BuilderState) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.saveState(state);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROFILE_STATE_KEY });
    },
  });
}
