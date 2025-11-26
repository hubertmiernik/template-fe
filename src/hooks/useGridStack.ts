import { useRef, useLayoutEffect, useEffect, createRef } from "react";
import { GridStack, type GridStackOptions } from "gridstack";

/**
 * Base interface for grid items - extend this in your components
 */
export interface GridStackItem {
  id: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}

export type GridConfig = {
  columnCount: number;
  cellHeight: number;
  cellHeightPx: string;
  margin: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
};

export const DEFAULT_GRID_CONFIG: GridConfig = {
  columnCount: 6,
  cellHeight: 140,
  cellHeightPx: "140px",
  margin: 16,
  minWidth: 1,
  maxWidth: 3,
  minHeight: 1,
  maxHeight: 3,
};

type UseGridStackProps<T extends GridStackItem> = {
  items: T[];
  isEditMode: boolean;
  loading?: boolean;
  onItemsChange: (items: T[]) => void;
  shouldReload?: boolean;
  gridConfig?: Partial<GridConfig>;
  gridOptions?: Partial<GridStackOptions>;
};

type UseGridStackReturn = {
  gridRef: React.RefObject<HTMLDivElement | null>;
  itemRefs: React.MutableRefObject<
    Record<string, React.RefObject<HTMLDivElement | null>>
  >;
};

/**
 * Custom hook to manage GridStack instance and synchronization with React state
 * Implements the controlled pattern where React state is the source of truth
 *
 * @template T - Type extending GridStackItem (must have id, x, y, w, h properties)
 * @param props - Hook configuration
 * @returns Object containing gridRef and itemRefs for DOM manipulation
 *
 * @example
 * ```tsx
 * interface MyTile extends GridStackItem {
 *   content: string;
 * }
 *
 * const { gridRef, itemRefs } = useGridStack({
 *   items: tiles,
 *   isEditMode: true,
 *   onItemsChange: setTiles,
 * });
 * ```
 */
export const useGridStack = <T extends GridStackItem>({
  items,
  isEditMode,
  loading = false,
  onItemsChange,
  shouldReload = false,
  gridConfig: userGridConfig,
  gridOptions,
}: UseGridStackProps<T>): UseGridStackReturn => {
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInstanceRef = useRef<GridStack | null>(null);
  const itemRefs = useRef<
    Record<string, React.RefObject<HTMLDivElement | null>>
  >({});
  const itemsRef = useRef<T[]>([]);

  // Merge user config with defaults
  const gridConfig = { ...DEFAULT_GRID_CONFIG, ...userGridConfig };

  // Create refs for each item (required for controlled GridStack pattern)
  itemRefs.current = {};
  items.forEach((item) => {
    itemRefs.current[item.id] =
      itemRefs.current[item.id] || createRef<HTMLDivElement>();
  });

  // Keep itemsRef in sync with items state (prevents stale closure in GridStack event handler)
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Controlled GridStack pattern - Initialize and sync with items state
  useLayoutEffect(() => {
    // Skip if loading or no container or no items
    if (loading || !gridRef.current || items.length === 0) {
      return;
    }

    // Initialize GridStack on first render with items
    if (!gridInstanceRef.current) {
      gridInstanceRef.current = GridStack.init(
        {
          column: gridConfig.columnCount,
          cellHeight: gridConfig.cellHeightPx,
          margin: gridConfig.margin,
          float: true,
          maxRow: 0,
          minRow: 1,
          alwaysShowResizeHandle: false,
          animate: true,
          disableDrag: true, // Start disabled, enable only in edit mode
          disableResize: true,
          ...gridOptions,
        },
        gridRef.current,
      ).on("added removed change", (_event: Event, nodes: any[]) => {
        const grid = gridInstanceRef.current;
        // Ignore callbacks triggered by our own programmatic updates
        if (grid && (grid as any)._ignoreCB) return;

        // Sync GridStack state back to React state
        if (nodes && nodes.length > 0) {
          const newItems = grid?.save(false) as any[];
          if (newItems) {
            // Map back to original item type, preserving all properties
            const updatedItems = newItems.map((node) => {
              const originalItem = itemsRef.current.find(
                (item) => item.id === node.id,
              );
              return {
                ...originalItem,
                id: node.id,
                x: node.x ?? 0,
                y: node.y ?? 0,
                w: node.w ?? 1,
                h: node.h ?? 1,
              } as T;
            });
            onItemsChange(updatedItems);
          }
        }
      });
    }

    // Sync React state to GridStack using the controlled pattern
    const grid = gridInstanceRef.current;
    if (grid && items.length > 0) {
      // Batch update for performance
      (grid as any)._ignoreCB = true;
      grid.batchUpdate();

      if (shouldReload) {
        // Cancel/restore scenario: Update each widget's position individually
        // This preserves DOM structure and child component state (e.g., Bryntum scheduler)
        items.forEach((item) => {
          const ref = itemRefs.current[item.id]?.current;
          if (ref) {
            grid.update(ref, {
              x: item.x,
              y: item.y,
              w: item.w,
              h: item.h,
              minW: gridConfig.minWidth,
              maxW: gridConfig.maxWidth,
              minH: gridConfig.minHeight,
              maxH: gridConfig.maxHeight,
            });
          }
        });
      } else {
        // Normal sync: Build layout and let GridStack handle it
        const layout = items.map((item) => {
          const ref = itemRefs.current[item.id]?.current;
          const existingNode = (ref as any)?.gridstackNode;
          if (existingNode) {
            return existingNode;
          }

          const nodeData: any = { ...item, el: ref };
          if (item.x === undefined || item.y === undefined) {
            delete nodeData.x;
            delete nodeData.y;
            nodeData.autoPosition = true;
          }
          return nodeData;
        });

        grid.load(layout);

        items.forEach((item) => {
          const ref = itemRefs.current[item.id]?.current;
          if (ref) {
            grid.update(ref, {
              minW: gridConfig.minWidth,
              maxW: gridConfig.maxWidth,
              minH: gridConfig.minHeight,
              maxH: gridConfig.maxHeight,
            });
          }
        });
      }

      grid.commit();
      delete (grid as any)._ignoreCB;
    }
  }, [loading, items, onItemsChange, shouldReload, gridConfig, gridOptions]);

  // Enable/disable GridStack based on edit mode
  useEffect(() => {
    if (gridInstanceRef.current) {
      if (isEditMode) {
        gridInstanceRef.current.enable();
      } else {
        gridInstanceRef.current.disable();
      }
    }
  }, [isEditMode]);

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      if (gridInstanceRef.current) {
        gridInstanceRef.current.destroy(false);
        gridInstanceRef.current = null;
      }
    };
  }, []);

  return { gridRef, itemRefs };
};
