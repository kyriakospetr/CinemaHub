import { useQuery } from '@tanstack/react-query';
import { listByToday } from '../services/screenings';
import type { ScreeningResponse } from '../types/screening';

export const todayScreeningsQueryKey = ['screenings', 'today'] as const;

export function useTodayScreenings() {
    const {
        data: screenings,
        isLoading: loading,
        isError: error,
    } = useQuery<ScreeningResponse[]>({
        queryKey: todayScreeningsQueryKey,
        queryFn: listByToday,
    });
    return { screenings, loading, error } as const;
}
