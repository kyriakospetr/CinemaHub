import { useQuery } from '@tanstack/react-query';
import { list } from '../services/screenings';
import type { ScreeningResponse } from '../types/screening';

export const screeningsQueryKey = ['screenings'] as const;

export function useScreenings() {
    const {
        data: screenings,
        isLoading: loading,
        isError: error,
    } = useQuery<ScreeningResponse[]>({
        queryKey: screeningsQueryKey,
        queryFn: list,
    });

    return { screenings, loading, error } as const;
}
