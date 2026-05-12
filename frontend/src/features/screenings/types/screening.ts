import type { UUID } from "../../../shared/types/common";
import type { HallResponse } from "../../halls/types/hall";
import type { MovieResponse } from "../../movies/types/movie";

export interface ScreeningRequest {
  movieId: UUID;
  hallId: UUID;
  date: string; // "2025-06-15"
  startTime: string; // "18:00:00"
  endTime: string;
}

export interface ScreeningResponse {
  id: UUID;
  movie: MovieResponse;
  hall: HallResponse;
  date: string; // "2025-06-15"
  startTime: string; // "18:00:00"
  endTime: string;
  bookedSeats?: number[]; // 1-based linear seat numbers
}

export interface ReportResponse {
  screening: ScreeningResponse;
  bookedSeatsCount: number;
}
