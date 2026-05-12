import { useQuery } from '@tanstack/react-query';
import { getAll } from '../services/movie';
import type { MovieResponse } from '../types/movie';

export const moviesQueryKey = ['movies'] as const;

export function useMovies() {
    const { data: movies, isLoading: loading, isError: error } = useQuery<MovieResponse[]>({
        queryKey: moviesQueryKey,
        queryFn: getAll,
    });
    return { movies, loading, error } as const;
}
