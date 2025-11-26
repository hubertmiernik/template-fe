import React from "react";
import "gridstack/dist/gridstack.min.css";
import "./gridstack-tiles.css";
import { cn } from "@/lib/utils";
import {
  useGridStack,
  type GridStackItem,
  type GridConfig,
  DEFAULT_GRID_CONFIG,
} from "@/hooks/useGridStack";
import type { GridStackOptions } from "gridstack";
import { Maximize2 } from "lucide-react";

/**
 * Base GridStackTile interface - extend this for your specific tile types
 */
export interface GridStackTileItem extends GridStackItem {
  content?: React.ReactNode;
}

export interface GridStackTilesProps<T extends GridStackTileItem> {
  /** Array of tile items to display */
  items: T[];
  /** Callback fired when items are reordered or resized */
  onItemsChange: (items: T[]) => void;
  /** Whether the grid is in edit mode (draggable/resizable) */
  isEditMode?: boolean;
  /** Whether the grid is loading */
  loading?: boolean;
  /** Force reload the grid (useful for canceling changes) */
  shouldReload?: boolean;
  /** Grid configuration options */
  gridConfig?: Partial<GridConfig>;
  /** Additional GridStack options */
  gridOptions?: Partial<GridStackOptions>;
  /** Render function for each tile's content */
  renderTile?: (item: T, isEditMode: boolean) => React.ReactNode;
  /** Additional className for the grid container */
  className?: string;
  /** Additional className for individual tiles */
  tileClassName?: string | ((item: T, isEditMode: boolean) => string);
}

/**
 * GridStackTiles - A generic component for creating draggable, resizable grid layouts
 *
 * @template T - Type extending GridStackTileItem
 *
 * @example
 * ```tsx
 * interface MyTile extends GridStackTileItem {
 *   title: string;
 * }
 *
 * <GridStackTiles
 *   items={tiles}
 *   onItemsChange={setTiles}
 *   isEditMode={isEditing}
 *   renderTile={(tile) => <div>{tile.title}</div>}
 * />
 * ```
 */
export function GridStackTiles<T extends GridStackTileItem>({
  items,
  onItemsChange,
  isEditMode = false,
  loading = false,
  shouldReload = false,
  gridConfig,
  gridOptions,
  renderTile,
  className,
  tileClassName,
}: GridStackTilesProps<T>) {
  const { gridRef, itemRefs } = useGridStack<T>({
    items,
    isEditMode,
    loading,
    onItemsChange,
    shouldReload,
    gridConfig,
    gridOptions,
  });

  const config = { ...DEFAULT_GRID_CONFIG, ...gridConfig };

  return (
    <div
      ref={gridRef}
      className={cn("grid-stack", className)}
      style={{
        minHeight: loading ? "200px" : undefined,
      }}
    >
      {items.map((item) => {
        const tileClass =
          typeof tileClassName === "function"
            ? tileClassName(item, isEditMode)
            : tileClassName;

        return (
          <div
            key={item.id}
            ref={itemRefs.current[item.id]}
            id={item.id}
            className="grid-stack-item"
            gs-id={item.id}
            gs-x={item.x}
            gs-y={item.y}
            gs-w={item.w}
            gs-h={item.h}
            gs-min-w={config.minWidth}
            gs-max-w={config.maxWidth}
            gs-min-h={config.minHeight}
            gs-max-h={config.maxHeight}
          >
            <div
              className={cn(
                "grid-stack-item-content flex flex-col relative",
                isEditMode && "cursor-grab active:cursor-grabbing edit-mode-tile",
                tileClass,
              )}
            >
              {renderTile ? renderTile(item, isEditMode) : item.content}
              {isEditMode && (
                <Maximize2
                  className="absolute right-2 bottom-2.5 text-muted-foreground pointer-events-none rotate-90"
                  size={18}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

GridStackTiles.displayName = "GridStackTiles";

export { DEFAULT_GRID_CONFIG };
export type { GridConfig, GridStackItem };
