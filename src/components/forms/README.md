# Komponenty Formularzy

Komponenty formularzy zintegrowane z **react-hook-form** dla łatwego budowania formularzy w stylu "klocków".

## 📦 Dostępne komponenty

- **InputForm** - pole tekstowe
- **TextareaForm** - pole tekstowe wieloliniowe
- **SelectForm** - lista rozwijana (responsive: natywny select na mobile, Radix na desktop)
- **CheckboxForm** - checkbox
- **SwitchForm** - przełącznik
- **ComboboxForm** - autocomplete z wyszukiwaniem

## 🚀 Szybki start

```tsx
import { useForm } from "react-hook-form";
import { InputForm, SelectForm, CheckboxForm } from "@/components/forms";

const MyForm = () => {
  const { control, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputForm
        name="email"
        control={control}
        label="Email"
        type="email"
        rules={{ required: "Email jest wymagany" }}
      />
      
      <SelectForm
        name="country"
        control={control}
        label="Kraj"
        options={[
          { value: "pl", label: "Polska" },
          { value: "us", label: "USA" }
        ]}
      />
      
      <CheckboxForm
        name="terms"
        control={control}
        label="Akceptuję regulamin"
        rules={{ required: "Musisz zaakceptować" }}
      />
      
      <button type="submit">Wyślij</button>
    </form>
  );
};
```

## 📋 Wspólne właściwości

Wszystkie komponenty formularzy wspierają:

| Prop | Typ | Opis |
|------|-----|------|
| `name` | `string` | Nazwa pola (wymagane) |
| `control` | `Control` | Obiekt kontrolny z react-hook-form (wymagane) |
| `rules` | `RegisterOptions` | Reguły walidacji |
| `defaultValue` | `any` | Wartość domyślna |
| `label` | `string` | Etykieta pola |
| `helperText` | `string` | Tekst pomocniczy |
| `optional` | `boolean` | Pokazuje "(opcjonalne)" przy labelu |

## 🎨 Features

### ✨ Animacje błędów
Wszystkie komponenty mają płynne animacje przy wyświetlaniu błędów walidacji:
- Fade in/out (opacity: 0 → 1)
- Slide (y: -4px → 0)
- Czas trwania: 0.2s

### 🎯 Automatyczna obsługa błędów
Błędy z react-hook-form są automatycznie wyświetlane z animacją.

### 📱 Responsive
SelectForm automatycznie przełącza się między natywnym selectem (mobile) a Radix Select (desktop).

### 🔒 Scroll lock
Input i Textarea automatycznie blokują scroll na mobile podczas focusu.

## 📖 Szczegółowa dokumentacja

### InputForm

```tsx
<InputForm
  name="password"
  control={control}
  label="Hasło"
  type="password"
  showPasswordToggle // pokazuje ikonę oka
  placeholder="Wpisz hasło"
  rules={{ 
    required: "Hasło jest wymagane",
    minLength: { value: 8, message: "Min. 8 znaków" }
  }}
  helperText="Minimum 8 znaków"
  optional
/>
```

**Dodatkowe props:**
- `showPasswordToggle` - ikona Eye/EyeOff do pokazywania hasła
- Wszystkie props z `<input>` (type, placeholder, disabled, etc.)

### TextareaForm

```tsx
<TextareaForm
  name="message"
  control={control}
  label="Wiadomość"
  placeholder="Twoja wiadomość..."
  rows={6}
  rules={{ 
    required: "Wiadomość wymagana",
    maxLength: { value: 500, message: "Max 500 znaków" }
  }}
  helperText="Maksymalnie 500 znaków"
/>
```

### SelectForm

```tsx
<SelectForm
  name="country"
  control={control}
  label="Kraj"
  options={[
    { value: "pl", label: "Polska" },
    { value: "us", label: "USA" }
  ]}
  placeholder="Wybierz kraj..."
  rules={{ required: "Kraj jest wymagany" }}
/>
```

**Props:**
- `options` - tablica `{ value: string, label: string }`
- `placeholder` - tekst placeholdera

### CheckboxForm

```tsx
<CheckboxForm
  name="terms"
  control={control}
  label="Akceptuję regulamin"
  description="Przeczytaj regulamin przed akceptacją"
  rules={{ required: "Musisz zaakceptować" }}
/>
```

**Props:**
- `description` - dodatkowy tekst pod labelem

### SwitchForm

```tsx
<SwitchForm
  name="notifications"
  control={control}
  label="Powiadomienia"
  description="Otrzymuj powiadomienia email"
  helperText="Możesz zmienić to później"
/>
```

### ComboboxForm

```tsx
<ComboboxForm
  name="framework"
  control={control}
  label="Framework"
  options={[
    { value: "react", label: "React" },
    { value: "vue", label: "Vue.js" }
  ]}
  placeholder="Wybierz framework..."
  searchPlaceholder="Szukaj frameworka..."
  emptyMessage="Nie znaleziono"
/>
```

**Props:**
- `searchPlaceholder` - placeholder dla pola wyszukiwania
- `emptyMessage` - komunikat gdy brak wyników

## 🎭 Storybook

Każdy komponent ma kompletne stories w Storybooku pokazujące:
- Default state
- With label
- With helper text
- With error
- Optional field
- Disabled state
- Complete form examples

Uruchom Storybook:
```bash
npm run storybook
```

Przejdź do sekcji **Forms/** aby zobaczyć wszystkie komponenty.

## 🏗️ Architektura

### Struktura
```
/src/components/forms/
├── InputForm.tsx
├── InputForm.stories.tsx
├── TextareaForm.tsx
├── TextareaForm.stories.tsx
├── SelectForm.tsx
├── SelectForm.stories.tsx
├── CheckboxForm.tsx
├── CheckboxForm.stories.tsx
├── SwitchForm.tsx
├── SwitchForm.stories.tsx
├── ComboboxForm.tsx
├── ComboboxForm.stories.tsx
├── index.ts
└── README.md
```

### Komponenty bazowe (rozszerzone)
- `/components/ui/input.tsx` - dodano `error`, `showPasswordToggle`, scroll lock
- `/components/ui/textarea.tsx` - dodano `error`, scroll lock

### Hooki
- `/hooks/useIsMobile.ts` - detekcja mobile (850px breakpoint)
- `/hooks/useScrollLock.ts` - blokada scrollu na mobile

## 💡 Przykłady

### Formularz rejestracji
```tsx
const { control, handleSubmit } = useForm({
  defaultValues: {
    email: "",
    password: "",
    terms: false
  },
  mode: "onChange"
});

<form onSubmit={handleSubmit(onSubmit)}>
  <InputForm
    name="email"
    control={control}
    label="Email"
    type="email"
    rules={{
      required: "Email jest wymagany",
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "Nieprawidłowy email"
      }
    }}
  />
  
  <InputForm
    name="password"
    control={control}
    label="Hasło"
    type="password"
    showPasswordToggle
    rules={{
      required: "Hasło jest wymagane",
      minLength: { value: 8, message: "Min. 8 znaków" }
    }}
  />
  
  <CheckboxForm
    name="terms"
    control={control}
    label="Akceptuję regulamin"
    rules={{ required: "Musisz zaakceptować" }}
  />
  
  <Button type="submit">Zarejestruj się</Button>
</form>
```

### Panel ustawień
```tsx
<SwitchForm
  name="emailNotifications"
  control={control}
  label="Powiadomienia email"
  description="Otrzymuj powiadomienia na email"
/>

<SwitchForm
  name="darkMode"
  control={control}
  label="Tryb ciemny"
  description="Ciemny motyw interfejsu"
/>
```

## 🎨 Stylowanie

Komponenty używają Tailwind CSS v4 i są w pełni responsywne. Wszystkie style są zgodne z design systemem projektu.

Kolory błędów: `text-destructive`, `border-destructive`
