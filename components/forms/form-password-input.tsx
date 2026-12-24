"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { IconButton } from "@/components/icon-button";
import { cn } from "@/lib/utils";

interface FormPasswordInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Pick<ComponentProps<"input">, "autoComplete" | "autoFocus" | "disabled" | "placeholder" | "aria-label"> {
  control: Control<TFieldValues>;
  name: TName;
  label?: string;
  description?: string;
  size?: "default" | "lg";
  /** What the eye button names, so two password fields in one form can be told apart. */
  toggleSubject?: string;
  className?: string;
}

/** FormField + password Input with a built-in show/hide toggle — each instance toggles independently. */
function FormPasswordInput<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  size,
  toggleSubject = "password",
  className,
  ...inputProps
}: FormPasswordInputProps<TFieldValues, TName>) {
  const [showPassword, setShowPassword] = useState(false);
  const iconClass = size === "lg" ? "size-4.5 stroke-[1.65]" : "size-4";

  return (
    <FormField
      control={control}
      name={name}
      label={label}
      description={description}
      size={size}
      className={className}
      render={(field) => (
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            size={size}
            className={size === "lg" ? "pr-12" : "pr-10"}
            {...inputProps}
            {...field}
          />
          <IconButton
            size={size === "lg" ? "md" : "sm"}
            type="button"
            label={`${showPassword ? "Hide" : "Show"} ${toggleSubject}`}
            onClick={() => setShowPassword((v) => !v)}
            disabled={inputProps.disabled}
            className={cn(
              "absolute right-1 top-1/2 -translate-y-1/2",
              size === "lg" && "rounded-full pointer-coarse:size-11",
            )}
          >
            {showPassword ? <EyeOff className={iconClass} /> : <Eye className={iconClass} />}
          </IconButton>
        </div>
      )}
    />
  );
}

export { FormPasswordInput };
