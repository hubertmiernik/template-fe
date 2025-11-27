import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import SwitchForm from "./SwitchForm";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Forms/SwitchForm",
  component: SwitchForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SwitchForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <SwitchForm
          name="notifications"
          control={control}
          label="Powiadomienia"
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
        <SwitchForm
          name="emailNotifications"
          control={control}
          label="Powiadomienia email"
          description="Otrzymuj powiadomienia o ważnych wydarzeniach na email"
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
        <SwitchForm
          name="darkMode"
          control={control}
          label="Tryb ciemny"
          description="Włącz ciemny motyw interfejsu"
          helperText="Możesz zmienić to w każdej chwili w ustawieniach"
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
        <SwitchForm
          name="terms"
          control={control}
          label="Akceptuję warunki"
          description="Musisz zaakceptować warunki aby kontynuować"
          rules={{
            required: "To pole jest wymagane",
          }}
        />
      </div>
    );
  },
};

export const WithErrorAndHelper = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { marketing: false },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("marketing");
    }, [trigger]);

    return (
      <div className="w-96">
        <SwitchForm
          name="marketing"
          control={control}
          label="Zgoda marketingowa"
          description="Wymagana do korzystania z usługi"
          rules={{
            required: "Zgoda jest wymagana",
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
        <SwitchForm
          name="premium"
          control={control}
          label="Funkcje premium"
          description="Dostęp do wszystkich funkcji premium"
          disabled
        />
      </div>
    );
  },
};

export const DefaultChecked = {
  render: () => {
    const { control } = useForm({
      defaultValues: { notifications: true },
    });
    return (
      <div className="w-96">
        <SwitchForm
          name="notifications"
          control={control}
          label="Powiadomienia push"
          description="Otrzymuj powiadomienia push na urządzeniu"
        />
      </div>
    );
  },
};

export const SettingsPanel = {
  render: () => {
    const { control, handleSubmit, watch } = useForm({
      defaultValues: {
        emailNotifications: true,
        pushNotifications: false,
        smsNotifications: false,
        newsletter: true,
        darkMode: false,
        autoSave: true,
      },
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Settings:", data);
      alert("Ustawienia zapisane! Sprawdź konsolę.");
    };

    const formValues = watch();

    return (
      <div className="w-96 space-y-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium mb-3">Powiadomienia</h3>
            <div className="space-y-3">
              <SwitchForm
                name="emailNotifications"
                control={control}
                label="Email"
                description="Otrzymuj powiadomienia na email"
              />
              <SwitchForm
                name="pushNotifications"
                control={control}
                label="Push"
                description="Powiadomienia push w przeglądarce"
              />
              <SwitchForm
                name="smsNotifications"
                control={control}
                label="SMS"
                description="Powiadomienia SMS na telefon"
                helperText="Dodatkowe opłaty mogą być naliczone"
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-lg font-medium mb-3">Preferencje</h3>
            <div className="space-y-3">
              <SwitchForm
                name="newsletter"
                control={control}
                label="Newsletter"
                description="Cotygodniowy newsletter z nowościami"
              />
              <SwitchForm
                name="darkMode"
                control={control}
                label="Tryb ciemny"
                description="Użyj ciemnego motywu interfejsu"
              />
              <SwitchForm
                name="autoSave"
                control={control}
                label="Automatyczny zapis"
                description="Zapisuj zmiany automatycznie"
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <Button onClick={handleSubmit(onSubmit)} className="w-full">
            Zapisz ustawienia
          </Button>
        </div>

        <div className="mt-4 p-3 bg-muted rounded-md">
          <p className="text-xs font-medium mb-2">Podgląd wartości:</p>
          <pre className="text-xs overflow-auto">
            {JSON.stringify(formValues, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
};
