import { PrimaryButton } from '../../../shared/ui/PrimaryButton';
import { DatePicker } from '../../../shared/ui/DatePicker';
import { TimePicker } from '../../../shared/ui/TimePicker';
import { SuccessModal } from '../../../shared/ui/SuccessModal';
import { getAthensToday } from '../../../shared/utils/time';
import { IconCheck } from '@tabler/icons-react';
import { useScheduleForm } from '../hooks/useScheduleForm';
import { useHalls } from '../../halls/hooks/useHalls';
import { useMovies } from '../../movies/hooks/useMovies';

const selectClass =
    'w-full bg-transparent border-b border-outline-variant py-3 text-body-md focus:outline-none focus:border-primary transition-colors';

export function SchedulePage() {
    const { movies, loading: isMovieLoading, error: isMovieError } = useMovies();
    const { halls, loading: isHallLoading, error: isHallError } = useHalls();
    const { register, errors, isSubmitting, setValue, endTime, minTime, date, startTime, serverError, success, setSuccess, onSubmit } =
        useScheduleForm(movies ?? undefined);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
            <div>
                <h1 className="font-serif text-headline-lg font-bold">Schedule</h1>
                <p className="text-body-md text-on-surface-variant mt-1">Assign movies to halls, dates and times.</p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl cinematic-shadow p-6 md:p-8 max-w-2xl mx-auto">
                <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">Movie</label>
                            <select {...register('movieId')} className={selectClass} disabled={isMovieLoading || isMovieError}>
                                <option value="">
                                    {isMovieLoading ? 'Loading movies...' : isMovieError ? 'Failed to load movies' : 'Select a movie'}
                                </option>
                                {movies?.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.title} ({m.durationMinutes} min)
                                    </option>
                                ))}
                            </select>
                            <span className="block text-label-sm h-4 text-error">{errors.movieId?.message ?? ''}</span>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">Hall</label>
                            <select {...register('hallId')} className={selectClass} disabled={isHallLoading || isHallError}>
                                <option value="">{isHallLoading ? 'Loading halls...' : isHallError ? 'Failed to load halls' : 'Select a hall'}</option>
                                {halls?.map((h) => (
                                    <option key={h.id} value={h.id}>
                                        {h.name} ({h.rows * h.cols} seats)
                                    </option>
                                ))}
                            </select>
                            <span className="block text-label-sm h-4 text-error">{errors.hallId?.message ?? ''}</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">Date</label>
                        <div className="py-1">
                            <DatePicker
                                value={date}
                                min={getAthensToday()}
                                onChange={(d) => {
                                    setValue('date', d, { shouldValidate: true });
                                    setValue('startTime', '', { shouldValidate: true }); 
                                }}
                                onClear={() => {
                                    setValue('date', '', { shouldValidate: true });
                                    setValue('startTime', '', { shouldValidate: true });
                                }}
                            />
                        </div>
                        <span className="block text-label-sm h-4 text-error">{errors.date?.message ?? ''}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">
                                Start Time <span className="normal-case font-normal tracking-normal">(24h format)</span>
                            </label>
                            <input type="hidden" {...register('startTime')} />
                            <div className="py-1">
                                <TimePicker
                                    value={startTime}
                                    minTime={minTime}
                                    onChange={(t) => setValue('startTime', t, { shouldValidate: true })}
                                    onClear={() => setValue('startTime', '', { shouldValidate: true })}
                                />
                            </div>
                            <span className="block text-label-sm h-4 text-error">{errors.startTime?.message ?? ''}</span>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">End Time</label>
                            <p className="py-3 text-body-md text-on-surface-variant border-b border-outline-variant/40">
                                {endTime ? endTime.slice(0, 5) : '—'}
                            </p>
                            <span className="block text-label-sm h-4" />
                        </div>
                    </div>

                    {serverError && <p className="text-error text-label-sm">{serverError}</p>}

                    <div className="pt-2">
                        <PrimaryButton type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Scheduling…' : 'Schedule Screening'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>

            {success && (
                <SuccessModal
                    icon={<IconCheck size={28} strokeWidth={2.5} className="text-on-secondary-container" />}
                    title="Screening Scheduled"
                    description="The screening has been added to the schedule."
                    primaryButtonText="Schedule Another"
                    onPrimaryClick={() => setSuccess(false)}
                />
            )}
        </div>
    );
}
