# GridStack Tiles

A generic component for creating draggable and resizable grid layouts using the GridStack library. Perfect for customizable dashboards, tile-based layouts, and any interface where users need to arrange content.

## Features

- **Dual Mode Operation**: View mode (read-only) and Edit mode (interactive)
- **Drag & Drop**: Intuitive drag-and-drop reordering
- **Resizable Tiles**: Users can resize tiles to fit their needs
- **Controlled Component**: React state is the source of truth
- **Save/Cancel Workflow**: Changes are only applied when explicitly saved
- **Generic & Reusable**: Works with any tile type through TypeScript generics
- **Customizable**: Flexible grid configuration and styling options
- **Smooth Animations**: Polished transitions during drag and resize operations

## Installation

The GridStack library is already installed in this project. If you need to install it in another project:

```bash
npm install gridstack
```

## Basic Usage

```tsx
import { useState } from "react";
import { GridStackTiles, GridStackTileItem } from "@/components/ui/gridstack-tiles";

interface MyTile extends GridStackTileItem {
  title: string;
  content: string;
}

function MyDashboard() {
  const [tiles, setTiles] = useState<MyTile[]>([
    { id: "1", x: 0, y: 0, w: 2, h: 1, title: "Tile 1", content: "Content" },
    { id: "2", x: 2, y: 0, w: 2, h: 1, title: "Tile 2", content: "More content" },
  ]);
  const [isEditMode, setIsEditMode] = useState(false);

  return (
    <GridStackTiles
      items={tiles}
      onItemsChange={setTiles}
      isEditMode={isEditMode}
      renderTile={(tile) => (
        <div>
          <h3>{tile.title}</h3>
          <p>{tile.content}</p>
        </div>
      )}
    />
  );
}
```

## Component API

### GridStackTiles Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `T[]` | **required** | Array of tile items to display |
| `onItemsChange` | `(items: T[]) => void` | **required** | Callback when items are reordered or resized |
| `isEditMode` | `boolean` | `false` | Whether the grid is in edit mode (draggable/resizable) |
| `loading` | `boolean` | `false` | Whether the grid is loading |
| `shouldReload` | `boolean` | `false` | Force reload the grid (useful for canceling changes) |
| `gridConfig` | `Partial<GridConfig>` | See defaults | Grid configuration options |
| `gridOptions` | `Partial<GridStackOptions>` | `{}` | Additional GridStack library options |
| `renderTile` | `(item: T, isEditMode: boolean) => ReactNode` | Uses `item.content` | Render function for tile content |
| `className` | `string` | - | Additional className for grid container |
| `tileClassName` | `string \| function` | - | Additional className for tiles |

### GridStackTileItem Interface

```tsx
interface GridStackTileItem {
  id: string;        // Unique identifier
  x?: number;        // X position (column)
  y?: number;        // Y position (row)
  w?: number;        // Width (in columns)
  h?: number;        // Height (in rows)
  content?: ReactNode; // Optional content (if not using renderTile)
}
```

### Grid Configuration

```tsx
interface GridConfig {
  columnCount: number;    // Number of columns (default: 6)
  cellHeight: number;     // Height of each cell in pixels (default: 140)
  cellHeightPx: string;   // Cell height as CSS string (default: "140px")
  margin: number;         // Gap between items in pixels (default: 16)
  minWidth: number;       // Min tile width in columns (default: 1)
  maxWidth: number;       // Max tile width in columns (default: 3)
  minHeight: number;      // Min tile height in rows (default: 1)
  maxHeight: number;      // Max tile height in rows (default: 3)
}
```

## Implementation Patterns

### View Mode (Read-Only)

```tsx
<GridStackTiles
  items={tiles}
  onItemsChange={() => {}} // No-op in view mode
  isEditMode={false}
  renderTile={(tile) => <MyTileContent tile={tile} />}
/>
```

### Edit Mode with Save/Cancel

```tsx
function EditableDashboard() {
  const [tiles, setTiles] = useState(initialTiles);
  const [snapshot, setSnapshot] = useState(initialTiles);
  const [isEditMode, setIsEditMode] = useState(false);
  const [shouldReload, setShouldReload] = useState(false);

  const hasChanges = JSON.stringify(tiles) !== JSON.stringify(snapshot);

  const handleEdit = () => {
    setSnapshot([...tiles]);
    setIsEditMode(true);
  };

  const handleSave = () => {
    console.log("Saving layout:", tiles);
    setSnapshot([...tiles]);
    setIsEditMode(false);
    // Optionally: save to server here
  };

  const handleCancel = () => {
    setShouldReload(true);
    setTiles([...snapshot]);
    setIsEditMode(false);
    setTimeout(() => setShouldReload(false), 0);
  };

  return (
    <>
      <ControlButtons
        isEditMode={isEditMode}
        hasChanges={hasChanges}
        onEdit={handleEdit}
        onSave={handleSave}
        onCancel={handleCancel}
      />
      <GridStackTiles
        items={tiles}
        onItemsChange={setTiles}
        isEditMode={isEditMode}
        shouldReload={shouldReload}
        renderTile={(tile) => <MyTileContent tile={tile} />}
      />
    </>
  );
}
```

### Custom Grid Configuration

```tsx
<GridStackTiles
  items={tiles}
  onItemsChange={setTiles}
  gridConfig={{
    columnCount: 12,      // More columns for finer control
    cellHeight: 100,      // Smaller cells
    margin: 8,            // Tighter spacing
    maxWidth: 6,          // Allow wider tiles
  }}
/>
```

### Custom Tile Styling

```tsx
<GridStackTiles
  items={tiles}
  onItemsChange={setTiles}
  isEditMode={isEditMode}
  tileClassName={(tile, isEditMode) => cn(
    "bg-card shadow-md",
    isEditMode && "ring-2 ring-primary",
    tile.priority === "high" && "border-red-500"
  )}
  renderTile={(tile) => <CustomTileContent tile={tile} />}
/>
```

## Custom Hook: useGridStack

If you need more control, you can use the underlying `useGridStack` hook directly:

```tsx
import { useGridStack, GridStackItem } from "@/hooks/useGridStack";

function CustomGridComponent() {
  const [items, setItems] = useState<GridStackItem[]>([...]);

  const { gridRef, itemRefs } = useGridStack({
    items,
    isEditMode: true,
    onItemsChange: setItems,
    gridConfig: { columnCount: 8 },
  });

  return (
    <div ref={gridRef} className="grid-stack">
      {items.map((item) => (
        <div
          key={item.id}
          ref={itemRefs.current[item.id]}
          className="grid-stack-item"
          gs-id={item.id}
          gs-x={item.x}
          gs-y={item.y}
          gs-w={item.w}
          gs-h={item.h}
        >
          <div className="grid-stack-item-content">
            {/* Your content */}
          </div>
        </div>
      ))}
    </div>
  );
}
```

## Styling

The component includes default styles in `gridstack-tiles.css`:

- Ghost placeholder with dashed border during drag
- Smooth animations for tile movements
- Custom resize handle (blue triangle in bottom-right corner)
- Hover effects in edit mode

You can override these styles or add your own using the `className` and `tileClassName` props.

## Best Practices

1. **Always use unique IDs**: Each tile must have a unique `id` property
2. **Snapshot pattern for cancel**: Store a snapshot before entering edit mode to enable proper cancel functionality
3. **shouldReload flag**: Use this when canceling changes to force GridStack to re-sync with React state
4. **Controlled pattern**: Let React state be the source of truth, don't manipulate GridStack directly
5. **Loading state**: Show a skeleton or placeholder when loading data
6. **Responsive design**: Consider different grid configurations for mobile vs desktop

## Common Patterns

### Adding New Tiles

```tsx
const handleAddTile = () => {
  const newTile: MyTile = {
    id: `tile-${Date.now()}`,
    // Don't set x/y for auto-positioning
    w: 2,
    h: 1,
    title: "New Tile",
  };
  setTiles([...tiles, newTile]);
};
```

### Removing Tiles

```tsx
const handleRemoveTile = (id: string) => {
  setTiles(tiles.filter(tile => tile.id !== id));
};
```

### Persisting Layout

```tsx
const handleSave = async () => {
  try {
    await fetch('/api/layout', {
      method: 'POST',
      body: JSON.stringify(tiles),
    });
    setSnapshot([...tiles]);
    setIsEditMode(false);
  } catch (error) {
    console.error('Failed to save layout:', error);
  }
};
```

## TypeScript

The component is fully typed with TypeScript generics. Extend `GridStackTileItem` for your custom tile types:

```tsx
interface DashboardTile extends GridStackTileItem {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}

// Full type inference
<GridStackTiles<DashboardTile>
  items={dashboardTiles}
  onItemsChange={setDashboardTiles}
  renderTile={(tile) => {
    // tile is properly typed as DashboardTile
    return <div>{tile.title}: {tile.value}</div>;
  }}
/>
```

## Resources

- [GridStack.js Documentation](https://github.com/gridstack/gridstack.js)
- [GridStack.js Examples](https://gridstackjs.com/demo/)
- Component source: `/src/components/ui/gridstack-tiles.tsx`
- Hook source: `/src/hooks/useGridStack.ts`
- Demo: `/src/pages/design-system/components/GridStackDemo.tsx`
