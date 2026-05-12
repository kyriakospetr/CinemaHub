import { z } from 'zod';

export const signUpSchema = z.object({
    firstName: z.string().trim().min(1, 'First name is required').max(100),
    lastName: z.string().trim().min(1, 'Last name is required').max(100),
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    username: z
        .string()
        .trim()
        .min(3, 'Username must be at least 3 characters')
        .max(100, 'Username must be at most 100 characters'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .max(255, 'Password must be at most 255 characters'),
});

export const signInSchema = z.object({
    username: z.string().trim().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
});
