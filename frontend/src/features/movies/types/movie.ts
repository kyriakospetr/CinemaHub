import type { UUID } from '../../../shared/types/common';
import type { MovieCategory } from '../constants/movie';

export interface MovieRequest {
  title: string;
  category: MovieCategory;
  ageRating: string;
  durationMinutes: number;
  slug: string;
}

export interface MovieResponse {
  id: UUID;
  title: string;
  category: MovieCategory;
  ageRating: string;
  durationMinutes: number;
  slug: string;
  imageUrl: string;
}
