import { createContext, useContext } from 'react';
import type { UserResponse } from '../types/user';
import type { SignInRequest, SignUpRequest } from '../types/auth';

export interface AuthContextValue {
    user: UserResponse | null;
    loading: boolean;
    signIn: (request: SignInRequest) => Promise<UserResponse>;
    signUp: (request: SignUpRequest) => Promise<void>;
    signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
}
