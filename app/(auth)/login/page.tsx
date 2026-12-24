"use client";

import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AuthApi } from "@/services/resources/auth-api";
import { FormRootError } from "@/components/forms/form-root-error";
import { ApiError } from "@/services/api-error";
import { useToast, errorToast } from "@/hooks/use-toast";
import { TokenResponse } from "@/services/types";
import { useAuthStore } from "@/stores/auth-store";
import { ShellCard } from "@/components/brand-shell";
import { PillButton } from "@/components/pill-button";
import { FormInput } from "@/components/forms/form-input";
import { FormPasswordInput } from "@/components/forms/form-password-input";
import { loginSchema, LoginFormValues } from "@/lib/validations/auth";
import { safeNextPath } from "@/lib/utils";
import { AuthCardSkeleton, LOGIN_FIELDS } from "../_components/auth-card-skeleton";
import { FormFieldset } from "@/components/forms/form-fieldset";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <AuthCardSkeleton
          title="Sign in"
          description="Enter your email and password to continue."
          fields={LOGIN_FIELDS}
          label="Loading sign in…"
        />
      }
    >
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const next = searchParams.get("next");
  const registerHref = next ? `/register?next=${encodeURIComponent(next)}` : "/register";

  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginFormValues) {
    if (loading) return;
    setLoading(true);
    AuthApi.login<TokenResponse>({
      email: values.email,
      password: values.password,
    })
      .then((res) => {
        login(res.access_token);
        router.push(safeNextPath(searchParams.get("next")));
      })
      .catch((err: unknown) => {
        // The server refusing what was typed (wrong email or password, disabled account) is about the
        // form as a whole, so it shows above the button. A server or network failure is a toast.
        if (err instanceof ApiError && err.status < 500) {
          form.setError("root", { message: err.message });
          return;
        }
        toast(errorToast("Couldn't sign you in", err));
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <ShellCard aria-labelledby="auth-title">
      <h1 id="auth-title" className="type-card-title">
        Sign in
      </h1>
      <p className="type-body-md mt-2 text-muted-foreground">Enter your email and password to continue.</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5.5">
        <FormFieldset busy={loading} className="grid gap-4">
          <FormInput
            control={form.control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            autoFocus
            size="lg"
            disabled={loading}
          />
          <FormPasswordInput
            control={form.control}
            name="password"
            label="Password"
            autoComplete="current-password"
            size="lg"
            disabled={loading}
          />
          <FormRootError form={form} />
          <PillButton
            type="submit"
            size="lg"
            loading={loading}
            loadingText="Signing in…"
            trailingIcon={<ArrowRight className="size-4.5" />}
            className="mt-1.5 w-full"
          >
            Sign in
          </PillButton>
        </FormFieldset>
      </form>
      <p className="type-body-md mt-4.5 text-center text-muted-foreground short:mt-3.5">
        Don&apos;t have an account?{" "}
        <Link href={registerHref} className="focus-ring rounded-xs font-bold text-link underline-offset-4 hover:underline">
          Register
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
