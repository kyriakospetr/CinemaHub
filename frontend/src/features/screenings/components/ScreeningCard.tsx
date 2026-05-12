import { Link } from "react-router-dom";
import { MediaCard } from "../../movies/components/MediaCard";
import { formatTime } from "../../../shared/utils/time";
import type { ScreeningResponse } from "../types/screening";

interface ScreeningCardProps {
  screening: ScreeningResponse;
}

export function ScreeningCard({ screening }: ScreeningCardProps) {
  const { movie } = screening;
  return (
    <MediaCard
      title={movie.title}
      imageUrl={movie.imageUrl}
      category={movie.category}
      info={formatTime(screening.startTime)}
      wrapper={(children) => (
        <Link to={`/screenings/${movie.slug}`} state={{ id: screening.id }}>
          {children}
        </Link>
      )}
      overlay={
        <span className="block bg-primary text-on-primary w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest text-center">
          BOOK NOW
        </span>
      }
    />
  );
}
