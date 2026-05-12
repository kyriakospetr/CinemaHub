import { apiFetch, refreshSession } from '../../../shared/services/api';
import type { SignInRequest, SignUpRequest } from '../types/auth';

async function storeToken(res: Response): Promise<void> {
    const { accessToken } = await res.json();
    localStorage.setItem('access_token', accessToken);
}

export async function signUp(request: SignUpRequest): Promise<void> {
    const res = await apiFetch('/auth/sign-up', {
        method: 'POST',
        body: JSON.stringify(request),
    });
    await storeToken(res);
}

export async function signIn(request: SignInRequest): Promise<void> {
    const res = await apiFetch('/auth/sign-in', {
        method: 'POST',
        body: JSON.stringify(request),
    });
    await storeToken(res);
}

export async function refresh(): Promise<void> {
    if (!(await refreshSession())) {
        throw new Error('Unable to refresh session');
    }
}

export async function logout(): Promise<void> {
    await apiFetch('/auth/logout', { method: 'POST' });
    localStorage.removeItem('access_token');
}
