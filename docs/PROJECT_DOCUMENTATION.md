# Project Documentation - Raidoo FE

## Table of Contents
1. [Introduction](#introduction)
2. [Technologies and Stack](#technologies-and-stack)
3. [Project Structure](#project-structure)
4. [UI Components](#ui-components)
5. [Layout Components](#layout-components)
6. [Custom Hooks](#custom-hooks)
7. [State Management](#state-management)
8. [Routing](#routing)
9. [Mapping: Components → Business Cases](#mapping-components--business-cases)
10. [Patterns and Best Practices](#patterns-and-best-practices)

---

## Introduction

This is the project documentation for the Raidoo Frontend application. The project is built using modern web technologies with emphasis on type safety, accessibility, and developer experience.

### Documentation Purpose
This documentation helps developers:
- Understand available components and when to use them
- Match appropriate components to business requirements
- Maintain consistency throughout the application
- Quickly find the right solution for specific problems

---

## Technologies and Stack

### Core Technologies
- **Language**: TypeScript 5.9
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit + Redux Persist
- **Routing**: React Router v7
- **Forms**: React Hook Form
- **Validation**: Zod
- **Internationalization**: i18next

### Key Libraries
- **UI Primitives**: Radix UI (accessibility out-of-the-box)
- **Animations**: Motion (framer-motion fork)
- **Icons**: Lucide React + custom SVG
- **Tables**: TanStack Table v8
- **Drag & Drop**: @dnd-kit
- **Dashboard Grid**: GridStack
- **Toasts**: Sonner
- **Dates**: date-fns

### Versioning
Check `package.json` for exact dependency versions.

---

## Project Structure

```
raidoo-fe/
├── src/
│   ├── components/
│   │   ├── ui/              # 38+ reusable UI components
│   │   ├── forms/           # Form components (RHF integration)
│   │   ├── layout/          # Layout (Header, Sidebar)
│   │   ├── sidebar/         # Sidebar logic and structure
│   │   └── router/          # Routing configuration
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── store/               # Redux store and slices
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript types
│   └── i18n.ts              # i18n configuration
├── public/
│   └── locales/             # Translation files (en, pl)
└── docs/                    # Project documentation
```

### Import Aliases
- `@/` → maps to `src/`
- Example: `import { Button } from "@/components/ui/button"`

---

## UI Components

The application has 38+ UI components built on Radix UI primitives. Each component is:
- **Accessible** - ARIA attributes, keyboard navigation
- **Styled** - Tailwind CSS with CSS variables for theming
- **Type-safe** - Full TypeScript support
- **Responsive** - Mobile-first design

### Component Organization

Components are grouped into the following categories:
1. **Typography** - Text
2. **Buttons & Actions** - Button, Toggle, Badge
3. **Forms** - Input, Select, Checkbox, Switch, Calendar, etc.
4. **Feedback & Overlays** - Alert, Dialog, Drawer, Toast, Skeleton
5. **Navigation** - Breadcrumb, Tabs, DropdownMenu, Command
6. **Data Display** - Card, DataTable, Table, ScrollArea
7. **Advanced** - SortableList, GridStackTiles, Globe

---

## 1. TYPOGRAPHY

### Text Component

**Location**: `src/components/ui/text.tsx`

**Purpose**: Text component ensuring consistent typography throughout the application.

**⚠️ IMPORTANT**: ALWAYS use the `<Text>` component instead of raw HTML elements (`<p>`, `<h1>`, `<h2>`, etc.)

**Props**:
```typescript
type: "caption" | "body" | "lead" | "subtitle" | "title" | "heading"
weight: "light" | "normal" | "medium" | "semibold" | "bold"
italic: boolean
as: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "div"
className: string
```

**Usage Examples**:

```tsx
import { Text } from "@/components/ui/text";

// Section heading
<Text type="heading" weight="bold" as="h1">
  Welcome to the application
</Text>

// Subtitle
<Text type="subtitle" weight="semibold" as="h3">
  Admin Panel
</Text>

// Regular text
<Text type="body">
  This is regular paragraph text.
</Text>

// Muted helper text
<Text type="caption" className="text-muted-foreground">
  Helper text or description
</Text>

// Lead paragraph (larger intro text)
<Text type="lead" className="text-muted-foreground">
  Introduction text for a section
</Text>
```

**When to use**:
- ✅ Always for displaying text
- ✅ Page and section headers
- ✅ Paragraphs and descriptions
- ✅ Labels and captions
- ❌ Never use raw HTML for text

---

## 2. BUTTONS & ACTIONS

### Button

**Location**: `src/components/ui/button.tsx`

**Purpose**: Interactive button with multiple style variants.

**Props**:
```typescript
variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
size: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"
asChild: boolean  // Renders as child using Slot
disabled: boolean
```

**Usage Examples**:

```tsx
import { Button } from "@/components/ui/button";

// Primary action button
<Button variant="default" size="default">
  Save Changes
</Button>

// Destructive button (delete, cancel)
<Button variant="destructive">
  Delete Account
</Button>

// Outline button (less prominent)
<Button variant="outline" size="sm">
  Cancel
</Button>

// Icon button
<Button size="icon" variant="ghost">
  <Settings className="h-4 w-4" />
</Button>

// Button as link (using asChild)
<Button asChild variant="link">
  <a href="/profile">My Profile</a>
</Button>
```

**When to use**:
- ✅ Primary user actions (save, submit, create)
- ✅ Destructive actions (delete, cancel, reject)
- ✅ Navigation (with asChild + Link)
- ✅ Icon buttons (toolbar, contextual actions)

---

### Toggle

**Location**: `src/components/ui/toggle.tsx`

**Purpose**: Toggle button for on/off states (e.g., bold in text editor).

**Props**:
```typescript
variant: "default" | "outline"
size: "default" | "sm" | "lg"
pressed: boolean
onPressedChange: (pressed: boolean) => void
```

**Usage Example**:

```tsx
import { Toggle } from "@/components/ui/toggle";
import { Bold } from "lucide-react";

const [isBold, setIsBold] = useState(false);

<Toggle
  pressed={isBold}
  onPressedChange={setIsBold}
  aria-label="Toggle bold"
>
  <Bold className="h-4 w-4" />
</Toggle>
```

**When to use**:
- ✅ Text editors (bold, italic, underline)
- ✅ View toggles (list vs grid)
- ✅ Filters (active/inactive)

---

### Badge

**Location**: `src/components/ui/badge.tsx`

**Purpose**: Small label for displaying statuses, counts, categories.

**Props**:
```typescript
variant: "default" | "secondary" | "destructive" | "outline"
```

**Usage Example**:

```tsx
import { Badge } from "@/components/ui/badge";

// Status
<Badge variant="default">Active</Badge>
<Badge variant="destructive">Blocked</Badge>

// Counter
<Badge variant="secondary">5 new</Badge>

// Category
<Badge variant="outline">React</Badge>
```

**When to use**:
- ✅ Status indicators (active, inactive, in progress)
- ✅ Counters (unread messages)
- ✅ Tags and categories
- ✅ User roles (admin, user, moderator)

---

## 3. FORMS

### 3.1 Base Components

#### Input

**Location**: `src/components/ui/input.tsx`

**Purpose**: Basic text input field.

**Props**:
```typescript
type: "text" | "email" | "password" | "number" | "tel" | etc.
error: boolean  // Shows red border
showPasswordToggle: boolean  // For type="password"
disabled: boolean
placeholder: string
```

**Usage Example**:

```tsx
import { Input } from "@/components/ui/input";

<Input
  type="email"
  placeholder="john.doe@example.com"
  error={!!errors.email}
/>

// Input with password toggle
<Input
  type="password"
  showPasswordToggle
  placeholder="Your password"
/>
```

**When to use**:
- ✅ Simple form fields (without React Hook Form)
- ✅ Quick prototypes
- ❌ For forms with validation → use **InputForm**

---

#### Textarea

**Location**: `src/components/ui/textarea.tsx`

**Purpose**: Multi-line text input field.

**Props**:
```typescript
rows: number
placeholder: string
disabled: boolean
```

**Usage Example**:

```tsx
import { Textarea } from "@/components/ui/textarea";

<Textarea
  rows={4}
  placeholder="Enter your message..."
/>
```

**When to use**:
- ✅ Comments
- ✅ Product descriptions
- ✅ Messages (contact, feedback)

---

#### Select

**Location**: `src/components/ui/select.tsx`

**Purpose**: Dropdown for selecting one option.

**Components**:
- `Select` - container
- `SelectTrigger` - button that opens dropdown
- `SelectValue` - displayed value
- `SelectContent` - options list
- `SelectItem` - single option
- `SelectGroup` / `SelectLabel` - grouping
- `SelectSeparator` - separator

**Usage Example**:

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

<Select onValueChange={(value) => console.log(value)}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select country" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="pl">Poland</SelectItem>
    <SelectItem value="de">Germany</SelectItem>
    <SelectItem value="fr">France</SelectItem>
  </SelectContent>
</Select>

// With grouping
<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>Vegetables</SelectLabel>
      <SelectItem value="carrot">Carrot</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

**When to use**:
- ✅ Selection from predefined list
- ✅ Filters and sorting
- ✅ User settings

---

#### Checkbox

**Location**: `src/components/ui/checkbox.tsx`

**Purpose**: Boolean input with indeterminate state support.

**Props**:
```typescript
checked: boolean | "indeterminate"
onCheckedChange: (checked: boolean) => void
disabled: boolean
```

**Usage Example**:

```tsx
import { Checkbox } from "@/components/ui/checkbox";

const [accepted, setAccepted] = useState(false);

<div className="flex items-center space-x-2">
  <Checkbox
    id="terms"
    checked={accepted}
    onCheckedChange={setAccepted}
  />
  <label htmlFor="terms">
    I accept the terms and conditions
  </label>
</div>
```

**When to use**:
- ✅ Terms acceptance
- ✅ Multiple selection (task lists)
- ✅ On/off options in settings

---

#### Switch

**Location**: `src/components/ui/switch.tsx`

**Purpose**: Toggle switch for on/off (more visual than Checkbox).

**Props**:
```typescript
checked: boolean
onCheckedChange: (checked: boolean) => void
disabled: boolean
```

**Usage Example**:

```tsx
import { Switch } from "@/components/ui/switch";

const [notifications, setNotifications] = useState(true);

<div className="flex items-center space-x-2">
  <Switch
    id="notifications"
    checked={notifications}
    onCheckedChange={setNotifications}
  />
  <Label htmlFor="notifications">Email notifications</Label>
</div>
```

**When to use**:
- ✅ User settings (enable/disable)
- ✅ Mode switching (light/dark)
- ❌ Terms acceptance → better use **Checkbox**

---

#### Combobox

**Location**: `src/components/ui/combobox.tsx`

**Purpose**: Dropdown with search (autocomplete).

**Props**:
```typescript
options: { value: string; label: string }[]
value: string
onValueChange: (value: string) => void
placeholder: string
emptyText: string
searchPlaceholder: string
```

**Usage Example**:

```tsx
import { Combobox } from "@/components/ui/combobox";

const countries = [
  { value: "pl", label: "Poland" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
];

<Combobox
  options={countries}
  value={selectedCountry}
  onValueChange={setSelectedCountry}
  placeholder="Select country"
  searchPlaceholder="Search country..."
  emptyText="Not found"
/>
```

**When to use**:
- ✅ Long option lists (> 10 items)
- ✅ Country, city selection
- ✅ Tag/category autocomplete

---

#### Calendar

**Location**: `src/components/ui/calendar.tsx`

**Purpose**: Date picker calendar.

**Props**:
```typescript
mode: "single" | "multiple" | "range"
selected: Date | Date[] | DateRange
onSelect: (date) => void
disabled: (date: Date) => boolean
```

**Usage Example**:

```tsx
import { Calendar } from "@/components/ui/calendar";

const [date, setDate] = useState<Date | undefined>();

<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  disabled={(date) => date < new Date()}  // Block past dates
/>
```

**When to use**:
- ✅ Date of birth selection
- ✅ Reservations, schedules
- ✅ Date filters

---

#### Slider

**Location**: `src/components/ui/slider.tsx`

**Purpose**: Slider for selecting value from range.

**Props**:
```typescript
min: number
max: number
step: number
value: number[]
onValueChange: (value: number[]) => void
```

**Usage Example**:

```tsx
import { Slider } from "@/components/ui/slider";

const [volume, setVolume] = useState([50]);

<div>
  <Label>Volume: {volume[0]}%</Label>
  <Slider
    min={0}
    max={100}
    step={1}
    value={volume}
    onValueChange={setVolume}
  />
</div>
```

**When to use**:
- ✅ Range selection (price, age)
- ✅ Settings (volume, brightness)
- ✅ Numeric filters

---

#### Label

**Location**: `src/components/ui/label.tsx`

**Purpose**: Label for form fields (accessibility).

**Usage Example**:

```tsx
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

<div>
  <Label htmlFor="email">Email address</Label>
  <Input id="email" type="email" />
</div>
```

**When to use**:
- ✅ Always with form fields (accessibility)

---

### 3.2 React Hook Form Components (Validation Integration)

All form components have React Hook Form integrated versions that automatically handle:
- ✅ Validation
- ✅ Error display
- ✅ Labels and helper text
- ✅ "Optional" indicator
- ✅ Error animations

**Location**: `src/components/forms/`

---

#### InputForm

**Location**: `src/components/forms/InputForm.tsx`

**Props**:
```typescript
name: string  // Field name in form
control: Control  // from useForm()
rules: ValidationRules  // Validation rules
label: string
helperText: string
optional: boolean  // Shows "(optional)"
type: "text" | "email" | "password" | etc.
showPasswordToggle: boolean
```

**Usage Example**:

```tsx
import { useForm } from "react-hook-form";
import { InputForm } from "@/components/forms/InputForm";

const { control, handleSubmit } = useForm({
  defaultValues: {
    email: "",
    password: "",
  },
});

const onSubmit = (data) => {
  console.log(data);
};

<form onSubmit={handleSubmit(onSubmit)}>
  <InputForm
    name="email"
    control={control}
    rules={{
      required: "Email is required",
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "Invalid email address",
      },
    }}
    label="Email Address"
    type="email"
    helperText="Enter your email"
  />

  <InputForm
    name="password"
    control={control}
    rules={{
      required: "Password is required",
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    }}
    label="Password"
    type="password"
    showPasswordToggle
  />

  <Button type="submit">Sign In</Button>
</form>
```

**When to use**:
- ✅ **ALWAYS** in forms with validation
- ✅ Login, registration forms
- ✅ User settings
- ✅ Contact forms

---

#### TextareaForm

**Usage Example**:

```tsx
<TextareaForm
  name="description"
  control={control}
  rules={{ maxLength: { value: 500, message: "Max 500 characters" } }}
  label="Description"
  helperText="Short product description"
  optional
/>
```

---

#### SelectForm

**Usage Example**:

```tsx
<SelectForm
  name="country"
  control={control}
  rules={{ required: "Select country" }}
  label="Country"
  options={[
    { value: "pl", label: "Poland" },
    { value: "de", label: "Germany" },
  ]}
/>
```

---

#### CheckboxForm

**Usage Example**:

```tsx
<CheckboxForm
  name="terms"
  control={control}
  rules={{ required: "You must accept the terms" }}
  label="I accept the terms and privacy policy"
/>
```

---

#### SwitchForm

**Usage Example**:

```tsx
<SwitchForm
  name="notifications"
  control={control}
  label="Email notifications"
  helperText="Receive notifications about new messages"
/>
```

---

#### ComboboxForm

**Usage Example**:

```tsx
<ComboboxForm
  name="city"
  control={control}
  rules={{ required: "Select city" }}
  label="City"
  options={cities}
  searchPlaceholder="Search city..."
/>
```

---

## 4. FEEDBACK & OVERLAYS

### Alert

**Location**: `src/components/ui/alert.tsx`

**Purpose**: Inline message (info, warning, error).

**Props**:
```typescript
variant: "default" | "destructive"
```

**Components**:
- `Alert` - container
- `AlertTitle` - title
- `AlertDescription` - description

**Usage Example**:

```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    There was a problem saving your data.
  </AlertDescription>
</Alert>
```

**When to use**:
- ✅ Page messages (persistent)
- ✅ Warnings (form validation)
- ✅ Contextual information

---

### Dialog

**Location**: `src/components/ui/dialog.tsx`

**Purpose**: Modal dialog (desktop-first).

**Components**:
- `Dialog` - container
- `DialogTrigger` - trigger button
- `DialogContent` - modal content
- `DialogHeader` / `DialogFooter` - sections
- `DialogTitle` / `DialogDescription` - header and description

**Props (DialogContent)**:
```typescript
showCloseButton: boolean  // default: true
```

**Usage Example**:

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**When to use**:
- ✅ Forms in modal (add user)
- ✅ Record details
- ✅ Confirmations with additional options
- 📱 On mobile → consider **Drawer**

---

### Drawer

**Location**: `src/components/ui/drawer.tsx`

**Purpose**: Bottom drawer (mobile-friendly).

**Components**:
- `Drawer` - container
- `DrawerTrigger` - trigger
- `DrawerContent` - content
- `DrawerHeader` / `DrawerFooter` - sections
- `DrawerTitle` / `DrawerDescription` - header

**Usage Example**:

```tsx
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

<Drawer>
  <DrawerTrigger asChild>
    <Button>Open Drawer</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Settings</DrawerTitle>
      <DrawerDescription>
        Customize your preferences
      </DrawerDescription>
    </DrawerHeader>
    <div className="p-4">
      {/* Content */}
    </div>
    <DrawerFooter>
      <Button>Save</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
```

**When to use**:
- ✅ **Mobile-first** modals
- ✅ Filters, sorting options (mobile)
- ✅ Forms on mobile
- 💡 Consider responsive approach: Dialog on desktop, Drawer on mobile

---

### AlertDialog

**Location**: `src/components/ui/alert-dialog.tsx`

**Purpose**: Modal for action confirmation (especially destructive).

**Usage Example**:

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action will permanently delete your account.
        This operation cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={deleteAccount}>
        Yes, delete account
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

**When to use**:
- ✅ **ALWAYS** for confirming destructive actions
- ✅ Deleting data
- ✅ Irreversible operations
- ✅ Logout, password change

---

### Sheet

**Location**: `src/components/ui/sheet.tsx`

**Purpose**: Side panel.

**Props**:
```typescript
side: "left" | "right" | "top" | "bottom"
```

**Usage Example**:

```tsx
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

<Sheet>
  <SheetTrigger asChild>
    <Button>Settings</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Settings</SheetTitle>
      <SheetDescription>
        Customize your preferences
      </SheetDescription>
    </SheetHeader>
    {/* Content */}
  </SheetContent>
</Sheet>
```

**When to use**:
- ✅ Settings panels
- ✅ Filters (e-commerce)
- ✅ Navigation drawer (mobile menu)
- ✅ Record details (sidebar)

---

### Popover

**Location**: `src/components/ui/popover.tsx`

**Purpose**: Floating content container (tooltip++).

**Usage Example**:

```tsx
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open popover</Button>
  </PopoverTrigger>
  <PopoverContent>
    <div className="space-y-2">
      <h4 className="font-medium">Information</h4>
      <p className="text-sm text-muted-foreground">
        Additional information...
      </p>
    </div>
  </PopoverContent>
</Popover>
```

**When to use**:
- ✅ Datepicker (Calendar in Popover)
- ✅ Color picker
- ✅ Additional options (less important than DropdownMenu)
- ✅ Contextual information

---

### Tooltip

**Location**: `src/components/ui/tooltip.tsx`

**Purpose**: Simple hover tooltip.

**Usage Example**:

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button size="icon" variant="ghost">
        <Info className="h-4 w-4" />
      </Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>This is a tooltip</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

**When to use**:
- ✅ Icons without labels
- ✅ Keyboard shortcuts
- ✅ Short explanations (< 1 sentence)

---

### Toast (Sonner)

**Location**: `src/components/ui/sonner.tsx`

**Purpose**: Temporary notifications (success, error, info).

**Usage Example**:

```tsx
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// Success
<Button onClick={() => toast.success("Saved successfully!")}>
  Save
</Button>

// Error
<Button onClick={() => toast.error("An error occurred")}>
  Error
</Button>

// Info
<Button onClick={() => toast.info("New message")}>
  Info
</Button>

// With action
<Button onClick={() =>
  toast("File deleted", {
    action: {
      label: "Undo",
      onClick: () => console.log("Undone"),
    },
  })
}>
  Delete
</Button>
```

**When to use**:
- ✅ **ALWAYS** for action confirmation (saved, deleted)
- ✅ API errors (network)
- ✅ Real-time notifications
- ❌ Messages requiring acceptance → use **Alert** or **AlertDialog**

---

### Skeleton

**Location**: `src/components/ui/skeleton.tsx`

**Purpose**: Loading placeholder.

**Usage Example**:

```tsx
import { Skeleton } from "@/components/ui/skeleton";

// Loading state
{isLoading ? (
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
    <Skeleton className="h-12 w-full" />
  </div>
) : (
  <div>{/* Actual content */}</div>
)}
```

**When to use**:
- ✅ Loading data from API
- ✅ Lazy loading images
- ✅ Progressive rendering

---

## 5. NAVIGATION

### Breadcrumb

**Location**: `src/components/ui/breadcrumb.tsx`

**Purpose**: Breadcrumb navigation (path).

**Usage Example**:

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/products">Products</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Laptop</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

**When to use**:
- ✅ Hierarchical navigation
- ✅ E-commerce (categories → subcategories → product)
- ✅ Dashboards with multiple levels

---

### Tabs

**Location**: `src/components/ui/tabs.tsx`

**Purpose**: Tab navigation (content switching).

**Usage Example**:

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    {/* Account tab content */}
  </TabsContent>
  <TabsContent value="password">
    {/* Password tab content */}
  </TabsContent>
  <TabsContent value="billing">
    {/* Billing tab content */}
  </TabsContent>
</Tabs>
```

**When to use**:
- ✅ Organizing content into sections
- ✅ User settings (profile, security, notifications)
- ✅ Dashboards with different views
- ✅ Product details (description, specifications, reviews)

---

### DropdownMenu

**Location**: `src/components/ui/dropdown-menu.tsx`

**Purpose**: Context menu / dropdown.

**Usage Example**:

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon">
      <User className="h-4 w-4" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Logout</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**When to use**:
- ✅ User menu (profile, settings, logout)
- ✅ Contextual actions (edit, delete, share)
- ✅ More options (three-dots menu)

---

### Command

**Location**: `src/components/ui/command.tsx`

**Purpose**: Command palette / global search (Cmd+K style).

**Usage Example**:

```tsx
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const [open, setOpen] = useState(false);

// Ctrl+K to open
useEffect(() => {
  const down = (e: KeyboardEvent) => {
    if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      setOpen((open) => !open);
    }
  };
  document.addEventListener("keydown", down);
  return () => document.removeEventListener("keydown", down);
}, []);

<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem onSelect={() => navigate("/dashboard")}>
        Dashboard
      </CommandItem>
      <CommandItem onSelect={() => navigate("/settings")}>
        Settings
      </CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>
```

**When to use**:
- ✅ Global search (Cmd+K)
- ✅ Quick actions
- ✅ Navigation shortcuts

---

### Pagination

**Location**: `src/components/ui/pagination.tsx`

**Purpose**: Pagination for lists and tables.

**Usage Example**:

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```

**When to use**:
- ✅ Long lists (products, users)
- ✅ Search results
- ✅ Transaction history

---

## 6. DATA DISPLAY

### Card

**Location**: `src/components/ui/card.tsx`

**Purpose**: Container for grouped content.

**Components**:
- `Card` - main container
- `CardHeader` - header
- `CardTitle` / `CardDescription` - title and description
- `CardContent` - main content
- `CardFooter` - footer (actions)

**Usage Example**:

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

<Card>
  <CardHeader>
    <CardTitle>Sales Statistics</CardTitle>
    <CardDescription>
      Summary for the last month
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-3xl font-bold">1,234</p>
    <p className="text-sm text-muted-foreground">+20% vs previous month</p>
  </CardContent>
  <CardFooter>
    <Button variant="outline" size="sm">
      View Details
    </Button>
  </CardFooter>
</Card>
```

**When to use**:
- ✅ Dashboard widgets (KPIs, charts)
- ✅ Product cards
- ✅ User profiles
- ✅ Settings sections

---

### Table

**Location**: `src/components/ui/table.tsx`

**Purpose**: Basic table components (HTML table wrapper).

**Components**:
- `Table` - container
- `TableHeader` / `TableBody` / `TableFooter` - sections
- `TableRow` - row
- `TableHead` - column header
- `TableCell` - cell
- `TableCaption` - table description

**Usage Example**:

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Role</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>john@example.com</TableCell>
      <TableCell>Admin</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>Jane Smith</TableCell>
      <TableCell>jane@example.com</TableCell>
      <TableCell>User</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**When to use**:
- ✅ Simple tables (< 10 records)
- ✅ No sorting/pagination needed
- ❌ For advanced tables → use **DataTable**

---

### DataTable

**Location**: `src/components/ui/data-table.tsx`

**Purpose**: **Advanced table** with sorting, pagination, selection.

**Features**:
- ✅ Column sorting
- ✅ Pagination (configurable page sizes)
- ✅ Row selection (checkboxes)
- ✅ Expandable rows
- ✅ Loading states
- ✅ Empty states
- ✅ Full TypeScript support
- ✅ TanStack Table v8

**Props**:
```typescript
data: T[]  // Data
columns: ColumnDef<T>[]  // Column definitions
enablePagination: boolean
enableRowSelection: boolean
enableSorting: boolean
enableExpanding: boolean
pageSizeOptions: number[]  // e.g., [10, 20, 50]
isLoading: boolean
emptyMessage: string
```

**Usage Example**:

```tsx
import { DataTable } from "@/components/ui/data-table";
import { ColumnDef } from "@tanstack/react-table";

interface Person {
  id: string;
  name: string;
  email: string;
  role: string;
}

const columns: ColumnDef<Person>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <Badge>{row.original.role}</Badge>
    ),
  },
];

const data: Person[] = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "User" },
];

<DataTable
  data={data}
  columns={columns}
  enablePagination
  enableSorting
  enableRowSelection
  pageSizeOptions={[10, 20, 50]}
  isLoading={false}
  emptyMessage="No data available"
/>
```

**Advanced: Sortable columns**:

```tsx
import { createSortableHeader } from "@/components/ui/data-table";

const columns: ColumnDef<Person>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => createSortableHeader(column, "Name"),
  },
];
```

**Advanced: Row selection**:

```tsx
import { createSelectionColumn } from "@/components/ui/data-table";

const columns: ColumnDef<Person>[] = [
  createSelectionColumn<Person>(),
  // ... other columns
];

// Access selected rows
const table = useReactTable({ ... });
const selectedRows = table.getSelectedRowModel().rows;
```

**When to use**:
- ✅ **ALWAYS** for tables with > 10 records
- ✅ User, product, transaction lists
- ✅ Tables requiring sorting
- ✅ Bulk actions (select and delete)
- ✅ Reports and dashboards

---

### ScrollArea

**Location**: `src/components/ui/scroll-area.tsx`

**Purpose**: Container with styled scrollbar.

**Usage Example**:

```tsx
import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  {longContent}
</ScrollArea>
```

**When to use**:
- ✅ Long lists (sidebar menu items)
- ✅ Comments, chat
- ✅ Dropdown content (limited height)

---

## 7. ADVANCED COMPONENTS

### SortableList

**Location**: `src/components/ui/sortable.tsx`

**Purpose**: Drag & drop list (sortable by dragging).

**Features**:
- ✅ Drag handles or full-item drag
- ✅ Layout strategies (vertical, horizontal, grid)
- ✅ Touch support (mobile)
- ✅ Smooth animations
- ✅ Built on @dnd-kit

**Props**:
```typescript
items: T[]  // List items
onReorder: (items: T[]) => void  // Callback after reorder
getItemId: (item: T) => string  // Item ID
renderItem: (item: T) => React.ReactNode  // How to render
strategy: "vertical" | "horizontal" | "grid"
gap: number  // Space between items
activationDistance: number  // Minimum distance to activate drag
```

**Usage Example**:

```tsx
import { SortableList } from "@/components/ui/sortable";

interface Task {
  id: string;
  title: string;
}

const [tasks, setTasks] = useState<Task[]>([
  { id: "1", title: "Task 1" },
  { id: "2", title: "Task 2" },
  { id: "3", title: "Task 3" },
]);

<SortableList
  items={tasks}
  onReorder={setTasks}
  getItemId={(task) => task.id}
  strategy="vertical"
  gap={8}
  renderItem={(task) => (
    <div className="p-4 bg-white rounded-lg border">
      {task.title}
    </div>
  )}
/>
```

**With drag handle**:

```tsx
import { SortableList, SortableHandle } from "@/components/ui/sortable";
import { GripVertical } from "lucide-react";

<SortableList
  items={tasks}
  onReorder={setTasks}
  getItemId={(task) => task.id}
  renderItem={(task) => (
    <div className="flex items-center gap-2 p-4 bg-white rounded-lg border">
      <SortableHandle>
        <GripVertical className="h-4 w-4 cursor-grab" />
      </SortableHandle>
      <span>{task.title}</span>
    </div>
  )}
/>
```

**When to use**:
- ✅ Task lists (todo list)
- ✅ Prioritization (drag to reorder)
- ✅ Sorting menu items
- ✅ Photo gallery ordering
- ✅ Kanban boards (columns)

---

### GridStackTiles

**Location**: `src/components/ui/gridstack-tiles.tsx`

**Purpose**: **Dashboard builder** - draggable, resizable grid layout.

**Features**:
- ✅ Drag & drop tiles
- ✅ Resize tiles
- ✅ Responsive grid (auto-stacking on mobile)
- ✅ Edit mode (enable/disable drag)
- ✅ Persist layout (save positions)
- ✅ Built on GridStack library

**Props**:
```typescript
items: GridStackItem[]  // Tiles with positions
onItemsChange: (items: GridStackItem[]) => void  // Update callback
isEditMode: boolean  // Can edit or not
loading: boolean  // Loading state
gridConfig: GridStackConfig  // Grid configuration
renderTile: (item: GridStackItem) => React.ReactNode  // Render function
```

**GridStackItem**:
```typescript
interface GridStackItem {
  id: string;
  x: number;  // X position (column)
  y: number;  // Y position (row)
  w: number;  // Width (columns)
  h: number;  // Height (rows)
  minW?: number;  // Min width
  maxW?: number;  // Max width
  minH?: number;  // Min height
  maxH?: number;  // Max height
  // ... custom data
}
```

**Usage Example**:

```tsx
import { GridStackTiles } from "@/components/ui/gridstack-tiles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const [isEditMode, setIsEditMode] = useState(false);
const [tiles, setTiles] = useState([
  { id: "1", x: 0, y: 0, w: 6, h: 4, title: "Statistics" },
  { id: "2", x: 6, y: 0, w: 6, h: 4, title: "Chart" },
  { id: "3", x: 0, y: 4, w: 12, h: 6, title: "Table" },
]);

<div>
  <Button onClick={() => setIsEditMode(!isEditMode)}>
    {isEditMode ? "Save" : "Edit"}
  </Button>

  <GridStackTiles
    items={tiles}
    onItemsChange={setTiles}
    isEditMode={isEditMode}
    gridConfig={{
      columnCount: 12,
      cellHeight: 60,
      margin: 10,
    }}
    renderTile={(tile) => (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>{tile.title}</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Widget content */}
        </CardContent>
      </Card>
    )}
  />
</div>
```

**When to use**:
- ✅ **Customizable dashboards** (user arranges widgets)
- ✅ Admin panels (KPI tiles)
- ✅ Analytics dashboards
- ✅ Portfolio layouts
- ✅ CMS page builders

---

### Globe

**Location**: `src/components/ui/globe.tsx`

**Purpose**: 3D interactive globe (visualization).

**Features**:
- ✅ 3D globe (three.js)
- ✅ Interactive (orbit controls)
- ✅ Show locations (markers)

**Usage Example**:

```tsx
import { Globe } from "@/components/ui/globe";

<Globe
  width={600}
  height={600}
  globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
  bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
/>
```

**When to use**:
- ✅ Geographic visualizations
- ✅ Interactive world maps
- ✅ Network visualizations (connections between countries)
- ✅ Landing pages (wow effect)

---

## Layout Components

### Layout

**Location**: `src/components/layout/Layout.tsx`

**Purpose**: Main application wrapper (Sidebar + Header + Content).

**When to use**:
- ✅ Automatically used by `ProtectedRoute`
- ✅ All pages after login

---

### Sidebar

**Location**: `src/components/sidebar/Sidebar.tsx`

**Purpose**: Side navigation menu (collapsible).

**Features**:
- ✅ Expandable/collapsible
- ✅ Hover state (auto-expand on hover when collapsed)
- ✅ Accordion-style submenus
- ✅ Active route highlighting
- ✅ Custom logo (expanded/collapsed)
- ✅ Top and bottom menu sections
- ✅ Redux-persisted state
- ✅ Smooth animations

**Menu Configuration**:
Edit `src/components/sidebar/menuItems.tsx` to change menu structure.

**MenuItem Structure**:
```typescript
interface MenuItem {
  id: string;
  label: string;  // Translation key
  icon: LucideIcon;
  path?: string;  // Path (for links)
  subItems?: MenuItem[];  // Submenu
}
```

**Example Configuration**:

```tsx
export const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "sidebar.dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    id: "users",
    label: "sidebar.users",
    icon: Users,
    subItems: [
      { id: "all-users", label: "sidebar.all_users", icon: List, path: "/users" },
      { id: "add-user", label: "sidebar.add_user", icon: Plus, path: "/users/add" },
    ],
  },
];
```

**When to use**:
- ✅ Main application navigation
- ✅ Hierarchical menu with submenus

---

### Header

**Location**: `src/components/layout/Header.tsx`

**Purpose**: Top bar (search, notifications, user menu).

**Contains**:
- SearchCommand (Cmd+K)
- NotificationsDropdown
- UserMenu
- LanguageSwitcher

---

## Custom Hooks

### useAppDispatch / useAppSelector

**Location**: `src/hooks/useAppDispatch.ts`, `src/hooks/useAppSelector.ts`

**Purpose**: Typed Redux hooks.

**Usage Example**:

```tsx
import { useAppDispatch, useAppSelector } from "@/hooks";
import { selectUser } from "@/store/auth/authSlice";
import { logout } from "@/store/auth/authSlice";

const user = useAppSelector(selectUser);
const dispatch = useAppDispatch();

const handleLogout = () => {
  dispatch(logout());
};
```

**When to use**:
- ✅ **ALWAYS** instead of `useDispatch` / `useSelector` (type safety)

---

### useIsMobile

**Location**: `src/hooks/useIsMobile.ts`

**Purpose**: Detects mobile viewport (breakpoint: 850px).

**Usage Example**:

```tsx
import { useIsMobile } from "@/hooks/useIsMobile";

const isMobile = useIsMobile();

return (
  <div>
    {isMobile ? (
      <Drawer>{/* Mobile */}</Drawer>
    ) : (
      <Dialog>{/* Desktop */}</Dialog>
    )}
  </div>
);
```

**When to use**:
- ✅ Responsive component logic
- ✅ Drawer vs Dialog (mobile vs desktop)
- ✅ Mobile-specific features

---

### useScrollLock

**Location**: `src/hooks/useScrollLock.ts`

**Purpose**: Locks scroll on mobile (during input focus).

**When to use**:
- ✅ Used automatically by `Input` component
- ✅ Custom mobile inputs (prevents viewport jumping)

---

### useSortableList

**Location**: `src/hooks/useSortableList.ts`

**Purpose**: Manages state for `SortableList`.

**When to use**:
- ✅ Used internally by `SortableList`
- ✅ Custom drag & drop implementations

---

### useGridStack

**Location**: `src/hooks/useGridStack.ts`

**Purpose**: Manages GridStack instance.

**When to use**:
- ✅ Used internally by `GridStackTiles`
- ✅ Custom dashboard layouts

---

## State Management

### Redux Store

**Location**: `src/store/store.ts`

**Slices**:
1. **auth** (`src/store/auth/authSlice.ts`) - Authentication
2. **sidebar** (`src/store/sidebar/sidebarSlice.ts`) - Sidebar state

**Persistence**:
- ✅ `auth` - persisted (localStorage)
- ✅ `sidebar` - persisted (localStorage)
- ❌ API cache (RTK Query) - NOT persisted

---

### Auth Slice

**State**:
```typescript
{
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isLoggingIn: boolean;
}
```

**Actions**:
- `userDataReceived` - Update tokens
- `clearState` - Clear auth
- `setUser` - Update user data
- `setIsLoggingIn` - Update loading state
- `logout` (thunk) - Logout (clears state + API cache)

**Selectors**:
- `isAuthorized` - Is user logged in
- `selectUser` - Get user data

**Usage Example**:

```tsx
import { useAppSelector, useAppDispatch } from "@/hooks";
import { isAuthorized, selectUser, logout } from "@/store/auth/authSlice";

const isAuth = useAppSelector(isAuthorized);
const user = useAppSelector(selectUser);
const dispatch = useAppDispatch();

if (!isAuth) {
  return <Navigate to="/login" />;
}

const handleLogout = () => {
  dispatch(logout());
};
```

---

### Sidebar Slice

**State**:
```typescript
{
  isOpen: boolean;  // Is sidebar open
  isHover: boolean;  // Is hover (auto-expand)
  expandedMenus: string[];  // IDs of expanded submenus
}
```

**Actions**:
- `toggleSidebar` - Toggle open/close
- `setIsSidebarHover` - Set hover state
- `toggleExpandedMenu` - Toggle submenu
- `resetExpandedMenus` - Collapse all submenus

**Selectors**:
- `selectSidebarOpen` - Is open
- `selectSidebarHover` - Is hover
- `selectExpandedMenus` - Expanded submenus

---

## Routing

### Route Structure

**Protected Routes** (require authentication):
- `/dashboard` - Dashboard
- `/settings` - Settings
- `/profile` - User Profile
- `/design-system` - Design System (component showcase)

**Public Routes** (no authentication):
- `/login` - Login
- `/register` - Registration
- `/request-password-reset` - Password reset (step 1)
- `/reset-password/:token` - Password reset (step 2)
- `/verify-email/:token` - Email verification

**Redirect Route**:
- `*` - Redirect to `/dashboard` (if logged in) or `/login` (if not)

---

### Route Guards

**ProtectedRoute** (`src/components/router/ProtectedRoute.tsx`):
- Checks `isAuthorized`
- Redirects to `/login` if not logged in
- Wraps in `Layout` component

**PublicRoute** (`src/components/router/PublicRoute.tsx`):
- Redirects to `/dashboard` if already logged in

**Example of adding new route**:

```tsx
// src/components/router/AppRouter.tsx

const ProductsPage = lazy(() => import("@/pages/products/ProductsPage"));

// In router:
<Route path="/products" element={<ProtectedRoute />}>
  <Route index element={<ProductsPage />} />
</Route>
```

---

## Mapping: Components → Business Cases

### Forms

#### Login Form
**Requirements**: Email + password, validation, error handling

**Components**:
```tsx
import { useForm } from "react-hook-form";
import { InputForm } from "@/components/forms/InputForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Login</CardTitle>
  </CardHeader>
  <CardContent>
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputForm
        name="email"
        control={control}
        rules={{ required: "Email required" }}
        label="Email"
        type="email"
      />
      <InputForm
        name="password"
        control={control}
        rules={{ required: "Password required" }}
        label="Password"
        type="password"
        showPasswordToggle
      />
      <Button type="submit">Sign In</Button>
    </form>
  </CardContent>
</Card>
```

---

#### Registration Form
**Requirements**: Name, email, password, terms acceptance, country selection

**Components**:
- `InputForm` (name, email, password)
- `CheckboxForm` (terms)
- `SelectForm` or `ComboboxForm` (country)
- `Button`
- `Card` (wrapper)

---

#### User Settings Form
**Requirements**: Multiple sections (profile, security, notifications)

**Components**:
- `Tabs` (sections)
- `InputForm`, `TextareaForm` (profile data)
- `SwitchForm` (email, SMS notifications)
- `SelectForm` (language, timezone)
- `Button` (save)

---

#### Add Product Form
**Requirements**: Name, description, category, price, images

**Components**:
- `InputForm` (name, price)
- `TextareaForm` (description)
- `SelectForm` or `ComboboxForm` (category)
- File upload (custom input)
- `Button` (save, cancel)
- `Dialog` or `Sheet` (modal form)

---

### Dashboards

#### Dashboard with KPI Tiles
**Requirements**: Statistics (sales, users, revenue), charts

**Components**:
```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <Card>
    <CardHeader>
      <CardTitle>Sales</CardTitle>
    </CardHeader>
    <CardContent>
      <Text type="heading">1,234</Text>
      <Text type="caption" className="text-muted-foreground">
        +20% vs previous month
      </Text>
    </CardContent>
  </Card>
  {/* More cards */}
</div>
```

---

#### Customizable Dashboard (User Arranges Widgets)
**Requirements**: Drag & drop, resize, save layout

**Components**:
- `GridStackTiles` (main grid)
- `Card` (each widget)
- `Button` (toggle edit mode)

```tsx
<GridStackTiles
  items={tiles}
  onItemsChange={setTiles}
  isEditMode={isEditMode}
  renderTile={(tile) => (
    <Card>
      <CardHeader><CardTitle>{tile.title}</CardTitle></CardHeader>
      <CardContent>{/* Widget content */}</CardContent>
    </Card>
  )}
/>
```

---

### Tables and Lists

#### User List (Sorting, Pagination, Bulk Actions)
**Requirements**: Table with > 50 users, sorting, selection, deletion

**Components**:
- `DataTable` (main table)
- `Badge` (roles, statuses)
- `DropdownMenu` (actions: edit, delete)
- `AlertDialog` (deletion confirmation)
- `Button` (bulk actions)

```tsx
const columns: ColumnDef<User>[] = [
  createSelectionColumn<User>(),
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => <Badge>{row.original.role}</Badge>,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

<DataTable
  data={users}
  columns={columns}
  enablePagination
  enableSorting
  enableRowSelection
/>
```

---

#### Task List (Todo List with Drag & Drop)
**Requirements**: Drag to reorder, checkboxes, prioritization

**Components**:
- `SortableList` (main list)
- `Checkbox` (mark as done)
- `Badge` (priority)

```tsx
<SortableList
  items={tasks}
  onReorder={setTasks}
  getItemId={(task) => task.id}
  renderItem={(task) => (
    <div className="flex items-center gap-2 p-4 border rounded-lg">
      <Checkbox
        checked={task.completed}
        onCheckedChange={(checked) => updateTask(task.id, { completed: checked })}
      />
      <span>{task.title}</span>
      <Badge variant={task.priority === "high" ? "destructive" : "default"}>
        {task.priority}
      </Badge>
    </div>
  )}
/>
```

---

### E-commerce

#### Product Card
**Requirements**: Image, name, price, description, "Add to Cart" button

**Components**:
- `Card` (wrapper)
- `Badge` (sale, new)
- `Button` (add to cart)

---

#### Product Filtering (Sidebar)
**Requirements**: Categories, price range, sorting

**Components**:
- `Sheet` (mobile) or sidebar (desktop)
- `CheckboxForm` (categories)
- `Slider` (price)
- `Select` (sorting)
- `Button` (apply filters, clear)

---

#### Shopping Cart
**Requirements**: Product list, quantity, total, checkout

**Components**:
- `Table` or custom list
- `Input` (type="number" - quantity)
- `Button` (remove, checkout)
- `Card` (order summary)

---

### Notifications and Feedback

#### Success After Saving Data
**Requirements**: Brief confirmation

**Components**:
```tsx
import { toast } from "sonner";

toast.success("Data saved successfully!");
```

---

#### Confirmation Before Deletion
**Requirements**: Modal with warning

**Components**:
```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete}>
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

#### Form Validation Error (Inline)
**Requirements**: Red border + message below field

**Components**:
- `InputForm`, `SelectForm`, etc. (automatically show errors)

---

#### Loading State (Data Loading)
**Requirements**: Placeholder during fetch

**Components**:
```tsx
{isLoading ? (
  <div className="space-y-2">
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
  </div>
) : (
  <div>{data}</div>
)}
```

---

### Navigation

#### User Menu (Profile, Settings, Logout)
**Requirements**: Dropdown with user actions

**Components**:
```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button size="icon" variant="ghost">
      <User className="h-4 w-4" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem onClick={() => navigate("/profile")}>
      Profile
    </DropdownMenuItem>
    <DropdownMenuItem onClick={() => navigate("/settings")}>
      Settings
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onClick={handleLogout}>
      Logout
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

#### Breadcrumb Navigation (Hierarchy)
**Requirements**: Path: Home > Products > Laptop

**Components**:
```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/products">Products</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Laptop</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

---

#### Global Search (Cmd+K)
**Requirements**: Quick search for pages, actions

**Components**:
- `Command` / `CommandDialog` (main component)

---

## Patterns and Best Practices

### 1. Always Use Text Component Instead of HTML

❌ **NO**:
```tsx
<p>This is text</p>
<h1>Header</h1>
```

✅ **YES**:
```tsx
<Text type="body">This is text</Text>
<Text type="heading" as="h1">Header</Text>
```

---

### 2. Use Form Components with React Hook Form

❌ **NO** (for forms with validation):
```tsx
<Input type="email" />
<Select>...</Select>
```

✅ **YES**:
```tsx
<InputForm name="email" control={control} rules={{ required: true }} />
<SelectForm name="country" control={control} options={countries} />
```

---

### 3. Dialog vs Drawer (Responsive)

**For mobile-first**:
```tsx
const isMobile = useIsMobile();

{isMobile ? (
  <Drawer>...</Drawer>
) : (
  <Dialog>...</Dialog>
)}
```

---

### 4. DataTable for Complex Tables

❌ **NO** (for > 10 records):
```tsx
<Table>
  <TableBody>
    {users.map(user => <TableRow>...</TableRow>)}
  </TableBody>
</Table>
```

✅ **YES**:
```tsx
<DataTable
  data={users}
  columns={columns}
  enablePagination
  enableSorting
/>
```

---

### 5. AlertDialog for Destructive Actions

**ALWAYS** for:
- Deleting data
- Canceling subscriptions
- Resetting settings

```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete}>
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

### 6. Toast for Action Confirmation

**After user action**:
```tsx
const handleSave = async () => {
  try {
    await saveData();
    toast.success("Saved successfully!");
  } catch (error) {
    toast.error("An error occurred");
  }
};
```

---

### 7. Typed Redux Hooks

❌ **NO**:
```tsx
import { useDispatch, useSelector } from "react-redux";
```

✅ **YES**:
```tsx
import { useAppDispatch, useAppSelector } from "@/hooks";
```

---

### 8. Import Aliases

✅ **ALWAYS** use `@/`:
```tsx
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/useIsMobile";
```

---

### 9. Component Composition (asChild)

**For Button as Link**:
```tsx
import { Link } from "react-router-dom";

<Button asChild>
  <Link to="/dashboard">Dashboard</Link>
</Button>
```

---

### 10. Loading States

**With Skeleton**:
```tsx
{isLoading ? (
  <Skeleton className="h-4 w-full" />
) : (
  <Text>{data}</Text>
)}
```

**With DataTable**:
```tsx
<DataTable
  data={data}
  columns={columns}
  isLoading={isLoading}
  emptyMessage="No data available"
/>
```

---

## Summary

This documentation contains:
- ✅ 38+ UI components with descriptions and examples
- ✅ Form components with React Hook Form integration
- ✅ Advanced components (DataTable, SortableList, GridStackTiles)
- ✅ Custom hooks and utilities
- ✅ Redux state management
- ✅ Routing patterns
- ✅ **Mapping components to business use cases**
- ✅ Best practices and patterns

### Quick Reference

**Most frequently used components**:
1. `Text` - All typography
2. `Button` - User actions
3. `InputForm`, `SelectForm`, etc. - Forms
4. `DataTable` - Complex tables
5. `Card` - Content grouping
6. `Dialog` / `Drawer` - Modals
7. `AlertDialog` - Confirmations
8. `Toast` - Feedback
9. `DropdownMenu` - Contextual actions
10. `Badge` - Statuses and labels

**For specific business scenarios**:
- **Login Form** → `InputForm` + `Button` + `Card`
- **Dashboard** → `Card` + `DataTable` + `Badge`
- **Customizable Dashboard** → `GridStackTiles`
- **User List** → `DataTable` + `DropdownMenu` + `AlertDialog`
- **Todo List** → `SortableList` + `Checkbox`
- **User Menu** → `DropdownMenu`
- **Filters (E-commerce)** → `Sheet` + `CheckboxForm` + `Slider`

---

**Version**: 1.0
**Date**: 2025
**Contact**: Raidoo Development Team
