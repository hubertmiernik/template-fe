import type { Meta } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import ComboboxForm from "./ComboboxForm";
import { Button } from "@/components/ui/button";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue.js" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "next", label: "Next.js" },
  { value: "nuxt", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

const languages = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "ruby", label: "Ruby" },
  { value: "kotlin", label: "Kotlin" },
  { value: "swift", label: "Swift" },
];

const cities = [
  { value: "warsaw", label: "Warszawa" },
  { value: "krakow", label: "Kraków" },
  { value: "wroclaw", label: "Wrocław" },
  { value: "poznan", label: "Poznań" },
  { value: "gdansk", label: "Gdańsk" },
  { value: "szczecin", label: "Szczecin" },
  { value: "lodz", label: "Łódź" },
  { value: "katowice", label: "Katowice" },
];

const meta = {
  title: "Forms/ComboboxForm",
  component: ComboboxForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ComboboxForm>;

export default meta;

export const Default = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <ComboboxForm
          name="framework"
          control={control}
          options={frameworks}
          placeholder="Wybierz framework..."
          searchPlaceholder="Szukaj frameworka..."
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
        <ComboboxForm
          name="language"
          control={control}
          label="Język programowania"
          options={languages}
          placeholder="Wybierz język..."
          searchPlaceholder="Szukaj języka..."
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
        <ComboboxForm
          name="city"
          control={control}
          label="Miasto"
          options={cities}
          placeholder="Wybierz miasto..."
          searchPlaceholder="Szukaj miasta..."
          helperText="Wybierz miasto z listy lub zacznij wpisywać"
        />
      </div>
    );
  },
};

export const WithError = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { framework: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("framework");
    }, [trigger]);

    return (
      <div className="w-96">
        <ComboboxForm
          name="framework"
          control={control}
          label="Framework"
          options={frameworks}
          placeholder="Wybierz framework..."
          searchPlaceholder="Szukaj..."
          rules={{ required: "Framework jest wymagany" }}
        />
      </div>
    );
  },
};

export const WithErrorAndHelper = {
  render: () => {
    const { control, trigger } = useForm({
      defaultValues: { language: "" },
      mode: "onChange",
    });

    useEffect(() => {
      trigger("language");
    }, [trigger]);

    return (
      <div className="w-96">
        <ComboboxForm
          name="language"
          control={control}
          label="Język programowania"
          options={languages}
          placeholder="Wybierz język..."
          searchPlaceholder="Szukaj języka..."
          rules={{ required: "Język jest wymagany" }}
          helperText="Wpisz aby wyszukać - helper text zawsze widoczny"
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
        <ComboboxForm
          name="secondLanguage"
          control={control}
          label="Drugi język"
          options={languages}
          placeholder="Wybierz opcjonalny język..."
          searchPlaceholder="Szukaj języka..."
          optional
          helperText="To pole nie jest wymagane"
        />
      </div>
    );
  },
};

export const CustomMessages = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <ComboboxForm
          name="framework"
          control={control}
          label="Framework"
          options={frameworks}
          placeholder="Kliknij aby wybrać..."
          searchPlaceholder="Wpisz nazwę frameworka..."
          emptyMessage="Nie znaleziono żadnego frameworka 😢"
          helperText="Rozpocznij wpisywanie aby wyszukać"
        />
      </div>
    );
  },
};

export const LongList = {
  render: () => {
    const { control } = useForm();
    return (
      <div className="w-96">
        <ComboboxForm
          name="language"
          control={control}
          label="Język programowania"
          options={languages}
          placeholder="Wybierz język..."
          searchPlaceholder="Szukaj wśród 11 języków..."
          helperText="Lista przewijana z wyszukiwaniem"
        />
      </div>
    );
  },
};

export const PreferencesForm = {
  render: () => {
    const { control, handleSubmit, watch } = useForm({
      defaultValues: {
        primaryFramework: "",
        secondaryFramework: "",
        language: "",
        city: "",
      },
      mode: "onChange",
    });

    const onSubmit = (data: Record<string, unknown>) => {
      console.log("Form data:", data);
      alert("Preferencje zapisane! Sprawdź konsolę.");
    };

    const formValues = watch();

    return (
      <div className="w-96 space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <ComboboxForm
            name="primaryFramework"
            control={control}
            label="Główny framework"
            options={frameworks}
            placeholder="Wybierz framework..."
            searchPlaceholder="Szukaj frameworka..."
            rules={{ required: "Główny framework jest wymagany" }}
            helperText="Wybierz framework którego używasz najczęściej"
          />

          <ComboboxForm
            name="secondaryFramework"
            control={control}
            label="Drugi framework"
            options={frameworks}
            placeholder="Wybierz framework..."
            searchPlaceholder="Szukaj frameworka..."
            optional
            helperText="Opcjonalnie wybierz drugi framework"
          />

          <ComboboxForm
            name="language"
            control={control}
            label="Język programowania"
            options={languages}
            placeholder="Wybierz język..."
            searchPlaceholder="Szukaj języka..."
            rules={{ required: "Język jest wymagany" }}
          />

          <ComboboxForm
            name="city"
            control={control}
            label="Miasto"
            options={cities}
            placeholder="Wybierz miasto..."
            searchPlaceholder="Szukaj miasta..."
            rules={{ required: "Miasto jest wymagane" }}
            helperText="W którym mieście mieszkasz?"
          />

          <Button type="submit" className="w-full">
            Zapisz preferencje
          </Button>
        </form>

        <div className="p-3 bg-muted rounded-md">
          <p className="text-xs font-medium mb-2">Podgląd wartości:</p>
          <pre className="text-xs overflow-auto">
            {JSON.stringify(formValues, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
};
