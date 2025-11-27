import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import SelectForm from "./SelectForm";
import { Button } from "@/components/ui/button";

const countryOptions = [
  { value: "pl", label: "Polska" },
  { value: "us", label: "Stany Zjednoczone" },
  { value: "de", label: "Niemcy" },
  { value: "fr", label: "Francja" },
  { value: "uk", label: "Wielka Brytania" },
];

const roleOptions = [
  { value: "admin", label: "Administrator" },
  { value: "user", label: "Użytkownik" },
  { value: "guest", label: "Gość" },
];

const categoryOptions = [
  { value: "electronics", label: "Elektronika" },
  { value: "clothing", label: "Odzież" },
  { value: "books", label: "Książki" },
  { value: "sports", label: "Sport" },
  { value: "home", label: "Dom i ogród" },
];

const meta = {
  title: "Forms/SelectForm",
  component: SelectForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SelectForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <SelectForm
          name="country"
          control={control}
          options={countryOptions}
          placeholder="Wybierz kraj..."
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
        <SelectForm
          name="country"
          control={control}
          label="Kraj"
          options={countryOptions}
          placeholder="Wybierz kraj..."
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
        <SelectForm
          name="role"
          control={control}
          label="Rola użytkownika"
          options={roleOptions}
          placeholder="Wybierz rolę..."
          helperText="Wybierz odpowiednią rolę dla użytkownika"
        />
      </div>
    );
  },
};

export const WithError = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { country: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("country");
    }, [trigger]);

    return (
      <div className="w-96">
        <SelectForm
          name="country"
          control={control}
          label="Kraj"
          options={countryOptions}
          placeholder="Wybierz kraj..."
          rules={{ required: "Kraj jest wymagany" }}
        />
      </div>
    );
  },
};

export const WithErrorAndHelper = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { role: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("role");
    }, [trigger]);

    return (
      <div className="w-96">
        <SelectForm
          name="role"
          control={control}
          label="Rola użytkownika"
          options={roleOptions}
          placeholder="Wybierz rolę..."
          rules={{ required: "Rola jest wymagana" }}
          helperText="Wybierz rolę - helper text zawsze widoczny"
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
        <SelectForm
          name="category"
          control={control}
          label="Kategoria"
          options={categoryOptions}
          placeholder="Wybierz kategorię..."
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
      defaultValues: { country: "pl" },
    });
    return (
      <div className="w-96">
        <SelectForm
          name="country"
          control={control}
          label="Kraj"
          options={countryOptions}
          disabled
        />
      </div>
    );
  },
};

export const ResponsiveDemo = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96 space-y-2">
        <p className="text-sm text-muted-foreground">
          Na urządzeniach mobilnych (szerokość {'<'} 850px) wyświetlany jest natywny select,
          na desktopie Radix Select
        </p>
        <SelectForm
          name="country"
          control={control}
          label="Kraj (responsive)"
          options={countryOptions}
          placeholder="Wybierz kraj..."
          helperText="Zmień rozmiar okna aby zobaczyć różnicę"
        />
      </div>
    );
  },
};

export const ProfileForm = {
  render: () => {
    const { control, handleSubmit } = useForm({
      defaultValues: {
        country: "",
        role: "",
        category: "",
      },
      mode: "onChange",
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Form data:", data);
      alert("Formularz wysłany! Sprawdź konsolę.");
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="w-96 space-y-4">
        <SelectForm
          name="country"
          control={control}
          label="Kraj"
          options={countryOptions}
          placeholder="Wybierz kraj..."
          rules={{ required: "Kraj jest wymagany" }}
          helperText="Wybierz kraj w którym mieszkasz"
        />

        <SelectForm
          name="role"
          control={control}
          label="Rola"
          options={roleOptions}
          placeholder="Wybierz rolę..."
          rules={{ required: "Rola jest wymagana" }}
        />

        <SelectForm
          name="category"
          control={control}
          label="Ulubiona kategoria"
          options={categoryOptions}
          placeholder="Wybierz kategorię..."
          optional
          helperText="Opcjonalne pole"
        />

        <Button type="submit" className="w-full">
          Zapisz profil
        </Button>
      </form>
    );
  },
};
