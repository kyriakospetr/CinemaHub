import { IconEdit, IconTrash } from "@tabler/icons-react";
import { MediaCard } from "./MediaCard";
import type { MovieResponse } from "../types/movie";

interface MovieCardProps {
  movie: MovieResponse;
  onEdit?: (movie: MovieResponse) => void;
  onDelete?: (movie: MovieResponse) => void;
}

export function MovieCard({ movie, onEdit, onDelete }: MovieCardProps) {
  return (
    <MediaCard
      title={movie.title}
      imageUrl={movie.imageUrl}
      category={movie.category}
      info={`${movie.durationMinutes} min`}
      overlay={
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onEdit?.(movie)}
            className="flex items-center justify-center gap-1.5 w-full bg-white/90 text-on-surface py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
          >
            <IconEdit size={15} /> Edit
          </button>
          <button
            onClick={() => onDelete?.(movie)}
            className="flex items-center justify-center gap-1.5 w-full bg-error text-on-error py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer"
          >
            <IconTrash size={15} /> Delete
          </button>
        </div>
      }
    />
  );
}
