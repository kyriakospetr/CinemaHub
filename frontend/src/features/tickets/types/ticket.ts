import type { TicketStatus, UUID } from "../../../shared/types/common";
import type { ScreeningResponse } from "../../screenings/types/screening";
import type { UserResponse } from "../../users/types/user";

export interface TicketRequest {
  screeningId: UUID;
  seatNumber: number;
}

export interface ReservationNumberRequest {
  reservationNumber: string;
}

export interface CashierTicketRequest {
  userId: UUID;
  screeningId: UUID;
  seatNumber: number;
}

export interface TicketResponse {
  id: UUID;
  user: UserResponse;
  screening: ScreeningResponse;
  seatNumber: number;
  status: TicketStatus;
  createdAt: string; // "2025-06-15T14:30:00"
  updatedAt: string; // "2025-06-15T14:30:00"
}

export interface OperationRowProps {
  label: string;
  actionLabel: string;
  loadingLabel: string;
  onSubmit: (code: string) => Promise<void>;
  result: TicketResponse | null;
  error: string | null;
  loading: boolean;
  onReset: () => void;
}