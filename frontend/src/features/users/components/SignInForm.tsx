import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState } from "react";
import { signInSchema } from "../schemas/auth";
import type { SignInRequest } from "../types/auth";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../../../shared/services/api";
import { FormInput } from "../../../shared/ui/FormInput";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";

export function SignInForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInRequest>({ resolver: zodResolver(signInSchema) });

  const onSubmit = handleSubmit(async (data) => {
    setServerError(null);
    try {
      await signIn(data);
      const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname;
      navigate(from ?? '/', { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setServerError("Invalid username or password");
      } else {
        setServerError("Something went wrong. Please try again.");
      }
    }
  });

  return (
    <>
      <div className="mb-6">
        <h1 className="font-serif text-headline-lg font-bold mb-1">Sign In</h1>
        <p className="text-body-md text-on-surface-variant">
          Welcome back. Sign in to your account.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <FormInput
          id="username"
          label="Username"
          placeholder="e.g. john123"
          autoComplete="off"
          registration={register("username")}
          error={errors.username?.message}
        />
        <FormInput
          id="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          registration={register("password")}
          error={errors.password?.message}
        />

        {serverError && (
          <p className="text-error text-label-sm">{serverError}</p>
        )}

        <div className="pt-2">
          <PrimaryButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign In"}
          </PrimaryButton>
        </div>
      </form>

      <div className="mt-6 border-t border-outline-variant pt-4">
        <p className="text-body-md text-on-surface-variant">
          Don't have an account?{" "}
          <Link
            to="/sign-up"
            className="text-primary font-bold ml-2 underline underline-offset-4 hover:text-primary-fixed-dim transition-colors"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </>
  );
}
