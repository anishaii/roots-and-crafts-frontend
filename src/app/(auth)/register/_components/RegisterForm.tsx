"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { handleRegister } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { afterAuthPath } from "@/lib/redirect";
import { registerSchema, type RegisterData } from "../_schema/schema";

export default function RegisterForm({ next }: { next: string | null }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });

  const onSubmit = async (values: RegisterData) => {
    try {
      const result = await handleRegister(values);
      if (!result.success || !result.data) return setError("root", { message: result.message });
      setUser(result.data); // the header changes at once
      toast.success(`Welcome to Roots & Crafts, ${result.data.fullName}`);
      router.replace(afterAuthPath(next));
      router.refresh();
    } catch {
      setError("root", { message: "Something went wrong. Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
      <Field id="fullName" label="Full name" error={errors.fullName?.message}>
        <Input
          id="fullName"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          {...register("fullName")}
        />
      </Field>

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

      <Field id="password" label="Create password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
      </Field>

      {errors.root && (
        <p role="alert" className="rounded-sm bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" className="relative h-12 w-full rounded-sm" disabled={isSubmitting}>
        {isSubmitting ? "Creating your account…" : "Create account"}
        <ArrowRight className="absolute right-4" />
      </Button>
    </form>
  );
}
