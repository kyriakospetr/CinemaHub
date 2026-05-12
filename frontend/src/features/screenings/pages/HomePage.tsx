import { Link } from 'react-router-dom';
import { useScreenings } from '../hooks/useScreenings';
import { ScreeningCard } from '../components/ScreeningCard';
import { formatTime } from '../../../shared/utils/time';
import { useMemo } from 'react';

export function HomePage() {
    const { screenings, loading, error } = useScreenings();

    const featured = useMemo(() => screenings?.find((s) => s.movie.imageUrl) ?? screenings?.[0], [screenings]);

    const shown = useMemo(() => (screenings ?? []).slice(0, 5), [screenings]);

    return (
        <div>
            {/* Hero — full viewport width */}
            <section className="relative min-h-[calc(100dvh-3.5rem)] overflow-hidden bg-slate-950">
                {featured?.movie.imageUrl && (
                    <>
                        <div
                            className="absolute inset-0 scale-110 blur-3xl opacity-70"
                            style={{
                                backgroundImage: `url(${featured.movie.imageUrl})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/75 to-black/35" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/25" />
                        <div className="absolute right-[-10%] top-1/2 hidden h-[78%] w-[60%] -translate-y-1/2 rotate-[-5deg] md:block">
                            <img
                                src={featured.movie.imageUrl}
                                alt=""
                                aria-hidden
                                className="h-full w-full object-contain opacity-80 drop-shadow-2xl"
                            />
                        </div>
                    </>
                )}
                {!featured?.movie.imageUrl && <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/20" />}

                <div className="relative z-10 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-center max-w-screen-2xl mx-auto px-6 py-20 md:px-12">
                    {featured ? (
                        <div className="max-w-2xl space-y-4">
                            <div className="inline-flex items-center bg-primary/20 backdrop-blur-sm border border-primary/30 px-3 py-1 rounded text-primary-fixed text-xs font-bold uppercase tracking-wider">
                                Featured Film
                            </div>
                            <h1 className="text-white font-serif text-4xl md:text-6xl font-bold leading-tight">{featured.movie.title}</h1>
                            <p className="text-slate-300 text-base md:text-lg">
                                {featured.hall.name} &middot; {formatTime(featured.startTime)} &mdash; {formatTime(featured.endTime)}
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <Link
                                    to={`/screenings/${featured.movie.slug}`}
                                    state={{ id: featured.id }}
                                    className="bg-primary text-on-primary px-8 py-3 rounded-lg text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                                >
                                    Book Tickets
                                </Link>
                                <Link
                                    to="/screenings"
                                    className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-white/20 transition-colors"
                                >
                                    All Screenings
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-2xl space-y-4">
                            <h1 className="text-white font-serif text-5xl font-bold">CinemaHub</h1>
                            <p className="text-slate-300 text-lg">Book tickets for the best films.</p>
                            <Link
                                to="/screenings"
                                className="inline-block bg-primary text-on-primary px-10 py-3 rounded-lg text-sm font-bold uppercase tracking-wider mt-2 hover:opacity-90 transition-opacity"
                            >
                                Browse Screenings
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Now Showing */}
            <section className="py-16 max-w-screen-2xl mx-auto px-6 md:px-12">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-on-surface">Now Showing</h2>
                        <div className="h-1 w-16 bg-primary mt-2" />
                    </div>
                    <Link to="/screenings" className="text-primary text-xs font-bold uppercase tracking-wider hover:underline">
                        All Films →
                    </Link>
                </div>

                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="aspect-2/3 rounded-xl bg-surface-container animate-pulse" />
                        ))}
                    </div>
                )}

                {!loading && shown.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {shown.map((s) => (
                            <ScreeningCard key={s.id} screening={s} />
                        ))}
                    </div>
                )}
                {error && <div className="text-center text-on-surface-variant py-16">Failed to load screenings.</div>}
            </section>
        </div>
    );
}
