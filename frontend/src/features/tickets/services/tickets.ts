import { apiFetch } from "../../../shared/services/api";
import type { CashierTicketRequest, ReservationNumberRequest, TicketRequest, TicketResponse } from "../types/ticket";

export async function getAll(): Promise<TicketResponse[]> {
  const res = await apiFetch("/tickets");
  return res.json();
}

export async function listByUserId(): Promise<TicketResponse[]> {
  const res = await apiFetch("/tickets/me");
  return res.json();
}

export async function create(request: TicketRequest): Promise<TicketResponse> {
  const res = await apiFetch("/tickets/me", {
    method: "POST",
    body: JSON.stringify(request)
  });
  return res.json();
}

export async function createForUser(request: CashierTicketRequest): Promise<TicketResponse> {
  const res = await apiFetch("/tickets", {
    method: "POST",
    body: JSON.stringify(request)
  });
  return res.json();
}

export async function validate(request: ReservationNumberRequest): Promise<TicketResponse> {
  const res = await apiFetch("/tickets/validate", {
    method: "PATCH",
    body: JSON.stringify(request)
  });
  return res.json();
}

export async function cancel(request: ReservationNumberRequest): Promise<TicketResponse> {
  const res = await apiFetch("/tickets/cancel", {
    method: "PATCH",
    body: JSON.stringify(request)
  });
  return res.json();
}
