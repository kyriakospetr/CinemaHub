import { useTodayScreenings } from '../hooks/useTodayScreenings';
import { ScreeningCard } from '../components/ScreeningCard';

export function TodayScreeningsPage() {
    const { screenings, loading, error } = useTodayScreenings();

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
            <div>
                <h1 className="font-serif text-headline-lg font-bold">Today</h1>
                <p className="text-body-md text-on-surface-variant mt-1">Select a screening to assign a seat to a viewer.</p>
            </div>

            {loading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex flex-col gap-3">
                            <div className="aspect-2/3 rounded-xl bg-surface-container-lowest animate-pulse" />
                            <div className="h-4 w-3/4 bg-surface-container-lowest rounded animate-pulse" />
                            <div className="h-3 w-1/2 bg-surface-container-lowest rounded animate-pulse" />
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load today's screenings. Please try again.
                </div>
            )}

            {!loading &&
                !error &&
                (screenings?.length === 0 ? (
                    <div className="text-center py-16 text-on-surface-variant text-body-md">No screenings scheduled for today.</div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {screenings?.map((screening) => (
                            <ScreeningCard key={screening.id} screening={screening} />
                        ))}
                    </div>
                ))}
        </div>
    );
}
