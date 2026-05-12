import { useState } from 'react';
import type { TicketResponse } from '../types/ticket';
import { useTicketOperation } from '../hooks/useTicketOperation.ts';
import { useCancelTicket, useValidateTicket } from '../hooks/useTicketMutations';

interface OperationRowProps {
    label: string;
    actionLabel: string;
    loadingLabel: string;
    onSubmit: (reservationNumber: string) => Promise<void>;
    result: TicketResponse | null;
    error: string | null;
    loading: boolean;
    onReset: () => void;
}

function OperationRow({ label, actionLabel, loadingLabel, onSubmit, result, error, loading, onReset }: OperationRowProps) {
    const [reservationNumber, setReservationNumber] = useState('');

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        if (!reservationNumber.trim()) return;
        await onSubmit(reservationNumber.trim());
        setReservationNumber('');
    };

    return (
        <div className="flex flex-col gap-3">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="sm:w-36 shrink-0 font-bold uppercase tracking-wider text-on-surface-variant text-sm">
                    {label}
                </label>
                <input
                    type="text"
                    value={reservationNumber}
                    onChange={(e) => {
                        setReservationNumber(e.target.value);
                        onReset();
                    }}
                    placeholder="Reservation code"
                    className="flex-1 px-4 py-2.5 bg-surface-container border border-outline-variant rounded-lg text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
                />
                <button
                    type="submit"
                    disabled={!reservationNumber.trim() || loading}
                    className="w-full sm:w-auto shrink-0 bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg hover:bg-primary transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {loading ? loadingLabel : actionLabel}
                </button>
            </form>

            {error && <div className="sm:ml-39 bg-error-container text-on-error-container rounded-lg px-4 py-2.5 text-body-sm">{error}</div>}

            {result && (
                <div className="sm:ml-39 bg-secondary-container/30 border border-outline-variant rounded-lg px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex flex-col gap-0.5 flex-1">
                        <p className="text-label-sm font-bold text-on-surface">{result.screening.movie.title}</p>
                        <p className="text-label-sm text-on-surface-variant">
                            Seat {result.seatNumber} &middot; @{result.user.username}
                        </p>
                    </div>
                    <span className="self-start sm:self-auto text-label-sm font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
                        {result.status}
                    </span>
                </div>
            )}
        </div>
    );
}

export function CashierOperationsPage() {
    const validateTicket = useValidateTicket();
    const cancelTicket = useCancelTicket();
    const validateOp = useTicketOperation((reservationNumber) => validateTicket.mutateAsync({ reservationNumber }));
    const cancelOp = useTicketOperation((reservationNumber) => cancelTicket.mutateAsync({ reservationNumber }));

    return (
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
            <div>
                <h1 className="font-serif text-headline-lg font-bold">Operations</h1>
                <p className="text-body-md text-on-surface-variant mt-1">Validate or cancel a ticket by reservation code.</p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl cinematic-shadow border border-outline-variant p-4 sm:p-6 flex flex-col gap-5">
                <OperationRow
                    label="Validate Ticket"
                    actionLabel="Validate"
                    loadingLabel="Validating..."
                    onSubmit={validateOp.execute}
                    result={validateOp.result}
                    error={validateOp.error}
                    loading={validateOp.loading}
                    onReset={validateOp.reset}
                />
                <div className="border-t border-outline-variant" />
                <OperationRow
                    label="Cancel Booking"
                    actionLabel="Cancel"
                    loadingLabel="Cancelling..."
                    onSubmit={cancelOp.execute}
                    result={cancelOp.result}
                    error={cancelOp.error}
                    loading={cancelOp.loading}
                    onReset={cancelOp.reset}
                />
            </div>
        </div>
    );
}
