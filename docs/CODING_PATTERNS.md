# Coding Patterns

Coding patterns required in this project. Following these guidelines ensures consistency and maintainability.

---

## 1. Directory Structure

### Where to place components?

```
Question: Will this component be used in more than one place?
│
├─ YES → Is it a small, atomic component (Button, Input, Card)?
│        │
│        ├─ YES → /src/components/ui/
│        │
│        └─ NO → /src/components/{feature}/ (e.g., layout/, sidebar/)
│
└─ NO → /src/pages/{page-name}/components/
```

### Where to place hooks?

```
Question: Will this hook be used in more than one page?
│
├─ YES → /src/hooks/
│
└─ NO → /src/pages/{page-name}/hooks/
```

### Example page structure

```
/src/pages/settings/
├── SettingsPage.tsx          ← Main page component
├── components/               ← Components ONLY for this page
│   ├── ProfileForm.tsx
│   ├── NotificationSettings.tsx
│   └── SecuritySettings.tsx
└── hooks/                    ← Hooks ONLY for this page
    ├── useProfileForm.ts
    ├── useNotificationSettings.ts
    └── useSecuritySettings.ts
```

### Directory summary

| Directory | Contains | Reusability |
|-----------|----------|-------------|
| `/src/components/ui/` | Small, atomic components (Button, Input, Card) | Global |
| `/src/components/forms/` | Form components with React Hook Form | Global |
| `/src/components/layout/` | Layout, Header, Sidebar | Global |
| `/src/components/{feature}/` | Larger reusable components | Global |
| `/src/pages/{page}/components/` | Page-specific components | This page only |
| `/src/hooks/` | Global custom hooks | Global |
| `/src/pages/{page}/hooks/` | Page-specific hooks | This page only |

---

## 2. Forms - The useXxxForm Pattern

**ALWAYS** create forms as hooks. Form logic (validation, submit, API) goes in the hook, the component only renders UI.

### Form file structure

```
/src/pages/settings/
├── components/
│   └── ProfileForm.tsx      ← UI component (rendering only)
└── hooks/
    └── useProfileForm.ts    ← Logic: schema, validation, submit
```

### Form hook template

```typescript
// /src/pages/settings/hooks/useProfileForm.ts
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

// 1. Field name constants (makes refactoring easier)
export const ProfileFormFields = {
  NAME: "name",
  EMAIL: "email",
  BIO: "bio",
} as const;

// 2. Zod schema with error messages
export const profileFormSchema = z.object({
  [ProfileFormFields.NAME]: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name can have max 50 characters"),
  [ProfileFormFields.EMAIL]: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format"),
  [ProfileFormFields.BIO]: z
    .string()
    .max(500, "Bio can have max 500 characters")
    .optional(),
});

// 3. Type inferred from schema
export type ProfileFormValues = z.infer<typeof profileFormSchema>;

// 4. Form hook
export const useProfileForm = (initialData?: Partial<ProfileFormValues>) => {
  const navigate = useNavigate();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation(); // RTK Query

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: initialData,
    mode: "onSubmit", // or "onChange" for real-time validation
  });

  const handleFormSubmit = async (data: ProfileFormValues) => {
    if (isLoading) return;

    try {
      await updateProfile(data).unwrap();
      toast.success("Profile saved");
      reset(data); // Reset dirty state
    } catch (error) {
      toast.error("Failed to save profile");
      console.error("Profile update failed:", error);
    }
  };

  return {
    // Form
    onSubmit: handleSubmit(handleFormSubmit),
    control,
    reset,

    // State
    isLoading,
    errors,
    isDirty,
  };
};
```

### Form component template

```typescript
// /src/pages/settings/components/ProfileForm.tsx
import { useProfileForm, ProfileFormFields } from "../hooks/useProfileForm";
import { InputForm, TextareaForm } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export const ProfileForm = () => {
  const { onSubmit, control, isLoading, isDirty } = useProfileForm();

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Text type="title" weight="semibold" as="h2">
            Edit Profile
          </Text>
        </CardTitle>
      </CardHeader>

      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4">
          <InputForm
            name={ProfileFormFields.NAME}
            control={control}
            label="Name"
            placeholder="Enter your name"
          />

          <InputForm
            name={ProfileFormFields.EMAIL}
            control={control}
            label="Email"
            type="email"
            placeholder="your@email.com"
          />

          <TextareaForm
            name={ProfileFormFields.BIO}
            control={control}
            label="Bio"
            placeholder="Tell us about yourself..."
            optional
          />
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isLoading || !isDirty}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
```

### Cross-field validation (e.g., password confirmation)

```typescript
export const registerFormSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"], // Points to the field with error
  });
```

### When to use which `mode`?

| Mode | When to use |
|------|-------------|
| `"onSubmit"` | Default - validation only on submit (faster) |
| `"onChange"` | When you want immediate feedback (better UX) |
| `"onBlur"` | Compromise - validation on field blur |

---

## 3. Separation of Logic from UI

### BAD example (logic in component)

```typescript
// ❌ DON'T DO THIS - logic mixed with UI
const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    setLoading(true);
    fetch("/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .finally(() => setLoading(false));
  }, []);

  const filteredUsers = users
    .filter(u => u.name.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => a[sortBy].localeCompare(b[sortBy]));

  const handleDelete = async (id: string) => {
    await fetch(`/api/users/${id}`, { method: "DELETE" });
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      {/* ... rest of JSX */}
    </div>
  );
};
```

### GOOD example (logic in hook)

```typescript
// ✅ DO THIS - logic in hook
// /src/pages/users/hooks/useUserList.ts
export const useUserList = () => {
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "email">("name");

  const { data: users = [], isLoading } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  const filteredUsers = useMemo(() => {
    return users
      .filter(u => u.name.toLowerCase().includes(filter.toLowerCase()))
      .sort((a, b) => a[sortBy].localeCompare(b[sortBy]));
  }, [users, filter, sortBy]);

  const handleDelete = async (id: string) => {
    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return {
    users: filteredUsers,
    isLoading,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    handleDelete,
  };
};

// /src/pages/users/components/UserList.tsx
// ✅ Component only renders UI
const UserList = () => {
  const {
    users,
    isLoading,
    filter,
    setFilter,
    handleDelete,
  } = useUserList();

  if (isLoading) return <Skeleton />;

  return (
    <div className="space-y-4">
      <Input
        value={filter}
        onChange={e => setFilter(e.target.value)}
        placeholder="Search..."
      />

      <DataTable
        data={users}
        columns={columns}
        onDelete={handleDelete}
      />
    </div>
  );
};
```

### Benefits of separation

1. **Testability** - hook can be unit tested without rendering UI
2. **Reusability** - logic can be used in another component
3. **Readability** - component shows only UI structure
4. **Maintainability** - logic changes don't require UI changes

---

## 4. Working with Screenshots / Mockups

When you receive a screenshot or mockup as inspiration:

### Rules

1. **DON'T copy pixel-perfect** - adapt to the existing design system
2. **Check existing components** - always look in `/src/components/ui/` first
3. **Use `<Text>`** - never raw `<p>`, `<h1>`, `<span>` etc.
4. **Match colors** - use CSS variables, not hardcoded values
5. **Match spacing** - use Tailwind classes (`space-y-4`, `gap-4`, `p-4`)

### Mapping: Screenshot → Components

| Element on mockup | Use |
|-------------------|-----|
| Button (any style) | `<Button variant="...">` |
| Text field | `<InputForm>` or `<Input>` |
| Multiline field | `<TextareaForm>` or `<Textarea>` |
| Dropdown/Select | `<SelectForm>` or `<Select>` |
| Modal/Dialog | `<Dialog>` |
| Side panel | `<Drawer>` (mobile) / `<Sheet>` |
| Table | `<DataTable>` or `<Table>` |
| Card/Box | `<Card>` |
| Alert/Banner | `<Alert>` |
| Tag/Label | `<Badge>` |
| Menu | `<DropdownMenu>` |
| Tabs | `<Tabs>` |
| Notification | `toast()` |

### Matching colors

Instead of colors from mockup, use CSS variables:

| On mockup | Use Tailwind class |
|-----------|-------------------|
| Main text (black/white) | `text-foreground` |
| Gray/secondary text | `text-muted-foreground` |
| Page background | `bg-background` |
| Card/panel background | `bg-card` |
| Primary button background | `bg-primary` |
| Error button background | `bg-destructive` |
| Border | `border-border` |

### Matching typography

Instead of specific fonts/sizes:

| On mockup | Use Text |
|-----------|----------|
| Large page title | `<Text type="heading" weight="bold" as="h1">` |
| Section title | `<Text type="title" weight="semibold" as="h2">` |
| Subtitle | `<Text type="subtitle" as="h3">` |
| Regular text | `<Text type="body">` |
| Small text/caption | `<Text type="caption">` |
| Lead paragraph | `<Text type="lead">` |

### Adaptation example

**Mockup shows:**
- White box with shadow, title "Settings", list of options

**Implementation:**
```tsx
<Card>
  <CardHeader>
    <CardTitle>
      <Text type="title" weight="semibold" as="h2">
        Settings
      </Text>
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-4">
    {/* Options list */}
  </CardContent>
</Card>
```

---

## 5. Animations

Use the `motion` library (framer-motion fork) for all UI animations. Keep them **subtle and professional** - animations should enhance UX, not distract.

### Import

```tsx
import { motion, AnimatePresence } from "motion/react";
```

### Common Patterns

#### Fade in
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.2 }}
>
  Content
</motion.div>
```

#### Slide up on enter
```tsx
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.2 }}
>
  Content
</motion.div>
```

#### Conditional rendering (mount/unmount)
```tsx
<AnimatePresence>
  {isVisible && (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.15 }}
    >
      Content
    </motion.div>
  )}
</AnimatePresence>
```

#### List items (staggered)
```tsx
<motion.ul>
  {items.map((item, index) => (
    <motion.li
      key={item.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      {item.name}
    </motion.li>
  ))}
</motion.ul>
```

### Guidelines

| Aspect | Recommendation |
|--------|----------------|
| Duration | `0.15s` - `0.3s` (fast, snappy) |
| Easing | Default is fine, or use `ease-out` for enters |
| Distance | Small movements: `y: 10`, `x: 10` (not `y: 100`) |
| Properties | Prefer `opacity` + `transform` (GPU accelerated) |

### Where to use animations

- Modal/dialog open/close
- Dropdown menus
- Toast notifications
- Page transitions
- List item enter/exit
- Hover effects on cards
- Form error messages
- Loading states

### Anti-patterns

- ❌ Animations longer than `0.5s`
- ❌ Large movement distances (`y: 100`)
- ❌ Animating `width`/`height` (use `scale` instead)
- ❌ Too many simultaneous animations
- ❌ Animations that block user interaction

---

## 6. Error Handling & Loading States

### Error handling

- Use `try-catch` in async functions
- Show `toast.error()` for user feedback
- Log errors to console for debugging

```typescript
const handleSubmit = async (data: FormValues) => {
  try {
    await mutation(data).unwrap();
    toast.success("Saved successfully");
  } catch (error) {
    toast.error("Failed to save");
    console.error("Submit error:", error);
  }
};
```

### Loading states

| Situation | What to use |
|-----------|-------------|
| Button async action | Spinner/loading state on button |
| Initial data fetch | `<Skeleton />` placeholder |
| Empty data | Empty state component with message |
| Page loading | Full page skeleton |

### Button with loading state

```tsx
<Button type="submit" disabled={isLoading}>
  {isLoading ? "Saving..." : "Save"}
</Button>
```

### Skeleton for data loading

```tsx
const UserList = () => {
  const { data, isLoading } = useGetUsersQuery();

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    );
  }

  return <DataTable data={data} />;
};
```

---

## 7. API - RTK Query

### File structure

```
/src/services/
├── paths.ts                 ← API paths constants
└── {feature}Api/
    ├── {feature}Api.ts      ← RTK Query API definition
    └── types.ts             ← Request/Response types
```

### API template

Based on `authApi.ts` pattern:

```typescript
// /src/services/usersApi/usersApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import apiPaths, { API_URL } from "../paths";
import type { TUser, TCreateUserRequest } from "./types";

// Tags for cache invalidation
export const ETags = {
  USERS: "users",
  USER: "user",
} as const;

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_URL}/api/` }),
  tagTypes: Object.values(ETags),
  endpoints: (builder) => ({
    // GET - fetch list
    getUsers: builder.query<TUser[], void>({
      query: () => ({
        method: "GET",
        url: apiPaths.users.list,
      }),
      providesTags: [ETags.USERS],
    }),

    // GET - fetch single
    getUser: builder.query<TUser, string>({
      query: (id) => ({
        method: "GET",
        url: apiPaths.users.detail(id),
      }),
      providesTags: [ETags.USER],
    }),

    // POST - create
    createUser: builder.mutation<TUser, TCreateUserRequest>({
      query: (body) => ({
        method: "POST",
        url: apiPaths.users.create,
        body,
      }),
      invalidatesTags: [ETags.USERS],
    }),

    // PUT - update
    updateUser: builder.mutation<TUser, { id: string; data: Partial<TUser> }>({
      query: ({ id, data }) => ({
        method: "PUT",
        url: apiPaths.users.update(id),
        body: data,
      }),
      invalidatesTags: [ETags.USERS, ETags.USER],
    }),

    // DELETE
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        method: "DELETE",
        url: apiPaths.users.delete(id),
      }),
      invalidatesTags: [ETags.USERS],
    }),
  }),
});

// Export hooks
export const {
  useGetUsersQuery,
  useGetUserQuery,
  useLazyGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
```

### Types file

```typescript
// /src/services/usersApi/types.ts
export type TUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type TCreateUserRequest = {
  name: string;
  email: string;
};

export type TUpdateUserRequest = Partial<TCreateUserRequest>;
```

### Register API in store

```typescript
// /src/store/store.ts
import { usersApi } from "@/services/usersApi/usersApi";

export const store = configureStore({
  reducer: {
    [usersApi.reducerPath]: usersApi.reducer,
    // ... other reducers
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersApi.middleware),
});
```

### Naming conventions

| What | Convention | Example |
|------|------------|---------|
| API file | `{feature}Api.ts` | `usersApi.ts` |
| Query hook | `use{Get}{Name}Query` | `useGetUsersQuery` |
| Lazy query | `useLazy{Get}{Name}Query` | `useLazyGetUserQuery` |
| Mutation hook | `use{Action}{Name}Mutation` | `useCreateUserMutation` |
| Tags | `ETags` object | `ETags.USERS` |

---

## 8. TypeScript Conventions

### Prefer `type` over `interface`

```typescript
// ✅ DO - use type
type UserProps = {
  name: string;
  email: string;
  onSave: () => void;
};

// ❌ AVOID - interface (unless you need to extend)
interface UserProps {
  name: string;
}
```

### Naming conventions

| What | Convention | Example |
|------|------------|---------|
| Component props | `{Component}Props` | `ButtonProps`, `UserCardProps` |
| API request type | `T{Name}Request` | `TLoginRequest`, `TCreateUserRequest` |
| API response type | `T{Name}Response` | `TLoginResponse`, `TUserResponse` |
| Form values | `{Form}FormValues` | `LoginFormValues`, `ProfileFormValues` |
| Enum-like objects | `E{Name}` | `ETags`, `EUserRole` |

### Typing component props

```typescript
type UserCardProps = {
  user: TUser;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
};

export const UserCard = ({ user, onEdit, onDelete, className }: UserCardProps) => {
  // ...
};
```

### Avoid `any`

```typescript
// ❌ BAD
const handleError = (error: any) => { ... }

// ✅ GOOD
const handleError = (error: unknown) => {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

---

## 9. Responsive Design

### Mobile detection hook

```typescript
import { useIsMobile } from "@/hooks/useIsMobile";

const Component = () => {
  const isMobile = useIsMobile(); // true if width < 850px

  return isMobile ? <MobileView /> : <DesktopView />;
};
```

### Component choices by device

| Desktop | Mobile | When to use |
|---------|--------|-------------|
| `<Sheet>` | `<Drawer>` | Side panels |
| `<Select>` (Radix) | Native select | Form selects (handled by SelectForm) |
| Hover tooltips | Touch/tap | Hints |
| `<Dialog>` | `<Drawer>` | Modals (optional) |
| Sidebar expanded | Sidebar as menu | Navigation |

### Tailwind responsive prefixes

```tsx
// Mobile-first approach
<div className="
  p-4          // mobile: padding 16px
  md:p-6       // tablet+: padding 24px
  lg:p-8       // desktop+: padding 32px
">

<div className="
  flex flex-col    // mobile: vertical stack
  md:flex-row      // tablet+: horizontal row
">

<div className="
  grid grid-cols-1    // mobile: 1 column
  md:grid-cols-2      // tablet: 2 columns
  lg:grid-cols-3      // desktop: 3 columns
">
```

### Responsive patterns

```tsx
// Conditional rendering
const UserActions = () => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal />
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          {/* Actions */}
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {/* Actions */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
```

---

## 10. Internationalization (i18n)

### Basic usage

```tsx
import { useTranslation } from "react-i18next";

const Component = () => {
  const { t } = useTranslation();

  return <Text>{t("settings.title")}</Text>;
};
```

### Links in translated text

When you need a clickable link inside translated text, use the `Trans` component with `components` prop:

```tsx
import { Trans } from "react-i18next";
import { Link } from "react-router-dom";

// In component:
<Trans
  i18nKey="auth.register.accept_terms"
  components={{
    1: (
      <Link
        to="/terms"
        className="ml-0.5 text-primary underline-offset-4 hover:underline"
      />
    ),
  }}
/>

// In translations.json:
// EN: "I accept the <1>Terms of Service</1>"
// PL: "Akceptuję <1>Regulamin</1>"
```

**How it works:**
- `<1>` in translation maps to `components.1`
- Text between `<1>` and `</1>` becomes children of the component
- Empty `<Link />` is fine - `Trans` injects the text as children

### Multiple links

```tsx
<Trans
  i18nKey="footer.legal"
  components={{
    1: <Link to="/terms" className="text-primary hover:underline" />,
    2: <Link to="/privacy" className="text-primary hover:underline" />,
  }}
/>

// Translation: "Read our <1>Terms</1> and <2>Privacy Policy</2>"
```

### Variables in translations

```tsx
// Simple variable
{t("greeting", { name: "John" })}
// Translation: "Hello, {{name}}!"

// With Trans and links
<Trans
  i18nKey="user.welcome"
  values={{ name: user.name }}
  components={{
    1: <Link to="/profile" className="text-primary hover:underline" />,
  }}
/>
// Translation: "Welcome {{name}}! Visit your <1>profile</1>."
```

### Translation file structure

```json
{
  "page_name": {
    "section": {
      "title": "Section Title",
      "description": "Description text"
    }
  }
}
```

### Checklist for translations

- [ ] Added key to both `/public/locales/en/translations.json` and `/public/locales/pl/translations.json`
- [ ] Used `t()` for simple text, `Trans` for text with links/components
- [ ] No hardcoded user-facing text in components

---

## 11. Pre-commit Checklist

- [ ] Did I use existing components from `/components/ui/`?
- [ ] Did I use `<Text>` instead of `<p>`/`<h1>`/etc.?
- [ ] Is business logic in a hook, not in the component?
- [ ] Is the form implemented as a `useXxxForm` hook?
- [ ] Is the new component in the correct directory?
- [ ] Did I use CSS variables instead of hardcoded colors?
- [ ] Are animations subtle and using `motion` library?
- [ ] Are errors handled with try-catch and toast?
- [ ] Are loading states shown (Skeleton for data, spinner for actions)?
- [ ] Are types defined with `type` keyword (not `interface`)?
- [ ] Is it responsive (tested on mobile/desktop)?
- [ ] Are translations added for both EN and PL?
