import { useState } from 'react';
import { getByUsername } from '../../users/services/users';
import type { ScreeningResponse } from '../../screenings/types/screening';
import { seatLabelToNumber } from '../utils/seat';
import { useCreateTicket, useCreateTicketForUser } from './useTicketMutations';

export function useBooking(screening: ScreeningResponse | undefined, isCashier: boolean) {
    const createTicket = useCreateTicket();
    const createTicketForUser = useCreateTicketForUser();
    const [selected, setSelected] = useState<string | null>(null);
    const [booking, setBooking] = useState(false);
    const [bookingError, setBookingError] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [issuedUsername, setIssuedUsername] = useState('');
    const [viewerUsername, setViewerUsername] = useState('');
    const [viewerError, setViewerError] = useState<string | null>(null);
    const [resolving, setResolving] = useState(false);
    const resetViewerError = () => setViewerError(null);

    const handleSelect = (seatId: string) => {
        setSelected((prev) => (prev === seatId ? null : seatId));
        setBookingError(null);
    };

    const confirmBooking = async () => {
        if (!selected || !screening) return;
        const seatNumber = seatLabelToNumber(selected, screening.hall.cols);

        if (isCashier) {
            const trimmed = viewerUsername.trim();
            if (!trimmed) {
                setViewerError("Enter the viewer's username.");
                return;
            }
            setResolving(true);
            setViewerError(null);
            let viewer;
            try {
                viewer = await getByUsername(trimmed);
            } catch {
                setViewerError(`Viewer "@${trimmed}" not found.`);
                setResolving(false);
                return;
            }
            setResolving(false);
            setBooking(true);
            setBookingError(null);
            try {
                await createTicketForUser.mutateAsync({ userId: viewer.id, screeningId: screening.id, seatNumber });
                setIssuedUsername(viewer.username);
                setShowSuccess(true);
            } catch {
                setBookingError('Seat already taken. Please try another.');
                setBooking(false);
            }
            return;
        }

        setBooking(true);
        setBookingError(null);
        try {
            await createTicket.mutateAsync({ screeningId: screening.id, seatNumber });
            setShowSuccess(true);
        } catch {
            setBookingError('Seat already taken. Please try another.');
            setBooking(false);
        }
    };

    return {
        // seat selection
        selected,
        handleSelect,
        // booking state
        booking,
        bookingError,
        showSuccess,
        confirmBooking,
        // cashier specific
        issuedUsername,
        viewerUsername,
        setViewerUsername,
        viewerError,
        resolving,
        resetViewerError
    };
}
