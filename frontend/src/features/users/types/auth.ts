import type z from "zod";
import { signInSchema, signUpSchema } from "../schemas/auth";

export type SignUpRequest = z.infer<typeof signUpSchema>;
export type SignInRequest = z.infer<typeof signInSchema>;
