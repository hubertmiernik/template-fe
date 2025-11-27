import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePostRequestPasswordResetMutation } from "@/services/authApi/authApi";
import { useState } from "react";

export const ResetPasswordFormFields = {
  EMAIL: "email",
} as const;

// Zod validation schema
export const resetPasswordFormZodSchema = z.object({
  [ResetPasswordFormFields.EMAIL]: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email"),
});

// Infer TypeScript type from Zod schema
export type ResetPasswordFormValues = z.infer<
  typeof resetPasswordFormZodSchema
>;

export const useResetPasswordForm = () => {
  const resolver = zodResolver(resetPasswordFormZodSchema);
  const [requestPasswordReset, { isLoading }] =
    usePostRequestPasswordResetMutation();
  const [resetStatus, setResetStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const { handleSubmit, control, setValue, reset, ...rest } =
    useForm<ResetPasswordFormValues>({
      resolver,
      mode: "onSubmit",
    });

  const handleFormSubmit = async (data: ResetPasswordFormValues) => {
    if (isLoading) return;

    try {
      const result = await requestPasswordReset(data).unwrap();

      if (result.success) {
        setResetStatus({
          type: "success",
          message: result.message || "Password reset email sent successfully",
        });
        reset();
      }
    } catch (error: unknown) {
      const errorMessage = (error as { data?: { message?: string } })?.data?.message;
      setResetStatus({
        type: "error",
        message:
          errorMessage || "Something went wrong. Please try again.",
      });
    }
  };

  const clearResetStatus = () => {
    setResetStatus({ type: null, message: "" });
  };

  return {
    onSubmit: handleSubmit(handleFormSubmit),
    control,
    setValue,
    isLoading,
    resetStatus,
    clearResetStatus,
    ...rest,
  };
};
