# Sidebar Component

Generic, reusable sidebar component for navigation with support for collapsing, submenus, and animations.

## Features

- ✅ **Collapsible** - Toggles between expanded (230px) and collapsed (62px) widths with chevron button at bottom
- ✅ **Logo switching** - Different logos for expanded/collapsed states with smooth animation
- ✅ **Menu items** - Support for icons, links, actions, and badges
- ✅ **Submenus** - Accordion-style when expanded, dropdown when collapsed
- ✅ **Tooltips** - Shows full menu item names when collapsed
- ✅ **Animations** - Smooth transitions using motion library
- ✅ **Themeable** - Uses CSS variables for colors (supports dark mode)
- ✅ **Type-safe** - Full TypeScript support
- ✅ **Minimalist UI** - Clean design with border and themed colors

## Basic Usage

```tsx
import Sidebar from "@/components/sidebar/Sidebar";
import { exampleMenuItems } from "@/components/sidebar/exampleMenuItems";
import Logo from "@/assets/logo.svg?react";
import SmallLogo from "@/assets/logo-small.svg?react";

function App() {
  const handleNavigate = (path: string) => {
    // Handle navigation
    router.push(path);
  };

  const handleAction = (actionId: string) => {
    // Handle actions like "logout", "new-project", etc.
    console.log("Action:", actionId);
  };

  return (
    <Sidebar
      logo={{
        expanded: <Logo className="w-28" />,
        collapsed: <SmallLogo className="w-6 h-6" />,
      }}
      menuItems={exampleMenuItems}
      onNavigate={handleNavigate}
      onAction={handleAction}
    />
  );
}
```

## Props

### `SidebarProps`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `logo` | `SidebarLogo` | Yes | Logo configuration for expanded and collapsed states |
| `menuItems` | `SidebarMenuItems` | Yes | Menu items to display (top and bottom) |
| `onNavigate` | `(path: string) => void` | No | Callback when user clicks a menu item with a link |
| `onAction` | `(actionId: string) => void` | No | Callback when user clicks a menu item with an action |
| `className` | `string` | No | Additional CSS classes |
| `children` | `ReactNode` | No | Additional content to display at the bottom |

### `SidebarLogo`

```ts
interface SidebarLogo {
  expanded: ReactNode;  // Logo shown when sidebar is expanded
  collapsed: ReactNode; // Logo shown when sidebar is collapsed
}
```

### `SidebarMenuItem`

```ts
interface SidebarMenuItem {
  name: string;              // Display name
  icon: LucideIcon;          // Icon from lucide-react
  link?: string;             // Navigation path (use OR action, not both)
  action?: string;           // Action ID (use OR link, not both)
  subMenus?: SidebarSubmenu[]; // Optional submenu items
  className?: string;        // Custom spacing/styling
  badge?: number | string;   // Badge count/text
  variant?: "default" | "primary"; // Visual variant
}
```

### `SidebarSubmenu`

```ts
interface SidebarSubmenu {
  name: string;
  link: string;
  badge?: number | string;
}
```

## Creating Custom Menu Items

```tsx
import { LayoutDashboard, Settings, LogOut } from "lucide-react";
import type { SidebarMenuItems } from "@/components/sidebar/types";

export const myMenuItems: SidebarMenuItems = {
  top: [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      link: "/dashboard",
    },
    {
      name: "Projects",
      icon: FolderKanban,
      link: "/projects",
      subMenus: [
        { name: "All Projects", link: "/projects/all" },
        { name: "Active", link: "/projects/active", badge: 5 },
      ],
    },
  ],
  bottom: [
    {
      name: "Settings",
      icon: Settings,
      link: "/settings",
    },
    {
      name: "Logout",
      icon: LogOut,
      action: "logout",
      className: "mt-2",
    },
  ],
};
```

## Primary Button Variant

Use `variant: "primary"` to make a menu item stand out with primary colors:

```tsx
{
  name: "New Project",
  icon: Plus,
  action: "new-project",
  variant: "primary",
}
```

## Adding Custom Content at the Bottom

You can pass additional content via the `children` prop (displayed above the collapse button):

```tsx
<Sidebar
  logo={...}
  menuItems={...}
>
  <div className="mt-4 p-2 border-t border-border pt-2">
    <Text type="caption" className="text-muted-foreground text-center">
      v1.0.0
    </Text>
  </div>
</Sidebar>
```

Note: The collapse button (chevron) is automatically added at the very bottom of the sidebar.

## State Management

The sidebar uses internal `useState` for collapse/expand state. In the future, you can integrate Redux:

```tsx
// Future: Redux integration
const isOpen = useAppSelector(selectSidebarOpen);
const dispatch = useAppDispatch();

// Modify Sidebar component to accept isOpen and onToggle props
<Sidebar
  isOpen={isOpen}
  onToggle={() => dispatch(toggleSidebar())}
  {...otherProps}
/>
```

## Styling

The sidebar uses theme colors via CSS variables:
- `border-border` - Right border
- `bg-accent` - Hover and active states
- `text-foreground` - Text colors
- `text-muted-foreground` - Muted text
- `bg-primary` - Primary variant background
- `bg-destructive` - Badge background

All colors support dark mode automatically.

## Animations

All animations are created with the `motion` library:
- Width transition: 230px ↔ 62px (0.3s)
- Logo fade/scale when switching between expanded/collapsed (0.3s)
- Text fade/slide with blur effect (0.3s)
- Submenu accordion (0.2s)
- Collapse button: ChevronLeft ↔ ChevronRight (instant)

## Example Menu Items

The package includes example menu items for demonstration:

```tsx
import { exampleMenuItems } from "@/components/sidebar/exampleMenuItems";
```

Includes: Dashboard, Projects (with submenu), Team (with submenu), Analytics, Notifications (with badge), Settings, Help, Profile, Logout.
