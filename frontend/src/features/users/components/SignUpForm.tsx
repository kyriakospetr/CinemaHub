import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { z } from "zod";
import { signUpSchema } from "../schemas/auth";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../../../shared/services/api";
import { FormInput } from "../../../shared/ui/FormInput";
import { DateOfBirthInput } from "../../../shared/ui/DateOfBirthInput";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";

const signUpFormSchema = signUpSchema
  .extend({
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpFormSchema>;

export function SignUpForm() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({ resolver: zodResolver(signUpFormSchema) });

  const onSubmit = handleSubmit(
    async ({ firstName, lastName, dateOfBirth, username, password }) => {
      setServerError(null);
      try {
        await signUp({ firstName, lastName, dateOfBirth, username, password });
        navigate("/", { replace: true });
      } catch (err) {
        if (err instanceof ApiError && err.status === 409) {
          setServerError("Username is already taken");
        } else {
          setServerError("Something went wrong. Please try again.");
        }
      }
    },
  );

  return (
    <>
      <div className="mb-4">
        <h1 className="font-serif text-headline-lg font-bold mb-1">
          Create Account
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Join CinemaHub and start booking your favourite films.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormInput
            id="firstName"
            label="First Name"
            placeholder="John"
            autoComplete="given-name"
            registration={register("firstName")}
            error={errors.firstName?.message}
          />
          <FormInput
            id="lastName"
            label="Last Name"
            placeholder="Doe"
            autoComplete="family-name"
            registration={register("lastName")}
            error={errors.lastName?.message}
          />
        </div>

        <Controller
          name="dateOfBirth"
          control={control}
          render={({ field }) => (
            <DateOfBirthInput
              value={field.value ?? ""}
              onChange={field.onChange}
              error={errors.dateOfBirth?.message}
            />
          )}
        />

        <FormInput
          id="username"
          label="Username"
          placeholder="e.g. john123"
          autoComplete="off"
          registration={register("username")}
          error={errors.username?.message}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormInput
            id="password"
            label="Password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            registration={register("password")}
            error={errors.password?.message}
          />
          <FormInput
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            registration={register("confirmPassword")}
            error={errors.confirmPassword?.message}
          />
        </div>

        {serverError && (
          <p className="text-error text-label-sm">{serverError}</p>
        )}

        <div className="pt-2">
          <PrimaryButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account…" : "Create Account"}
          </PrimaryButton>
        </div>
      </form>

      <div className="mt-6 border-t border-outline-variant pt-4">
        <p className="text-body-md text-on-surface-variant">
          Already have an account?{" "}
          <Link
            to="/sign-in"
            className="text-primary font-bold ml-1 underline underline-offset-4 hover:text-primary-fixed-dim transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}
