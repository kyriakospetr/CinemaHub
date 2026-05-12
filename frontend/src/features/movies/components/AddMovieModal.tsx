import { useEffect } from 'react';
import { useWatch } from 'react-hook-form';
import { z } from 'zod';
import { FormInput } from '../../../shared/ui/FormInput';
import { Modal } from '../../../shared/ui/Modal';
import { ImageUpload } from '../components/ImageUpload';
import type { MovieResponse } from '../types/movie';
import { movieSchema } from '../schemas/movie';
import { toSlug } from '../utils/slug';
import { useMovieForm } from '../hooks/useMovieForm';
import { useCreateMovie } from '../hooks/useMovieMutations';

type FormInput = z.input<typeof movieSchema>;

const selectClass =
    'w-full bg-transparent border-b border-outline-variant py-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors cursor-pointer';

interface Props {
    onClose: () => void;
    onCreated: (movie: MovieResponse) => void;
}

export function AddMovieModal({ onClose, onCreated }: Props) {
    const { form, image, preview, serverError, setServerError, imageError, setImageError, handleFile } = useMovieForm();
    const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = form;
    const createMovie = useCreateMovie();

    const title = useWatch({ control, name: 'title' });
    useEffect(() => {
        if (title) setValue('slug', toSlug(title), { shouldValidate: false });
    }, [title, setValue]);

    const onSubmit = handleSubmit(async (data) => {
        if (!image) {
            setImageError('Please select an image');
            return;
        }
        setServerError(null);
        try {
            const movie = await createMovie.mutateAsync({ data, image });
            onCreated(movie);
        } catch {
            setServerError('Something went wrong. Please try again.');
        }
    });

    return (
        <Modal title="Add Movie" onClose={onClose}>
            <form onSubmit={onSubmit} className="p-6 space-y-5">
                <ImageUpload preview={preview} onFile={handleFile} />
                {imageError && <span className="block text-error text-label-sm">{imageError}</span>}

                <FormInput id="title" label="Title" placeholder="e.g. Oppenheimer" registration={register('title')} error={errors.title?.message} />

                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">Category</label>
                        <select {...register('category')} className={selectClass}>
                            {['ACTION', 'COMEDY', 'DRAMA', 'HORROR', 'THRILLER'].map((c) => (
                                <option key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
                            ))}
                        </select>
                        <span className="block text-label-sm h-4 text-error">{errors.category?.message ?? ''}</span>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">Age Rating</label>
                        <select {...register('ageRating')} className={selectClass}>
                            {['G', 'PG', 'PG-13', 'R', 'NC-17'].map((r) => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>
                        <span className="block text-label-sm h-4 text-error">{errors.ageRating?.message ?? ''}</span>
                    </div>
                    <FormInput
                        id="durationMinutes"
                        label="Duration (min)"
                        type="number"
                        placeholder="120"
                        registration={register('durationMinutes')}
                        error={errors.durationMinutes?.message}
                    />
                </div>

                <FormInput id="slug" label="Slug" placeholder="e.g. oppenheimer" registration={register('slug')} error={errors.slug?.message} />

                {serverError && <p className="text-error text-label-sm">{serverError}</p>}

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider text-on-surface-variant border border-outline-variant hover:bg-surface-container transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting || createMovie.isPending}
                        className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider bg-primary-container text-on-primary hover:bg-primary transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {isSubmitting || createMovie.isPending ? 'Saving…' : 'Save Movie'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
