import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UUID } from '../../../shared/types/common';
import type { MovieRequest } from '../types/movie';
import { create, remove, update } from '../services/movie';
import { moviesQueryKey } from './useMovies';

interface CreateMovieVariables {
    data: MovieRequest;
    image: File;
}

interface UpdateMovieVariables {
    id: UUID;
    data: MovieRequest;
    image?: File;
}

export function useCreateMovie() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ data, image }: CreateMovieVariables) => create(data, image),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: moviesQueryKey }),
    });
}

export function useUpdateMovie() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data, image }: UpdateMovieVariables) => update(id, data, image),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: moviesQueryKey }),
    });
}

export function useDeleteMovie() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: remove,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: moviesQueryKey }),
    });
}
