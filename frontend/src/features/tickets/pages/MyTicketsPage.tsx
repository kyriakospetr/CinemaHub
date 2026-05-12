import { useState } from 'react';
import type { TicketStatus } from '../../../shared/types/common';
import type { TicketResponse } from '../types/ticket';
import { useMyTickets } from '../hooks/useMyTickets';
import { formatTime } from '../../../shared/utils/time';
import { seatNumberToLabel } from '../utils/seat';

const statusBadge: Record<TicketStatus, { label: string; classes: string }> = {
    RESERVED: {
        label: 'Reserved',
        classes: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    VALIDATED: {
        label: 'Validated',
        classes: 'bg-secondary-container text-on-secondary-container',
    },
    CANCELLED: {
        label: 'Cancelled',
        classes: 'bg-error-container text-on-error-container',
    },
};

type SortOrder = 'newest' | 'oldest';

function TicketRow({ ticket }: { ticket: TicketResponse }) {
    const { screening, seatNumber, status } = ticket;
    const { movie, hall, date, startTime, endTime } = screening;
    const badge = statusBadge[status];
    const seat = seatNumberToLabel(seatNumber, hall.cols);

    return (
        <div className="flex items-center gap-6 py-4 px-6 border-b border-outline-variant last:border-0 transition-colors hover:bg-surface-container">
            {/* Date column */}
            <div className="text-center w-14 shrink-0">
                <p className="text-label-sm text-on-surface-variant">
                    {new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
                        weekday: 'short',
                    })}
                </p>
                <p className="font-serif text-headline-sm font-bold text-on-surface leading-none mt-0.5">{new Date(`${date}T00:00:00`).getDate()}</p>
                <p className="text-label-sm text-on-surface-variant">
                    {new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
                        month: 'short',
                    })}
                </p>
                <p className="text-label-sm text-on-surface-variant/60">{new Date(`${date}T00:00:00`).getFullYear()}</p>
            </div>

            {/* Vertical divider */}
            <div className="w-px h-10 bg-outline-variant shrink-0" />

            {/* Movie + hall */}
            <div className="flex-1 min-w-0">
                <p className="font-serif font-bold text-body-lg text-on-surface truncate">{movie.title}</p>
                <p className="text-body-sm text-on-surface-variant mt-0.5">{hall.name}</p>
            </div>

            {/* Time + seat */}
            <div className="text-right shrink-0 hidden sm:block">
                <p className="font-serif font-semibold text-body-md text-primary">
                    {formatTime(startTime)} — {formatTime(endTime)}
                </p>
                <p className="text-label-sm text-on-surface-variant mt-0.5">
                    Seat <span className="font-bold text-on-surface">{seat}</span>
                </p>
            </div>

            {/* Status badge */}
            <span className={`shrink-0 text-label-sm font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${badge.classes}`}>
                {badge.label}
            </span>
        </div>
    );
}

export function MyTicketsPage() {
    const { tickets, error, loading } = useMyTickets();
    const [sort, setSort] = useState<SortOrder>('newest');
    const today = new Date().toLocaleDateString('en-CA', {
        timeZone: 'Europe/Athens',
    });

    const sorted = [...(tickets ?? [])]
        .filter((t) => (sort === 'newest' ? t.screening.date >= today : t.screening.date < today))
        .sort((a, b) => {
            const diff = a.screening.date.localeCompare(b.screening.date);
            return sort === 'newest' ? diff : -diff;
        });

    return (
        <div className="px-4 md:px-8 py-8">
            <div className="space-y-6 max-w-3xl mx-auto">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="font-serif text-headline-lg font-bold">My Tickets</h1>
                        <p className="text-body-md text-on-surface-variant mt-1">Your booking history.</p>
                    </div>

                    {!loading && !error && tickets!.length > 0 && (
                        <div className="flex gap-1 border border-outline-variant rounded-lg p-1 shrink-0">
                            {(['newest', 'oldest'] as SortOrder[]).map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setSort(s)}
                                    className={`px-3 py-1.5 font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer text-xs ${
                                        sort === s ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                                    }`}
                                >
                                    {s === 'newest' ? 'Newest' : 'Oldest'}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {loading && (
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="h-16 mx-6 my-4 bg-surface-container rounded animate-pulse" />
                        ))}
                    </div>
                )}

                {error && (
                    <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                        Failed to load tickets. Please try again later.
                    </div>
                )}

                {!loading && !error && sorted.length === 0 && (
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow p-10 text-center">
                        <p className="text-on-surface-variant text-body-md">
                            {tickets!.length === 0
                                ? 'You have no tickets yet.'
                                : sort === 'newest'
                                  ? 'No upcoming screenings.'
                                  : 'No past screenings.'}
                        </p>
                    </div>
                )}

                {!loading && !error && sorted.length > 0 && (
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow overflow-hidden">
                        <div className="max-h-150 overflow-y-auto">
                            {sorted.map((t) => (
                                <TicketRow key={t.id} ticket={t} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
