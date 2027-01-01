"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { handleLogin } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { afterAuthPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";
import { loginSchema, type LoginData } from "../_schema/schema";

export default function LoginForm({ next }: { next: string | null }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  const onSubmit = async (values: LoginData) => {
    try {
      const result = await handleLogin(values);
      if (!result.success || !result.data) return setError("root", { message: result.message });
      setUser(result.data); // the header changes at once
      toast.success(`Welcome back, ${result.data.fullName}`);
      router.replace(afterAuthPath(next));
      router.refresh();
    } catch {
      setError("root", { message: "Something went wrong. Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
      <Field id="email" label="Email address" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </Field>

      <div className="mt-6">
        <Field
          id="password"
          label="Password"
          error={errors.password?.message}
          action={
            <Link
              href={ROUTES.forgotPassword}
              className="border-b border-primary text-sm font-semibold hover:text-primary"
            >
              Forgot password?
            </Link>
          }
        >
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
        </Field>
      </div>

      {errors.root && (
        <p role="alert" className="mt-4 rounded-sm bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" className="relative mt-5 h-12 w-full rounded-sm" disabled={isSubmitting}>
        {isSubmitting ? "Logging in…" : "Log in"}
        <ArrowRight className="absolute right-4" />
      </Button>
    </form>
  );
}
