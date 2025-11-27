import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import InputForm from "./InputForm";
import { Button } from "@/components/ui/button";

// Wrapper component that provides form context
const FormWrapper = ({ children, onSubmit }: { children: React.ReactNode; onSubmit?: (data: Record<string, unknown>) => void }) => {
  const { handleSubmit } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      bio: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit || (() => {}))} className="w-96 space-y-4">
      {children}
    </form>
  );
};

const meta = {
  title: "Forms/InputForm",
  component: InputForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <FormWrapper>
        <Story />
      </FormWrapper>
    ),
  ],
} satisfies Meta<typeof InputForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="username"
          control={control}
          placeholder="Wpisz nazwę użytkownika"
        />
      </div>
    );
  },
};

export const WithLabel = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="email"
          control={control}
          label="Email"
          placeholder="email@example.com"
          type="email"
        />
      </div>
    );
  },
};

export const WithHelperText = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="username"
          control={control}
          label="Nazwa użytkownika"
          placeholder="johndoe"
          helperText="Możesz użyć liter, cyfr i podkreślników"
        />
      </div>
    );
  },
};

export const WithError = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { email: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("email");
    }, [trigger]);

    return (
      <div className="w-96">
        <InputForm
          name="email"
          control={control}
          label="Email"
          placeholder="email@example.com"
          type="email"
          rules={{
            required: "Email jest wymagany",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Nieprawidłowy format email",
            },
          }}
        />
      </div>
    );
  },
};

export const WithErrorAndHelper = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { password: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("password");
    }, [trigger]);

    return (
      <div className="w-96">
        <InputForm
          name="password"
          control={control}
          label="Hasło"
          type="password"
          placeholder="Wpisz hasło"
          rules={{
            required: "Hasło jest wymagane",
            minLength: {
              value: 8,
              message: "Hasło musi mieć minimum 8 znaków",
            },
          }}
          helperText="Helper text jest zawsze widoczny, nawet gdy jest błąd"
        />
      </div>
    );
  },
};

export const Optional = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="middleName"
          control={control}
          label="Drugie imię"
          placeholder="Wpisz drugie imię"
          optional
          helperText="To pole nie jest wymagane"
        />
      </div>
    );
  },
};

export const Disabled = {
  render: () => {
    const { control } = useForm({
      defaultValues: { username: "johndoe" },
    });
    return (
      <div className="w-96">
        <InputForm
          name="username"
          control={control}
          label="Nazwa użytkownika"
          disabled
        />
      </div>
    );
  },
};

export const Password = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="password"
          control={control}
          label="Hasło"
          type="password"
          placeholder="Wpisz hasło"
          helperText="Minimum 8 znaków"
        />
      </div>
    );
  },
};

export const PasswordWithToggle = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <InputForm
          name="password"
          control={control}
          label="Hasło"
          type="password"
          placeholder="Wpisz hasło"
          showPasswordToggle
          helperText="Kliknij ikonę oka aby pokazać/ukryć hasło"
        />
      </div>
    );
  },
};

export const CompleteForm = {
  render: () => {
    const { control, handleSubmit } = useForm({
      defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      mode: "onChange",
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Form data:", data);
      alert("Formularz wysłany! Sprawdź konsolę.");
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="w-96 space-y-4">
        <InputForm
          name="firstName"
          control={control}
          label="Imię"
          placeholder="Jan"
          rules={{ required: "Imię jest wymagane" }}
        />

        <InputForm
          name="lastName"
          control={control}
          label="Nazwisko"
          placeholder="Kowalski"
          rules={{ required: "Nazwisko jest wymagane" }}
        />

        <InputForm
          name="email"
          control={control}
          label="Email"
          type="email"
          placeholder="jan.kowalski@example.com"
          rules={{
            required: "Email jest wymagany",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Nieprawidłowy format email",
            },
          }}
          helperText="Użyjemy tego adresu do kontaktu"
        />

        <InputForm
          name="password"
          control={control}
          label="Hasło"
          type="password"
          placeholder="Wpisz hasło"
          showPasswordToggle
          rules={{
            required: "Hasło jest wymagane",
            minLength: {
              value: 8,
              message: "Hasło musi mieć minimum 8 znaków",
            },
          }}
        />

        <InputForm
          name="confirmPassword"
          control={control}
          label="Potwierdź hasło"
          type="password"
          placeholder="Wpisz hasło ponownie"
          showPasswordToggle
          rules={{
            required: "Potwierdzenie hasła jest wymagane",
          }}
        />

        <Button type="submit" className="w-full">
          Zarejestruj się
        </Button>
      </form>
    );
  },
};
