import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { scheduleSchema } from '../schemas/screenings';
import { addMinutes, getAthensToday, getAthensMinTime } from '../../../shared/utils/time';
import type { MovieResponse } from '../../movies/types/movie';
import { useCreateScreening } from './useScreeningMutations';

type FormValues = z.infer<typeof scheduleSchema>;

export function useScheduleForm(movies: MovieResponse[] | undefined) {
    const [serverError, setServerError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const createScreening = useCreateScreening();

    const form = useForm<FormValues>({
        resolver: zodResolver(scheduleSchema),
        defaultValues: { movieId: '', hallId: '', date: '', startTime: '' },
    });

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = form;

    // We use useWatch to calculate endTime
    const movieId = useWatch({ control: form.control, name: 'movieId' });
    const startTime = useWatch({ control: form.control, name: 'startTime' });
    const date = useWatch({ control: form.control, name: 'date' });

    // If it's today get the right time
    const minTime = date === getAthensToday() ? getAthensMinTime() : undefined;

    // Get the movie to find durationMinutes
    const selectedMovie = movies?.find((m) => m.id === movieId);

    // End time is automatically set up, using startTime + duration minutes + 15 minutes for break
    const endTime = selectedMovie && startTime ? addMinutes(startTime, selectedMovie.durationMinutes + 15) : null;

    const onSubmit = handleSubmit(async (data) => {
        setServerError(null);
        setSuccess(false);
        try {
            await createScreening.mutateAsync({
                movieId: data.movieId,
                hallId: data.hallId,
                date: data.date,
                startTime: `${data.startTime}:00`,
                endTime: endTime!,
            });
            reset();
            setSuccess(true);
        } catch {
            setServerError('This hall is already booked for another screening at that time.');
        }
    });

    return { register, errors, isSubmitting, setValue, endTime, minTime, date, startTime, serverError, success, setSuccess, onSubmit };
}
