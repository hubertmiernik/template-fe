import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePostLoginMutation } from "@/services/authApi/authApi";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { userDataReceived } from "@/store/auth/authSlice";

export const LoginFormFields = {
  EMAIL: "email",
  PASSWORD: "password",
} as const;

// Zod validation schema
export const loginFormZodSchema = z.object({
  [LoginFormFields.EMAIL]: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email"),
  [LoginFormFields.PASSWORD]: z.string().min(1, "Password is required"),
});

// Infer TypeScript type from Zod schema
export type LoginFormValues = z.infer<typeof loginFormZodSchema>;

export const useLoginForm = () => {
  const resolver = zodResolver(loginFormZodSchema);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [_postLogin, { isLoading }] = usePostLoginMutation();

  const { handleSubmit, control, setValue, reset, ...rest } =
    useForm<LoginFormValues>({
      resolver,
      mode: "onSubmit",
    });

  const handleFormSubmit = async (data: LoginFormValues) => {
    if (isLoading) return;

    try {
      // ============================================
      // MOCK FOR TESTING - Remove when backend is ready
      // ============================================
      // Simulate API call with setTimeout
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Mock login with data:", data);

      // Dispatch mock tokens to Redux store
      dispatch(
        userDataReceived({
          accessToken: "mock-access-token-12345",
          refreshToken: "mock-refresh-token-67890",
        })
      );

      // Original login logic - COMMENTED OUT FOR TESTING:
      // await postLogin(data).unwrap();
      // ============================================

      reset();

      // Navigate to dashboard on successful login
      navigate(PATHS.DASHBOARD);
    } catch (error) {
      // Error will be displayed via toast or form error
      console.error("Login failed:", error);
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
