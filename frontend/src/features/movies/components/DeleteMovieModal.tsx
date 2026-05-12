import { Modal } from '../../../shared/ui/Modal';
import type { MovieResponse } from '../types/movie';
import { useDeleteMovie } from '../hooks/useMovieMutations';

interface Props {
  movie: MovieResponse;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export function DeleteMovieModal({ movie, onClose, onDeleted }: Props) {
  const deleteMovie = useDeleteMovie();

  const handleDelete = async () => {
    try {
      await deleteMovie.mutateAsync(movie.id);
      onDeleted(movie.id);
    } catch {
      return;
    }
  };

  return (
    <Modal title="Delete Movie" onClose={onClose} size="sm">
      <div className="p-6 space-y-5">
        <p className="text-body-md text-on-surface-variant">
          Are you sure you want to delete <span className="text-on-surface font-semibold">{movie.title}</span>? This action cannot be undone.
        </p>
        {deleteMovie.isError && <p className="text-error text-label-sm">Something went wrong. Please try again.</p>}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={deleteMovie.isPending}
            className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider text-on-surface-variant border border-outline-variant hover:bg-surface-container transition-colors cursor-pointer disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteMovie.isPending}
            className="px-5 py-2.5 rounded-lg text-label-bold font-bold uppercase tracking-wider bg-error text-on-error hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {deleteMovie.isPending ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
