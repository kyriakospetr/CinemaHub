import { useState } from 'react';
import { useMovies } from '../hooks/useMovies';
import { MovieCard } from '../components/MovieCard';
import { AddMovieModal } from '../components/AddMovieModal';
import { EditMovieModal } from '../components/EditMovieModal';
import { DeleteMovieModal } from '../components/DeleteMovieModal';
import type { MovieResponse } from '../types/movie';

export function MoviesPage() {
    const { movies, loading, error } = useMovies();
    const [showAdd, setShowAdd] = useState(false);
    const [editMovie, setEditMovie] = useState<MovieResponse | null>(null);
    const [deleteMovie, setDeleteMovie] = useState<MovieResponse | null>(null);

    const handleCreated = () => {
        setShowAdd(false);
    };
    const handleUpdated = () => {
        setEditMovie(null);
    };
    const handleDeleted = () => {
        setDeleteMovie(null);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-serif text-headline-lg font-bold">Movies</h1>
                    <p className="text-body-md text-on-surface-variant mt-1">Add, edit and remove movies.</p>
                </div>
                <button
                    onClick={() => setShowAdd(true)}
                    className="bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg hover:bg-primary transition-colors cursor-pointer"
                >
                    + Add Movie
                </button>
            </div>

            {showAdd && <AddMovieModal onClose={() => setShowAdd(false)} onCreated={handleCreated} />}
            {editMovie && <EditMovieModal movie={editMovie} onClose={() => setEditMovie(null)} onUpdated={handleUpdated} />}
            {deleteMovie && <DeleteMovieModal movie={deleteMovie} onClose={() => setDeleteMovie(null)} onDeleted={handleDeleted} />}

            {loading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="aspect-2/3 rounded-xl bg-surface-container animate-pulse" />
                    ))}
                </div>
            )}

            {error && (
                <div className="bg-error-container text-on-error-container rounded-xl p-6 text-body-md">
                    Failed to load movies. Please try again later.
                </div>
            )}

            {!loading && !error && movies?.length === 0 && (
                <div className="bg-surface-container-lowest rounded-xl cinematic-shadow p-10 text-center">
                    <p className="text-on-surface-variant text-body-md">No movies yet. Add your first one.</p>
                </div>
            )}

            {!loading && !error && movies && movies.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} onEdit={setEditMovie} onDelete={setDeleteMovie} />
                    ))}
                </div>
            )}
        </div>
    );
}
