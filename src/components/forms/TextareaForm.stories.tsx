import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import TextareaForm from "./TextareaForm";
import { Button } from "@/components/ui/button";

const meta = {
  title: "Forms/TextareaForm",
  component: TextareaForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof TextareaForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <TextareaForm
          name="message"
          control={control}
          placeholder="Wpisz swoją wiadomość..."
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
        <TextareaForm
          name="bio"
          control={control}
          label="Bio"
          placeholder="Opowiedz coś o sobie..."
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
        <TextareaForm
          name="description"
          control={control}
          label="Opis produktu"
          placeholder="Wpisz opis..."
          helperText="Maksymalnie 500 znaków"
        />
      </div>
    );
  },
};

export const WithError = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { message: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("message");
    }, [trigger]);

    return (
      <div className="w-96">
        <TextareaForm
          name="message"
          control={control}
          label="Wiadomość"
          placeholder="Wpisz wiadomość..."
          rules={{
            required: "Wiadomość jest wymagana",
            minLength: {
              value: 10,
              message: "Wiadomość musi mieć minimum 10 znaków",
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
      defaultValues: { description: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("description");
    }, [trigger]);

    return (
      <div className="w-96">
        <TextareaForm
          name="description"
          control={control}
          label="Opis"
          placeholder="Wpisz opis..."
          rules={{
            required: "Opis jest wymagany",
            maxLength: {
              value: 200,
              message: "Opis może mieć maksymalnie 200 znaków",
            },
          }}
          helperText="Maksymalnie 200 znaków - helper text widoczny zawsze"
          rows={4}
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
        <TextareaForm
          name="notes"
          control={control}
          label="Dodatkowe uwagi"
          placeholder="Opcjonalne uwagi..."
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
      defaultValues: { bio: "To jest moja biografia, która nie może być edytowana." },
    });
    return (
      <div className="w-96">
        <TextareaForm
          name="bio"
          control={control}
          label="Bio"
          disabled
        />
      </div>
    );
  },
};

export const CustomRows = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <TextareaForm
          name="longText"
          control={control}
          label="Długi tekst"
          placeholder="Wpisz długi tekst..."
          rows={8}
          helperText="Pole z większą ilością wierszy"
        />
      </div>
    );
  },
};

export const ContactForm = {
  render: () => {
    const { control, handleSubmit } = useForm({
      defaultValues: {
        subject: "",
        message: "",
      },
      mode: "onChange",
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Form data:", data);
      alert("Wiadomość wysłana! Sprawdź konsolę.");
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="w-96 space-y-4">
        <TextareaForm
          name="subject"
          control={control}
          label="Temat"
          placeholder="O czym chcesz napisać?"
          rules={{ required: "Temat jest wymagany" }}
          rows={2}
        />

        <TextareaForm
          name="message"
          control={control}
          label="Wiadomość"
          placeholder="Wpisz swoją wiadomość..."
          rules={{
            required: "Wiadomość jest wymagana",
            minLength: {
              value: 20,
              message: "Wiadomość musi mieć minimum 20 znaków",
            },
            maxLength: {
              value: 500,
              message: "Wiadomość może mieć maksymalnie 500 znaków",
            },
          }}
          helperText="Minimum 20 znaków, maksymalnie 500 znaków"
          rows={6}
        />

        <Button type="submit" className="w-full">
          Wyślij wiadomość
        </Button>
      </form>
    );
  },
};
