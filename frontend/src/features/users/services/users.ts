import { apiFetch } from "../../../shared/services/api";
import type { UserResponse } from '../types/user';

export async function me(): Promise<UserResponse> {
    const res = await apiFetch('/users/me');
    return res.json();
}

export async function getByUsername(username: string): Promise<UserResponse> {
    const res = await apiFetch(`/users/${username}`);
    return res.json();
}
