import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UUID } from '../../../shared/types/common';
import type { HallRequest } from '../types/hall';
import { create, remove } from '../services/halls';
import { hallsQueryKey } from './useHalls';

export function useCreateHall() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: HallRequest) => create(request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: hallsQueryKey }),
    });
}

export function useDeleteHall() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: UUID) => remove(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: hallsQueryKey }),
    });
}
