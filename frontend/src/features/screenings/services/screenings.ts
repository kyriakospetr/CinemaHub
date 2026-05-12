import { apiFetch } from "../../../shared/services/api";
import type { ReportResponse, ScreeningRequest, ScreeningResponse } from "../types/screening";
import type { UUID } from "../../../shared/types/common";

export async function list(): Promise<ScreeningResponse[]> {
  const res = await apiFetch("/screenings");
  return res.json();
}

export async function getReport(): Promise<ReportResponse[]> {
  const res = await apiFetch("/screenings/reports");
  return res.json();
}

export async function listByToday(): Promise<ScreeningResponse[]> {
  const res = await apiFetch("/screenings/today");
  return res.json();
}

export async function getById(id: UUID): Promise<ScreeningResponse> {
  const res = await apiFetch(`/screenings/${id}`);
  return res.json();
}

export async function create(request: ScreeningRequest): Promise<ScreeningResponse> {
  const res = await apiFetch("/screenings", {
    method: "POST",
    body: JSON.stringify(request),
  });
  return res.json();
}
