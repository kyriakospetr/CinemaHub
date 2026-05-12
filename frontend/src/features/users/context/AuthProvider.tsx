import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import type { UserResponse } from '../types/user';
import * as authService from '../services/auth';
import { me } from '../services/users';
import { ApiError } from '../../../shared/services/api';
import { AuthContext } from './AuthContext';
import type { SignInRequest, SignUpRequest } from '../types/auth';

const PROTECTED_PATHS = ['/my-tickets', '/today', '/operations', '/movies', '/halls', '/schedule', '/reports'];

function needsAuthBootstrap(pathname: string) {
    return PROTECTED_PATHS.includes(pathname) || pathname.startsWith('/screenings/');
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const queryClient = useQueryClient();
    const location = useLocation();
    const attemptedPaths = useRef(new Set<string>());
    const [user, setUser] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (attemptedPaths.current.has(location.pathname)) return;
        attemptedPaths.current.add(location.pathname);

        async function loadCurrentUser() {
            const hasAccessToken = !!localStorage.getItem('access_token');
            if (!hasAccessToken && !needsAuthBootstrap(location.pathname)) {
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                if (!hasAccessToken) {
                    await authService.refresh();
                }

                setUser(await me());
            } catch (err) {
                localStorage.removeItem('access_token');
                setUser(null);
                if (!(err instanceof ApiError) || err.status !== 401) {
                    console.error('Failed to load current user', err);
                }
            } finally {
                setLoading(false);
            }
        }

        loadCurrentUser();
    }, [location.pathname]);

    const signIn = async (request: SignInRequest) => {
        await authService.signIn(request);
        queryClient.clear();
        const u = await me();
        setUser(u);
        return u;
    };

    const signUp = async (request: SignUpRequest) => {
        await authService.signUp(request);
        const u = await me();
        setUser(u);
    };

    const signOut = async () => {
        try {
            await authService.logout();
        } catch {
            localStorage.removeItem('access_token');
        }
        queryClient.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}
