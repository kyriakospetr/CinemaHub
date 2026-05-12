import type { UUID } from "../../../shared/types/common";
import type { HallRequest, HallResponse } from "../types/hall";
import { apiFetch } from "../../../shared/services/api";

export async function getAll(): Promise<HallResponse[]> {
    const res = await apiFetch("/halls")
    return res.json();
}

export async function create(request: HallRequest): Promise<HallResponse> {
    const res = await apiFetch("/halls", {
        method: 'POST',
        body: JSON.stringify(request)
    });
    return res.json();
}

export async function remove(id: UUID): Promise<void> {
    await apiFetch(`/halls/${id}`, { method: 'DELETE' });
}