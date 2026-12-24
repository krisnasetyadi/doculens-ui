import type { ComponentProps } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";

interface FormInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Pick<ComponentProps<"input">, "type" | "inputMode" | "autoComplete" | "autoFocus" | "disabled" | "placeholder" | "aria-label"> {
  control: Control<TFieldValues>;
  name: TName;
  label?: string;
  description?: string;
  size?: "default" | "lg";
  className?: string;
}

/** FormField + Input in one call, for plain text/email/etc. fields. */
function FormInput<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({ control, name, label, description, size, className, ...inputProps }: FormInputProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control}
      name={name}
      label={label}
      description={description}
      size={size}
      className={className}
      render={(field) => <Input size={size} {...inputProps} {...field} />}
    />
  );
}

export { FormInput };
