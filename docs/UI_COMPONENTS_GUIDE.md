# UI Components Guide

A comprehensive map of UI components available in this project. Always check this guide BEFORE creating a new component.

## Quick Decision Tree

```
You need...
│
├─ Text? → <Text>
├─ Button? → <Button>
├─ Form? → Components from /components/forms/
├─ Modal? → <Dialog>
├─ Action confirmation? → <AlertDialog>
├─ Side panel? → <Drawer> (mobile) or <Sheet> (desktop)
├─ Data table? → <DataTable>
├─ Simple table? → <Table>
├─ Drag & drop list? → <SortableList>
├─ Notification? → Sonner (toast)
└─ Something else? → Check categories below
```

## Storybook

Every component has interactive stories

---

## Component Categories

### Typography

| Component | When to use | Import |
|-----------|-------------|--------|
| `Text` | **ALWAYS** instead of `<p>`, `<h1>`, `<h2>`, etc. | `@/components/ui/text` |

**Text usage example:**
```tsx
<Text type="heading" weight="bold" as="h1">Page Title</Text>
<Text type="body" className="text-muted-foreground">Description</Text>
<Text type="caption">Small text</Text>
```

**Available types:** `caption`, `body`, `lead`, `subtitle`, `title`, `heading`
**Available weights:** `light`, `normal`, `medium`, `semibold`, `bold`

---

### Buttons & Actions

| Component | When to use | Import |
|-----------|-------------|--------|
| `Button` | User actions, form submit | `@/components/ui/button` |
| `Toggle` | On/off toggle (visual, without form) | `@/components/ui/toggle` |

**Button variants:** `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
**Button sizes:** `default`, `sm`, `lg`, `icon`, `icon-sm`, `icon-lg`

---

### Form Fields (with React Hook Form)

Use these components in forms with `react-hook-form`.

| Component | When to use | Import |
|-----------|-------------|--------|
| `InputForm` | Text fields, email, password, numbers | `@/components/forms` |
| `TextareaForm` | Long text, descriptions, comments | `@/components/forms` |
| `SelectForm` | Single option selection from list | `@/components/forms` |
| `CheckboxForm` | Multiple selection, agreements, consents | `@/components/forms` |
| `SwitchForm` | Settings toggle (on/off) | `@/components/forms` |
| `ComboboxForm` | Select with search/autocomplete | `@/components/forms` |

**Batch import:**
```tsx
import { InputForm, TextareaForm, SelectForm, CheckboxForm, SwitchForm, ComboboxForm } from "@/components/forms";
```

---

### Raw Form Fields (without React Hook Form)

Use when you need a form field WITHOUT `react-hook-form` integration.

| Component | When to use | Import |
|-----------|-------------|--------|
| `Input` | Standalone input | `@/components/ui/input` |
| `Textarea` | Standalone textarea | `@/components/ui/textarea` |
| `Select` | Standalone select (Radix) | `@/components/ui/select` |
| `Checkbox` | Standalone checkbox | `@/components/ui/checkbox` |
| `Switch` | Standalone switch/toggle | `@/components/ui/switch` |
| `Slider` | Value range slider | `@/components/ui/slider` |
| `Label` | Form field label | `@/components/ui/label` |

---

### Containers

| Component | When to use | Import |
|-----------|-------------|--------|
| `Card` | Grouping related content in a box | `@/components/ui/card` |
| `Alert` | Informational messages, warnings | `@/components/ui/alert` |

**Card subcomponents:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`

**Alert variants:** `default`, `destructive`

---

### Modals & Overlays

| Component | When to use | Import |
|-----------|-------------|--------|
| `Dialog` | Modal with any content | `@/components/ui/dialog` |
| `AlertDialog` | Destructive action confirmation | `@/components/ui/alert-dialog` |
| `Drawer` | Side panel on mobile | `@/components/ui/drawer` |
| `Sheet` | Side panel on desktop | `@/components/ui/sheet` |
| `Popover` | Small popup near element (e.g., datepicker) | `@/components/ui/popover` |
| `Tooltip` | Hint on hover | `@/components/ui/tooltip` |

**Dialog subcomponents:** `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose`

---

### Navigation

| Component | When to use | Import |
|-----------|-------------|--------|
| `Tabs` | Switching between views/sections | `@/components/ui/tabs` |
| `Breadcrumb` | Navigation path (where am I) | `@/components/ui/breadcrumb` |
| `NavigationMenu` | Main navigation menu | `@/components/ui/navigation-menu` |
| `DropdownMenu` | Dropdown menu (actions) | `@/components/ui/dropdown-menu` |
| `ContextMenu` | Context menu (right click) | `@/components/ui/context-menu` |

**Tabs subcomponents:** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`

---

### Data Display

| Component | When to use | Import |
|-----------|-------------|--------|
| `Table` | Simple table without functionality | `@/components/ui/table` |
| `DataTable` | Table with sorting, pagination, selection | `@/components/ui/data-table` |
| `SortableList` | Drag & drop list | `@/components/ui/sortable-list` |
| `Pagination` | Results pagination | `@/components/ui/pagination` |
| `Badge` | Labels, tags, statuses | `@/components/ui/badge` |
| `Skeleton` | Loading placeholder | `@/components/ui/skeleton` |

**Table subcomponents:** `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableFooter`

**DataTable features:** pagination, sorting, row selection, expandable rows, empty/loading states

**SortableList strategies:** `vertical`, `horizontal`, `grid`

---

### Advanced

| Component | When to use | Import |
|-----------|-------------|--------|
| `Calendar` | Date picker | `@/components/ui/calendar` |
| `Command` | Command palette / search | `@/components/ui/command` |
| `Combobox` | Autocomplete without form | `@/components/ui/combobox` |
| `ScrollArea` | Custom scrollbar | `@/components/ui/scroll-area` |
| `GridStackTiles` | Resizable/draggable grid tiles | `@/components/ui/gridstack-tiles` |

---

### Feedback

| Component | When to use | Import |
|-----------|-------------|--------|
| `Sonner` (toast) | Success/error notifications | `sonner` |

**Toast usage:**
```tsx
import { toast } from "sonner";

toast.success("Saved successfully");
toast.error("An error occurred");
toast.info("Information");
```

---

## Mapping: What You See on Screen → Which Component to Use

| On screenshot/mockup | Use this component |
|----------------------|-------------------|
| Button (any style) | `<Button variant="...">` |
| Text field | `<InputForm>` (with RHF) or `<Input>` |
| Multiline field | `<TextareaForm>` or `<Textarea>` |
| Dropdown/Select | `<SelectForm>` or `<Select>` |
| Checkbox | `<CheckboxForm>` or `<Checkbox>` |
| Toggle/Switch | `<SwitchForm>` or `<Switch>` |
| Modal/Popup | `<Dialog>` |
| "Are you sure?" confirmation | `<AlertDialog>` |
| Side panel | `<Drawer>` (mobile) / `<Sheet>` (desktop) |
| Data table | `<DataTable>` |
| Simple table | `<Table>` |
| Draggable list | `<SortableList>` |
| Cards/Boxes with content | `<Card>` |
| Alert/Banner | `<Alert>` |
| Tag/Label | `<Badge>` |
| Dropdown menu | `<DropdownMenu>` |
| Tabs | `<Tabs>` |
| Breadcrumb | `<Breadcrumb>` |
| Tooltip | `<Tooltip>` |
| Loading placeholder | `<Skeleton>` |
| Toast notification | `toast()` from Sonner |
| Date picker | `<Calendar>` + `<Popover>` |

---

## Styling - CSS Variables

Use CSS variables instead of hardcoded colors:

| Variable | Usage |
|----------|-------|
| `text-foreground` | Main text color |
| `text-muted-foreground` | Secondary/gray text |
| `bg-background` | Page background |
| `bg-card` | Card background |
| `bg-muted` | Muted background |
| `border-border` | Border color |
| `bg-primary` / `text-primary` | Primary color (accent) |
| `bg-destructive` / `text-destructive` | Error/delete color |

**Example:**
```tsx
<div className="bg-card border border-border rounded-lg p-4">
  <Text type="title" className="text-foreground">Title</Text>
  <Text type="body" className="text-muted-foreground">Description</Text>
</div>
```
