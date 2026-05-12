import type { MovieRequest, MovieResponse } from "../types/movie";
import { apiFetch } from "../../../shared/services/api";
import type { UUID } from "../../../shared/types/common";

export async function getAll(): Promise<MovieResponse[]> {
    const res = await apiFetch('/movies');
    return res.json();
}

export async function create(data: MovieRequest, image: File): Promise<MovieResponse> {
    const form = new FormData();
    form.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }));
    form.append('image', image);
    const res = await apiFetch('/movies', { method: 'POST', body: form });
    return res.json();
}

export async function update(id: UUID, data: MovieRequest, image?: File): Promise<MovieResponse> {
    const form = new FormData();
    form.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }));
    if (image) form.append('image', image);
    const res = await apiFetch(`/movies/${id}`, { method: 'PUT', body: form });
    return res.json();
}

export async function remove(id: UUID): Promise<void> {
    await apiFetch(`/movies/${id}`, { method: 'DELETE' });
}