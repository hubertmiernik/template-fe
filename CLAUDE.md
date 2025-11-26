# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` - Starts Vite development server with HMR
- **Build**: `npm run build` - Runs TypeScript compiler and Vite build
- **Lint**: `npm run lint` - Runs ESLint on the codebase
- **Preview**: `npm run preview` - Preview production build locally

## Project Architecture

### Tech Stack
- **Frontend**: React 19 with TypeScript, Vite build tool
- **Styling**: Tailwind CSS v4 with custom components
- **State Management**: Redux Toolkit with Redux Persist (sidebar state persisted, modal/calendar state ephemeral)
- **UI Components**: Radix UI primitives with custom styling
- **Routing**: React Router v7 with protected/public route structure
- **Internationalization**: i18next with browser language detection and localStorage persistence
- **Icons**: Lucide React icons + custom SVG assets
- **Drag & Drop**: @dnd-kit for sortable interactions
- **Forms**: React Hook Form with Yup/Zod validation

## shaden/ui Components
- Modern component library built on Radix UI primitives
- Components in `/src/components/ui/`
- Tailwind CSS v4 with CSS variables for theming
- Lucide React icons

### Key Architectural Patterns

**Route Structure** (`src/components/router/AppRouter.tsx`):
- Protected routes (Dashboard) require authentication
- Public routes (Login) available to unauthenticated users
- Automatic redirect handling for undefined routes
- Always use ui components from `/components/ui/` for consistent styling. If there is no suitable component, create one.
- Follow the usage guidelines for components from the design system. `/design-system/components`

**State Management** (`src/store.ts`):
- Redux store with slices
- Redux DevTools enabled in development

**Component Organization**:
- `/components/ui/` - Reusable UI components built on Radix primitives
- `/components/layout/` - Layout components (Sidebar, MobileLayout)
- `/pages/` - Top-level page components
- `/hooks/` - Custom React hooks including Redux hooks

**Internationalization**:
- Translation files in `/public/locales/{lang}/translations.json`
- Language detection via browser preference with localStorage fallback
- Configured for English (fallback) and Polish

**Import Aliases**:
- `@/` maps to `src/` directory for cleaner imports

**Text Component Usage**:
- **ALWAYS** use the `<Text>` component instead of raw HTML text elements (`<p>`, `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`)
- Import: `import { Text } from "@/components/ui/text"`
- Common patterns:
  - Section headers: `<Text type="body" weight="medium" as="h4" className="text-muted-foreground">Title</Text>`
  - Body text: `<Text type="body">Content</Text>` or `<Text type="body" className="text-muted-foreground">Muted text</Text>`
  - Large headings: `<Text type="heading" weight="bold" as="h1">Page Title</Text>`
  - Subtitles: `<Text type="subtitle" weight="semibold" as="h3">Section</Text>`
  - Small text/captions: `<Text type="caption" className="text-muted-foreground">Helper text</Text>`
  - Lead paragraphs: `<Text type="lead" className="text-muted-foreground">Introduction</Text>`
- Available types: `caption`, `body`, `lead`, `subtitle`, `title`, `heading`
- Available weights: `light`, `normal`, `medium`, `semibold`, `bold`
- The `as` prop determines the semantic HTML element rendered
- This ensures consistent typography across the entire project

### Key Dependencies
- **Motion**: Animation library for UI transitions
- **Sonner**: Toast notification system
- **React Responsive**: Responsive design utilities
- **Date-fns**: Date manipulation utilities

### Mobile-First Design
The application implements responsive design with dedicated mobile components and layouts. The sidebar transforms into a mobile menu, and certain interactions use drawer components on mobile devices.

### Coding Workflow Instructions
1. After finishing writing code:
    - **Do not** start the server

