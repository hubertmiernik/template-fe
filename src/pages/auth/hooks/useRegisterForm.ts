import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePostRegisterMutation } from "@/services/authApi/authApi";
import { useState } from "react";

export const RegisterFormFields = {
  EMAIL: "email",
  PASSWORD: "password",
  CONFIRM_PASSWORD: "confirmPassword",
} as const;

// Zod validation schema with password confirmation
export const registerFormZodSchema = z
  .object({
    [RegisterFormFields.EMAIL]: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email"),
    [RegisterFormFields.PASSWORD]: z
      .string()
      .min(6, "Password must be at least 6 characters"),
    [RegisterFormFields.CONFIRM_PASSWORD]: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: [RegisterFormFields.CONFIRM_PASSWORD],
  });

// Infer TypeScript type from Zod schema
export type RegisterFormValues = z.infer<typeof registerFormZodSchema>;

export const useRegisterForm = () => {
  const resolver = zodResolver(registerFormZodSchema);
  const [postRegister, { isLoading }] = usePostRegisterMutation();
  const [showVerificationNotice, setShowVerificationNotice] = useState(false);

  const { handleSubmit, control, setValue, reset, ...rest } =
    useForm<RegisterFormValues>({
      resolver,
      mode: "onSubmit",
    });

  const handleFormSubmit = async (data: RegisterFormValues) => {
    if (isLoading) return;

    // Remove confirmPassword before sending to API
    const { confirmPassword: _confirmPassword, ...registerData } = data;

    try {
      await postRegister(registerData).unwrap();
      setShowVerificationNotice(true);
      reset();
    } catch (error) {
      // Error will be displayed via toast or form error
      console.error("Registration failed:", error);
    }
  };

  return {
    onSubmit: handleSubmit(handleFormSubmit),
    control,
    setValue,
    isLoading,
    showVerificationNotice,
    ...rest,
  };
};
