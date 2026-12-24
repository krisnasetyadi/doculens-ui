"use client";

import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TokenResponse } from "@/services/types";
import { useAuthStore } from "@/stores/auth-store";
import { ShellCard } from "@/components/brand-shell";
import { PillButton } from "@/components/pill-button";
import { FormInput } from "@/components/forms/form-input";
import { FormPasswordInput } from "@/components/forms/form-password-input";
import { AuthApi } from "@/services/resources/auth-api";
import { FormRootError } from "@/components/forms/form-root-error";
import { ApiError } from "@/services/api-error";
import { useToast, errorToast } from "@/hooks/use-toast";
import { registerSchema, RegisterFormValues } from "@/lib/validations/auth";
import { safeNextPath } from "@/lib/utils";
import { AuthCardSkeleton, REGISTER_FIELDS } from "../_components/auth-card-skeleton";
import { FormFieldset } from "@/components/forms/form-fieldset";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <AuthCardSkeleton
          title="Create account"
          description="Fill in the details below to get started."
          fields={REGISTER_FIELDS}
          label="Loading registration…"
        />
      }
    >
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const next = searchParams.get("next");
  const loginHref = next ? `/login?next=${encodeURIComponent(next)}` : "/login";

  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  function onSubmit(values: RegisterFormValues) {
    setLoading(true);
    AuthApi.register<TokenResponse>({
      name: values.name,
      email: values.email,
      password: values.password,
    })
      .then((res) => {
        login(res.access_token);
        router.push(safeNextPath(next));
      })
      .catch((err: unknown) => {
        // "Email already registered" is about the email field, so it shows under it. Any other refusal
        // of what was typed shows above the button. A server or network failure is a toast.
        if (err instanceof ApiError && err.status === 409) {
          form.setError("email", { message: "An account with this email already exists" }, { shouldFocus: true });
          return;
        }
        if (err instanceof ApiError && err.status < 500) {
          form.setError("root", { message: err.message });
          return;
        }
        toast(errorToast("Couldn't create your account", err));
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <ShellCard aria-labelledby="auth-title">
      <h1 id="auth-title" className="type-card-title">
        Create account
      </h1>
      <p className="type-body-md mt-2 text-muted-foreground">Fill in the details below to get started.</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5.5 short:mt-4">
        <FormFieldset busy={loading} className="grid gap-4 short:gap-2.5">
          <FormInput
            control={form.control}
            name="name"
            label="Full name"
            autoComplete="name"
            autoFocus
            size="lg"
            disabled={loading}
          />
          <FormInput
            control={form.control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            size="lg"
            disabled={loading}
          />
          <FormPasswordInput
            control={form.control}
            name="password"
            label="Password"
            description="8–72 characters."
            autoComplete="new-password"
            size="lg"
            disabled={loading}
          />
          <FormPasswordInput
            control={form.control}
            name="confirmPassword"
            label="Confirm password"
            toggleSubject="confirm password"
            autoComplete="new-password"
            size="lg"
            disabled={loading}
          />
          <FormRootError form={form} />
          <PillButton
            type="submit"
            size="lg"
            loading={loading}
            loadingText="Creating account…"
            trailingIcon={<ArrowRight className="size-4.5" />}
            className="mt-1.5 w-full"
          >
            Register
          </PillButton>
        </FormFieldset>
      </form>
      <p className="type-body-md mt-4.5 text-center text-muted-foreground short:mt-3.5">
        Already have an account?{" "}
        <Link href={loginHref} className="focus-ring rounded-xs font-bold text-link underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
      <p className="type-body-sm mt-2 text-center text-muted-foreground">
        Just looking?{" "}
        <Link href="/pricing" className="focus-ring rounded-xs font-bold text-link underline-offset-4 hover:underline">
          View pricing
        </Link>
      </p>
    </ShellCard>
  );
}
