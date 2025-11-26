# React Frontend Template

A production-ready React template for building modern web applications. Pre-configured with 35+ accessible UI components, state management, routing, forms, internationalization, and comprehensive Storybook documentation.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-161618?style=flat-square&logo=radix-ui&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.6-764ABC?style=flat-square&logo=redux&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-10-FF4785?style=flat-square&logo=storybook&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Features

- **35+ UI Components** - Built on Radix UI primitives with full accessibility support
- **Storybook Documentation** - Interactive component playground and documentation
- **State Management** - Redux Toolkit with Redux Persist for seamless state handling
- **Routing** - React Router v7 with protected/public route guards
- **Form Handling** - React Hook Form with Zod validation
- **Internationalization** - i18next with language detection (EN/PL ready)
- **Data Tables** - TanStack Table v8 with sorting, pagination, and selection
- **Drag & Drop** - @dnd-kit for sortable lists and interactions
- **Dashboard Grids** - GridStack for customizable, resizable layouts
- **Theming** - Dark/Light mode support via CSS variables
- **Mobile-First** - Responsive design with dedicated mobile components
- **Type Safety** - Full TypeScript support throughout

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| **Core** | React 19, TypeScript 5.9, Vite 7 |
| **Styling** | Tailwind CSS v4, CSS Variables, tailwind-merge |
| **State** | Redux Toolkit, Redux Persist |
| **Routing** | React Router v7 |
| **Forms** | React Hook Form, Zod |
| **UI Components** | Radix UI, Lucide Icons |
| **Tables** | TanStack Table v8 |
| **Animations** | Motion (framer-motion fork) |
| **Drag & Drop** | @dnd-kit |
| **Dashboards** | GridStack |
| **Toasts** | Sonner |
| **Dates** | date-fns, react-day-picker |
| **Testing** | Vitest, Playwright |
| **Documentation** | Storybook 10 |

---

## Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd template-fe

# Install dependencies
npm install

# Start development server
npm run dev

# Open Storybook (component documentation)
npm run storybook

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── components/
│   ├── ui/           # 35+ reusable UI components (Button, Input, Dialog, etc.)
│   ├── forms/        # Form components with React Hook Form integration
│   ├── layout/       # Layout components (Header, Sidebar)
│   ├── sidebar/      # Sidebar navigation logic
│   └── router/       # Route configuration and guards
├── pages/            # Page components
├── hooks/            # Custom React hooks
├── store/            # Redux store and slices
├── utils/            # Utility functions
├── services/         # API services
├── assets/           # Static assets (images, icons)
├── lib/              # Third-party library configs
├── i18n.ts           # Internationalization config
├── index.css         # Global styles and Tailwind config
└── main.tsx          # Application entry point

public/
└── locales/          # Translation files (en, pl)

docs/
└── PROJECT_DOCUMENTATION.md  # Detailed component documentation
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production (TypeScript + Vite) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run storybook` | Start Storybook dev server (port 6006) |
| `npm run build-storybook` | Build static Storybook |

---

## Component Library

All components are built on Radix UI primitives ensuring accessibility, keyboard navigation, and ARIA support out of the box.

### Typography
- `Text` - Unified typography component (always use instead of raw HTML)

### Buttons & Actions
- `Button` - Primary action button with variants
- `Toggle` - Toggle button for on/off states
- `Badge` - Status labels and counters

### Forms
- `Input` / `InputForm` - Text inputs with validation
- `Textarea` / `TextareaForm` - Multi-line inputs
- `Select` / `SelectForm` - Dropdown selection
- `Checkbox` / `CheckboxForm` - Boolean inputs
- `Switch` / `SwitchForm` - Toggle switches
- `Combobox` / `ComboboxForm` - Searchable dropdowns
- `Calendar` - Date picker
- `Slider` - Range selection
- `Label` - Accessible form labels

### Feedback & Overlays
- `Alert` - Inline messages
- `Dialog` - Modal dialogs
- `Drawer` - Mobile-friendly bottom sheets
- `AlertDialog` - Confirmation dialogs
- `Sheet` - Side panels
- `Popover` - Floating content
- `Tooltip` - Hover hints
- `Toast` (Sonner) - Notifications
- `Skeleton` - Loading placeholders

### Navigation
- `Breadcrumb` - Path navigation
- `Tabs` - Tab navigation
- `DropdownMenu` - Context menus
- `NavigationMenu` - Main navigation
- `Command` - Command palette (Cmd+K)
- `Pagination` - Page navigation
- `ContextMenu` - Right-click menus

### Data Display
- `Card` - Content containers
- `Table` - Basic tables
- `DataTable` - Advanced tables with sorting, pagination, selection
- `ScrollArea` - Styled scroll containers

### Advanced
- `SortableList` - Drag & drop reorderable lists
- `GridStackTiles` - Customizable dashboard grids

---

## Documentation

For detailed component documentation, usage examples, and best practices, see:

- **[Project Documentation](./docs/PROJECT_DOCUMENTATION.md)** - Comprehensive guide with code examples
- **Storybook** - Run `npm run storybook` for interactive component playground

---

## Import Aliases

The project uses path aliases for cleaner imports:

```tsx
// Instead of
import { Button } from '../../../components/ui/button'

// Use
import { Button } from '@/components/ui/button'
```

---

## Key Patterns

### Always use Text component
```tsx
// Bad
<p>Hello</p>
<h1>Title</h1>

// Good
<Text type="body">Hello</Text>
<Text type="heading" as="h1">Title</Text>
```

### Use Form components with React Hook Form
```tsx
<InputForm
  name="email"
  control={control}
  rules={{ required: 'Email is required' }}
  label="Email"
  type="email"
/>
```

### Typed Redux hooks
```tsx
import { useAppDispatch, useAppSelector } from '@/hooks'
```

---

## License

This template is **MIT licensed**.

Dependencies use permissive licenses (MIT, Apache-2.0, ISC) - all commercially friendly and compatible with MIT.

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
