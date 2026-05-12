import { useQuery } from '@tanstack/react-query';
import { listByUserId } from '../services/tickets';
import type { TicketResponse } from '../types/ticket';

export const myTicketsQueryKey = ['my-tickets'] as const;

export function useMyTickets() {
    const {
        data: tickets,
        isLoading: loading,
        isError: error,
    } = useQuery<TicketResponse[]>({
        queryKey: myTicketsQueryKey,
        queryFn: listByUserId,
        staleTime: 0,
    });
    return { tickets, error, loading } as const;
}
