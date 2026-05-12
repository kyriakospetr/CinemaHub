const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const NO_RETRY_PATHS = new Set(['/auth/sign-in', '/auth/sign-up', '/auth/refresh', '/auth/logout']);

export class ApiError extends Error {
    readonly status: number;
    readonly body: string;

    constructor(status: number, body: string) {
        super(`Request failed with status ${status}`);
        this.name = 'ApiError';
        this.status = status;
        this.body = body;
    }
}

let refreshInflight: Promise<boolean> | null = null;

export function refreshSession(): Promise<boolean> {
    refreshInflight ??= fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
    })
        .then(async (res) => {
            if (!res.ok) return false;
            const { accessToken } = await res.json();
            localStorage.setItem('access_token', accessToken);
            return true;
        })
        .catch(() => false)
        .finally(() => {
            refreshInflight = null;
        });
    return refreshInflight;
}

export async function apiFetch(path: string, init: RequestInit = {}, isRetry = false): Promise<Response> {
    const method = (init.method ?? 'GET').toUpperCase();
    const headers = new Headers(init.headers);

    if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    const token = localStorage.getItem('access_token');
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const res = await fetch(`${BASE_URL}${path}`, {
        ...init,
        method,
        headers,
        credentials: 'include',
    });

    if (res.status === 401 && !isRetry && !NO_RETRY_PATHS.has(path)) {
        if (await refreshSession()) return apiFetch(path, init, true);
    }

    if (!res.ok) {
        throw new ApiError(res.status, await res.text().catch(() => ''));
    }

    return res;
}
