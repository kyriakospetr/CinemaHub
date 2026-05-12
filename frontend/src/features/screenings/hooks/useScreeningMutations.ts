import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ScreeningRequest } from '../types/screening';
import { create } from '../services/screenings';
import { screeningsQueryKey } from './useScreenings';
import { todayScreeningsQueryKey } from './useTodayScreenings';

export function useCreateScreening() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: ScreeningRequest) => create(request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: screeningsQueryKey });
            queryClient.invalidateQueries({ queryKey: todayScreeningsQueryKey });
        },
    });
}
