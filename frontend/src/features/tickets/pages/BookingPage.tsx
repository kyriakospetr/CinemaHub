import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useScreening } from '../../screenings/hooks/useScreening';
import { useAuth } from '../../users/context/AuthContext';
import { SeatMap } from '../../screenings/components/SeatMap';
import { CATEGORY_BADGE } from '../../movies/constants/movie';
import { formatTime, formatDateLong } from '../../../shared/utils/time';
import { SuccessModal } from '../../../shared/ui/SuccessModal';
import { IconCalendar, IconDeviceTv, IconMovie, IconCheck } from '@tabler/icons-react';
import { useBooking } from '../hooks/useBooking';

export function BookingPage() {
    const location = useLocation();
    const id = (location.state as { id?: string } | null)?.id;
    const { user } = useAuth();
    const isCashier = user?.role === 'CASHIER';
    const navigate = useNavigate();

    const { screening, error } = useScreening(id);
    const {
        selected,
        handleSelect,
        booking,
        bookingError,
        showSuccess,
        confirmBooking,
        issuedUsername,
        viewerUsername,
        setViewerUsername,
        viewerError,
        resolving,
        resetViewerError,
    } = useBooking(screening, isCashier);

    
    if (!id) return <Navigate to={isCashier ? '/today' : '/screenings'} replace />;

    if (error) {
        return (
            <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load screening. Please try again later.
                </div>
            </div>
        );
    }

    if (!screening) {
        return (
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="h-8 w-40 bg-surface-container-lowest rounded animate-pulse mb-6" />
                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1 h-130 bg-surface-container-lowest rounded-xl animate-pulse" />
                    <div className="w-full lg:w-96 flex flex-col gap-4">
                        <div className="h-64 bg-surface-container-lowest rounded-xl animate-pulse" />
                        <div className="h-48 bg-surface-container-lowest rounded-xl animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    const { movie, hall, date, startTime } = screening;
    const bookedSeats = new Set(screening.bookedSeats ?? []);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-label-sm mb-6">
                <button
                    onClick={() => (isCashier ? navigate('/today') : navigate(-1))}
                    className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                    {isCashier ? 'Today' : 'Screenings'}
                </button>
                <span className="text-outline">/</span>
                <span className="text-on-surface font-bold truncate">{movie.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-stretch gap-6">
                {/* Seat map */}
                <div className="flex-1 bg-surface-container-lowest rounded-xl cinematic-shadow border border-outline-variant p-8 md:p-12">
                    <SeatMap rows={hall.rows} cols={hall.cols} bookedSeats={bookedSeats} selected={selected} onSelect={handleSelect} />
                </div>

                {/* Sidebar */}
                <aside className="w-full lg:w-96 flex flex-col gap-4 lg:self-stretch">
                    {/* Movie card */}
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow border border-outline-variant overflow-hidden">
                        {movie.imageUrl ? (
                            <img src={movie.imageUrl} alt={movie.title} className="w-full h-48 object-cover" />
                        ) : (
                            <div className="w-full h-48 bg-surface-container flex items-center justify-center">
                                <IconMovie size={40} className="text-outline" />
                            </div>
                        )}
                        <div className="p-5">
                            <span
                                className={`inline-block text-label-sm font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 ${CATEGORY_BADGE[movie.category]}`}
                            >
                                {movie.category}
                            </span>
                            <h1 className="font-serif text-headline-md font-bold leading-snug">{movie.title}</h1>
                            <p className="text-label-sm text-on-surface-variant mt-1">
                                {movie.ageRating} &middot; {movie.durationMinutes} min
                            </p>
                            <div className="space-y-3 mt-4 pt-4 border-t border-outline-variant">
                                <div className="flex items-center gap-3">
                                    <IconCalendar size={18} className="text-primary shrink-0" />

                                    <div>
                                        <p className="text-label-sm text-on-surface-variant">Date &amp; Time</p>
                                        <p className="text-body-sm font-bold text-on-surface">
                                            {formatDateLong(date)} &middot; {formatTime(startTime)}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <IconDeviceTv size={18} className="text-primary shrink-0" />
                                    <div>
                                        <p className="text-label-sm text-on-surface-variant">Hall</p>
                                        <p className="text-body-sm font-bold text-on-surface">{hall.name}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking card */}
                    <div className="bg-surface-container-lowest rounded-xl cinematic-shadow border border-outline-variant p-5 flex flex-col gap-4 lg:flex-1">
                        <h3 className="font-bold text-body-md">{isCashier ? 'Issue Ticket' : 'Your Seat'}</h3>

                        {isCashier && (
                            <div className="flex flex-col gap-1.5">
                                <label className="text-label-sm font-bold text-on-surface-variant uppercase tracking-wider">Viewer Username</label>
                                <input
                                    type="text"
                                    value={viewerUsername}
                                    onChange={(e) => {
                                        setViewerUsername(e.target.value);
                                        resetViewerError();
                                    }}
                                    placeholder="e.g. johndoe"
                                    className="w-full px-3 py-2.5 bg-surface-container border border-outline-variant rounded-lg text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
                                />
                                {viewerError && <p className="text-label-sm text-error">{viewerError}</p>}
                                {resolving && <p className="text-label-sm text-on-surface-variant">Looking up viewer...</p>}
                            </div>
                        )}

                        {selected ? (
                            <div className="flex items-center gap-3 bg-surface-container-low p-3 rounded-lg">
                                <div className="bg-primary text-on-primary w-10 h-10 rounded flex items-center justify-center font-bold text-label-bold shrink-0">
                                    {selected}
                                </div>
                                <span className="text-body-sm text-on-surface">Selected seat</span>
                            </div>
                        ) : (
                            <p className="text-body-sm text-on-surface-variant">Select a seat from the map to continue.</p>
                        )}

                        <div className="min-h-5">
                            {bookingError && <p className="text-body-sm text-error">{bookingError}</p>}
                        </div>

                        <button
                            onClick={confirmBooking}
                            disabled={selected === null || booking}
                            className="w-full mt-auto bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-primary transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-red-600/10"
                        >
                            {booking || resolving ? (isCashier ? 'Issuing...' : 'Booking...') : isCashier ? 'Issue Ticket' : 'Confirm Booking'}
                        </button>
                    </div>
                </aside>
            </div>

            {showSuccess && (
                <SuccessModal
                    icon={
                        <IconCheck size={28} strokeWidth={2.5} className="text-on-secondary-container" />
                    }
                    title={isCashier ? 'Ticket Issued' : 'Booking Confirmed'}
                    description={
                        isCashier ? `Seat ${selected} has been reserved for @${issuedUsername}.` : 'Your seat has been reserved successfully.'
                    }
                    primaryButtonText={isCashier ? 'Back to Today' : 'View My Tickets'}
                    onPrimaryClick={() => navigate(isCashier ? '/today' : '/my-tickets')}
                />
            )}
        </div>
    );
}
