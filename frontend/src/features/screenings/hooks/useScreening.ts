import { useQuery } from '@tanstack/react-query';
import { getById } from '../services/screenings';
import type { ScreeningResponse } from '../types/screening';

export function screeningQueryKey(id: string) {
    return ['screening', id] as const;
}

export function useScreening(id: string | undefined) {
  const { data: screening, isLoading: loading, isError: error } = useQuery<ScreeningResponse>({
    queryKey: id ? screeningQueryKey(id) : ['screening'],
    queryFn: () => getById(id!),
    enabled: !!id,  
  });

  return { screening, error, loading } as const;
}
