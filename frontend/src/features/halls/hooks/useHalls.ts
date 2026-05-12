import { useQuery } from '@tanstack/react-query';
import { getAll } from '../services/halls';
import type { HallResponse } from '../types/hall';

export const hallsQueryKey = ['halls'] as const;

export function useHalls() {
    const { data: halls, isLoading: loading, isError: error, } = useQuery<HallResponse[]>({
        queryKey: hallsQueryKey,
        queryFn: getAll,
    });
    return { halls, loading, error };
}
