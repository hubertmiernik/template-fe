# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## MANDATORY: Read Documentation Before Coding

**BEFORE writing any code**, you MUST read the relevant documentation files:

1. **Creating/modifying components or UI** → Read `docs/UI_COMPONENTS_GUIDE.md`
2. **Any coding task** → Read `docs/CODING_PATTERNS.md`

These files contain critical patterns (forms, hooks, animations, i18n, RTK Query) that MUST be followed. Do NOT skip this step.

---

## Development Commands

- **Development server**: `npm run dev` - Starts Vite development server with HMR
- **Build**: `npm run build` - Runs TypeScript compiler and Vite build
- **Lint**: `npm run lint` - Runs ESLint on the codebase
- **Preview**: `npm run preview` - Preview production build locally
- **Storybook**: `npm run storybook` - Interactive component documentation (port 6006)

---

## Coding Rules (IMPORTANT)

Follow these rules when generating code. Detailed instructions in linked documents.

### 1. Always use existing components

- **BEFORE** creating a new component, check `/src/components/ui/`
- We have 35+ ready components: Button, Card, Dialog, DataTable, SortableList, etc.
- **Detailed component map:** [docs/UI_COMPONENTS_GUIDE.md](docs/UI_COMPONENTS_GUIDE.md)
- **Note:** `docs/PROJECT_DOCUMENTATION.md` is a human reference - don't read it unless explicitly asked
- **Interactive examples:** `npm run storybook`

### 2. Directory structure

```
/src/components/ui/           → Small, reusable (Button, Input, Card)
/src/components/forms/        → Form components with React Hook Form
/src/components/layout/       → Layout, Header, Sidebar
/src/components/{feature}/    → Larger reusable components
/src/pages/{page}/components/ → Components ONLY for this page
/src/hooks/                   → Global hooks
/src/pages/{page}/hooks/      → Hooks ONLY for this page
```

### 3. Separation of logic from UI

- **Business logic** → custom hook (`useXxx`)
- **Component** → only renders JSX
- Details: [docs/CODING_PATTERNS.md](docs/CODING_PATTERNS.md)

### 4. Forms

- **ALWAYS** as a hook: `useXxxForm()`
- Validation schema: **Zod**
- Integration: **React Hook Form** + `zodResolver`
- Template and examples: [docs/CODING_PATTERNS.md#2-forms---the-usexxxform-pattern](docs/CODING_PATTERNS.md#2-forms---the-usexxxform-pattern)

### 5. Screenshots / Inspirations

When working with mockups or screenshots:
- **DON'T** copy pixel-perfect
- **USE** existing UI components
- **MATCH** colors to CSS variables (`--primary`, `--muted`, `--foreground`, etc.)
- **USE** `<Text>` instead of `<p>`/`<h1>`
- Details: [docs/CODING_PATTERNS.md#4-working-with-screenshots--mockups](docs/CODING_PATTERNS.md#4-working-with-screenshots--mockups)

### 6. Animations

- **USE** the `motion` library for all animations
- **KEEP** animations subtle and professional - don't overdo it
- Details and examples: [docs/CODING_PATTERNS.md#5-animations](docs/CODING_PATTERNS.md#5-animations)

### 7. Internationalization (i18n)

- **ALWAYS** add translations for both **EN** and **PL** when adding new text
- Translation files: `/public/locales/en/translations.json` and `/public/locales/pl/translations.json`
- Use `useTranslation()` hook: `const { t } = useTranslation();`
- Never hardcode user-facing text - always use `t("key.path")`
- Example:
  ```tsx
  // In component:
  <Text>{t("settings.profile.title")}</Text>

  // In /public/locales/en/translations.json:
  { "settings": { "profile": { "title": "Profile Settings" } } }

  // In /public/locales/pl/translations.json:
  { "settings": { "profile": { "title": "Ustawienia profilu" } } }
  ```

### 8. Code comments in English

- **ALWAYS** write code comments in English, even if the conversation is in Polish
- This includes: inline comments, JSDoc, TODO comments, and any other code documentation

### 9. Storybook

- When creating **reusable components** (in `/src/components/ui/` or `/src/components/{feature}/`), add a Storybook story
- Story file: `ComponentName.stories.tsx` in the same directory as the component
- Include stories for different variants, states, and edge cases
- Page-specific components (`/src/pages/{page}/components/`) do NOT need stories

---

## Project Architecture

### Tech Stack
- **Frontend**: React 19 with TypeScript, Vite build tool
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **State Management**: Redux Toolkit with Redux Persist
- **UI Components**: Radix UI primitives (shadcn/ui style)
- **Routing**: React Router v7
- **Internationalization**: i18next
- **Icons**: Lucide React
- **Drag & Drop**: @dnd-kit
- **Forms**: React Hook Form + Zod
- **Animations**: Motion (framer-motion fork)
- **Toasts**: Sonner

### Key Patterns

**Routing** (`src/components/router/AppRouter.tsx`):
- Protected routes require authentication
- Public routes (Login, Register) for unauthenticated users

**State** (`src/store/`):
- Redux slices for global state
- RTK Query for API calls (`/src/services/`)

**Import Alias**:
- `@/` → `src/` directory

### Coding Workflow

- **Before finishing any code changes**, always run:
    1. `npm run lint` - Fix all errors (warnings are acceptable)
    2. `npm run build` - Ensure TypeScript compiles without errors
- **Do not** start the development server unless explicitly asked
- If lint or build fails, fix the issues before considering the task complete