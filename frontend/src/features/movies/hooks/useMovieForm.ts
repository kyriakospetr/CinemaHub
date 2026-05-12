// hooks/useMovieForm.ts
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { movieSchema } from '../schemas/movie';
import type { MovieResponse } from '../types/movie';

type FormInput = z.input<typeof movieSchema>;
type FormOutput = z.output<typeof movieSchema>;

export function useMovieForm(movie?: MovieResponse) {
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(movie?.imageUrl ?? null);
    const [serverError, setServerError] = useState<string | null>(null);
    const [imageError, setImageError] = useState<string | null>(null);

    const form = useForm<FormInput, unknown, FormOutput>({
        resolver: zodResolver(movieSchema),
        defaultValues: movie
            ? {
                  title: movie.title,
                  category: movie.category,
                  ageRating: movie.ageRating,
                  durationMinutes: movie.durationMinutes,
                  slug: movie.slug,
              }
            : { category: 'DRAMA' },
    });

    const handleFile = (file: File) => {
        setImage(file);
        setPreview(URL.createObjectURL(file));
        setImageError(null);
        setServerError(null);
    };

    return {
        form,
        image,
        preview,
        serverError,
        setServerError,
        imageError,
        setImageError,
        handleFile,
    };
}
