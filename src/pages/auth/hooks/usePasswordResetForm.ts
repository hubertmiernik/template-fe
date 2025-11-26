import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePostPasswordResetMutation } from "@/services/authApi/authApi";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/utils/consts";

export const PasswordResetFormFields = {
  NEW_PASSWORD: "newPassword",
  CONFIRM_PASSWORD: "confirmPassword",
} as const;

// Zod validation schema with password confirmation
export const passwordResetFormZodSchema = z
  .object({
    [PasswordResetFormFields.NEW_PASSWORD]: z
      .string()
      .min(6, "Password must be at least 6 characters"),
    [PasswordResetFormFields.CONFIRM_PASSWORD]: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords must match",
    path: [PasswordResetFormFields.CONFIRM_PASSWORD],
  });

// Infer TypeScript type from Zod schema
export type PasswordResetFormValues = z.infer<
  typeof passwordResetFormZodSchema
>;

export const usePasswordResetForm = (token: string) => {
  const resolver = zodResolver(passwordResetFormZodSchema);
  const navigate = useNavigate();
  const [postPasswordReset, { isLoading }] = usePostPasswordResetMutation();

  const { handleSubmit, control, setValue, reset, ...rest } =
    useForm<PasswordResetFormValues>({
      resolver,
      mode: "onSubmit",
    });

  const handleFormSubmit = async (data: PasswordResetFormValues) => {
    if (isLoading) return;

    const { newPassword } = data;
    const resetData = { token, newPassword };

    try {
      await postPasswordReset(resetData).unwrap();
      reset();

      // Navigate to login page on success
      navigate(PATHS.LOGIN);
    } catch (error) {
      // Error will be displayed via toast or form error
      console.error("Password reset failed:", error);
    }
  };

  return {
    onSubmit: handleSubmit(handleFormSubmit),
    control,
    setValue,
    isLoading,
    ...rest,
  };
};
