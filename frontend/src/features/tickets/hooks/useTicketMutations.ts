import { useMutation, useQueryClient } from '@tanstack/react-query';
import { screeningsQueryKey } from '../../screenings/hooks/useScreenings';
import { todayScreeningsQueryKey } from '../../screenings/hooks/useTodayScreenings';
import type { CashierTicketRequest, ReservationNumberRequest, TicketRequest } from '../types/ticket';
import { cancel, create, createForUser, validate } from '../services/tickets';
import { myTicketsQueryKey } from './useMyTickets';

function useInvalidateTicketRelatedQueries() {
    const queryClient = useQueryClient();

    return () => {
        queryClient.invalidateQueries({ queryKey: myTicketsQueryKey });
        queryClient.invalidateQueries({ queryKey: screeningsQueryKey });
        queryClient.invalidateQueries({ queryKey: todayScreeningsQueryKey });
        queryClient.invalidateQueries({ queryKey: ['screening'] });
    };
}

export function useCreateTicket() {
    const invalidateTicketRelatedQueries = useInvalidateTicketRelatedQueries();

    return useMutation({
        mutationFn: (request: TicketRequest) => create(request),
        onSuccess: invalidateTicketRelatedQueries,
    });
}

export function useCreateTicketForUser() {
    const invalidateTicketRelatedQueries = useInvalidateTicketRelatedQueries();

    return useMutation({
        mutationFn: (request: CashierTicketRequest) => createForUser(request),
        onSuccess: invalidateTicketRelatedQueries,
    });
}

export function useValidateTicket() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: ReservationNumberRequest) => validate(request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: myTicketsQueryKey }),
    });
}

export function useCancelTicket() {
    const invalidateTicketRelatedQueries = useInvalidateTicketRelatedQueries();

    return useMutation({
        mutationFn: (request: ReservationNumberRequest) => cancel(request),
        onSuccess: invalidateTicketRelatedQueries,
    });
}
