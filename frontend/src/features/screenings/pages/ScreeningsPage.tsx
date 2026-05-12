import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DatePicker } from '../../../shared/ui/DatePicker';
import { ScreeningCard } from '../components/ScreeningCard';
import { useScreenings } from '../hooks/useScreenings';
import { formatDateShort, getAthensToday } from '../../../shared/utils/time';

export function ScreeningsPage() {
    const [searchParams] = useSearchParams();
    const { screenings, loading, error } = useScreenings();
    const [date, setDate] = useState('');

    const query = (searchParams.get('q') ?? '').trim().toLowerCase();
    const displayed = useMemo(
        () => (screenings ?? []).filter((s) => !date || s.date === date).filter((s) => !query || s.movie.title.toLowerCase().includes(query)),
        [screenings, date, query],
    );

    return (
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="font-serif text-headline-lg font-bold">Screenings</h1>
                    <p className="text-body-md text-on-surface-variant mt-1">Browse and book your next cinema experience.</p>
                </div>
                <DatePicker value={date} min={getAthensToday()} onChange={setDate} onClear={() => setDate('')} />
            </div>

            {loading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="aspect-2/3 rounded-xl bg-surface-container animate-pulse" />
                    ))}
                </div>
            )}

            {error && (
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load screenings. Please try again later.
                </div>
            )}

            {!loading && !error && displayed.length === 0 && (
                <div className="bg-surface-container-lowest rounded-xl cinematic-shadow p-10 text-center">
                    <p className="text-on-surface-variant text-body-md">
                        {query
                            ? `No screenings found for "${searchParams.get('q')}".`
                            : date
                              ? `No screenings on ${formatDateShort(date)}.`
                              : 'No screenings available.'}
                    </p>
                </div>
            )}

            {!loading && !error && displayed.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {displayed.map((s) => (
                        <ScreeningCard key={s.id} screening={s} />
                    ))}
                </div>
            )}
        </div>
    );
}
