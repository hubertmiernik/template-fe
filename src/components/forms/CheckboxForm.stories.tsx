import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import CheckboxForm from "./CheckboxForm";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Forms/CheckboxForm",
  component: CheckboxForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof CheckboxForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <CheckboxForm
          name="accept"
          control={control}
          label="Akceptuję warunki"
        />
      </div>
    );
  },
};

export const WithDescription = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <CheckboxForm
          name="newsletter"
          control={control}
          label="Zapisz się do newslettera"
          description="Otrzymuj najnowsze wiadomości i aktualizacje bezpośrednio na swoją skrzynkę email"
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
        <CheckboxForm
          name="terms"
          control={control}
          label="Akceptuję regulamin"
          description="Przeczytaj regulamin przed zaakceptowaniem"
          helperText="To pole jest wymagane do rejestracji"
        />
      </div>
    );
  },
};

export const WithError = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { terms: false },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("terms");
    }, [trigger]);

    return (
      <div className="w-96">
        <CheckboxForm
          name="terms"
          control={control}
          label="Akceptuję warunki użytkowania"
          rules={{
            required: "Musisz zaakceptować warunki użytkowania",
          }}
        />
      </div>
    );
  },
};

export const WithErrorAndHelper = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { privacy: false },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("privacy");
    }, [trigger]);

    return (
      <div className="w-96">
        <CheckboxForm
          name="privacy"
          control={control}
          label="Akceptuję politykę prywatności"
          description="Przeczytaj dokumenty przed akceptacją"
          rules={{
            required: "Polityka prywatności musi być zaakceptowana",
          }}
          helperText="Helper text - dodatkowe informacje zawsze widoczne"
        />
      </div>
    );
  },
};

export const Disabled = {
  render: () => {
    const { control } = useForm({
      defaultValues: { premium: true },
    });
    return (
      <div className="w-96">
        <CheckboxForm
          name="premium"
          control={control}
          label="Konto Premium"
          description="Masz aktywne konto premium"
          disabled
        />
      </div>
    );
  },
};

export const MultipleCheckboxes = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96 space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium">Wybierz swoje zainteresowania:</p>
          <CheckboxForm
            name="sports"
            control={control}
            label="Sport"
            description="Artykuły i newsy sportowe"
          />
          <CheckboxForm
            name="technology"
            control={control}
            label="Technologia"
            description="Nowości ze świata tech"
          />
          <CheckboxForm
            name="music"
            control={control}
            label="Muzyka"
            description="Recenzje i premiery muzyczne"
          />
          <CheckboxForm
            name="travel"
            control={control}
            label="Podróże"
            description="Poradniki i inspiracje podróżnicze"
          />
        </div>
      </div>
    );
  },
};

export const RegistrationForm = {
  render: () => {
    const { control, handleSubmit } = useForm({
      defaultValues: {
        terms: false,
        newsletter: false,
        marketing: false,
      },
      mode: "onChange",
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Form data:", data);
      alert("Formularz wysłany! Sprawdź konsolę.");
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="w-96 space-y-4">
        <div className="space-y-4">
          <CheckboxForm
            name="terms"
            control={control}
            label="Akceptuję regulamin"
            description="Przeczytaj i zaakceptuj nasze warunki użytkowania"
            rules={{
              required: "Musisz zaakceptować regulamin aby kontynuować",
            }}
          />

          <CheckboxForm
            name="newsletter"
            control={control}
            label="Chcę otrzymywać newsletter"
            description="Otrzymuj cotygodniowe aktualizacje na swoją skrzynkę email"
            helperText="Możesz zrezygnować w każdej chwili"
          />

          <CheckboxForm
            name="marketing"
            control={control}
            label="Zgadzam się na marketing"
            description="Otrzymuj specjalne oferty i promocje"
            helperText="Opcjonalne"
          />
        </div>

        <Button type="submit" className="w-full">
          Zarejestruj się
        </Button>
      </form>
    );
  },
};
