import React, { createContext, useContext, useMemo } from "react";
import { createPortal } from "react-dom";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  restrictToVerticalAxis,
  restrictToHorizontalAxis,
  restrictToParentElement,
} from "@dnd-kit/modifiers";
import { GripVertical } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useSortableList } from "@/hooks/useSortableList";

// ============================================================================
// Types & Variants
// ============================================================================

export type SortableStrategy = "vertical" | "horizontal" | "grid";

const sortableListVariants = cva("", {
  variants: {
    strategy: {
      vertical: "flex flex-col",
      horizontal: "flex flex-row",
      grid: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4",
    },
    gap: {
      none: "",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
    },
  },
  defaultVariants: {
    strategy: "vertical",
    gap: "md",
  },
});

const sortableItemVariants = cva("touch-none", {
  variants: {
    isDragging: {
      true: "opacity-50 cursor-grabbing",
      false: "",
    },
    disabled: {
      true: "cursor-not-allowed opacity-50",
      false: "cursor-grab hover:opacity-90",
    },
  },
  defaultVariants: {
    isDragging: false,
    disabled: false,
  },
});

// ============================================================================
// Context
// ============================================================================

interface SortableItemContextValue {
  attributes: ReturnType<typeof useSortable>["attributes"] | undefined;
  listeners: ReturnType<typeof useSortable>["listeners"] | undefined;
  ref: (node: HTMLElement | null) => void;
  isDragging: boolean;
  isOtherDragging: boolean;
}

const SortableItemContext = createContext<SortableItemContextValue | null>(
  null,
);

function useSortableItemContext() {
  const context = useContext(SortableItemContext);
  if (!context) {
    throw new Error("useSortableItemContext must be used within SortableItem");
  }
  return context;
}

// ============================================================================
// SortableList Component
// ============================================================================

export interface SortableListProps<T>
  extends VariantProps<typeof sortableListVariants> {
  items: T[];
  onReorder: (items: T[]) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  renderOverlay?: (item: T) => React.ReactNode;
  getItemId: (item: T) => string | number;
  strategy?: SortableStrategy;
  className?: string;
  disabled?: boolean;
  activationDistance?: number;
  restrictAxis?: boolean;
}

export function SortableList<T>({
  items,
  onReorder,
  renderItem,
  renderOverlay,
  getItemId,
  strategy = "vertical",
  gap = "md",
  className,
  disabled = false,
  activationDistance = 5,
  restrictAxis = true,
}: SortableListProps<T>) {
  const {
    sensors,
    activeId,
    activeItem,
    itemIds,
    collisionDetection,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
  } = useSortableList({
    items,
    onReorder,
    getItemId,
    activationDistance,
  });

  // Determine sorting strategy based on layout
  const sortingStrategy = useMemo(() => {
    switch (strategy) {
      case "horizontal":
        return horizontalListSortingStrategy;
      case "grid":
        return rectSortingStrategy;
      case "vertical":
      default:
        return verticalListSortingStrategy;
    }
  }, [strategy]);

  // Determine modifiers based on strategy and restrictAxis prop
  const modifiers = useMemo(() => {
    const mods = [restrictToParentElement];
    if (restrictAxis) {
      if (strategy === "vertical") {
        mods.push(restrictToVerticalAxis);
      } else if (strategy === "horizontal") {
        mods.push(restrictToHorizontalAxis);
      }
    }
    return mods;
  }, [strategy, restrictAxis]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
      modifiers={modifiers}
    >
      <SortableContext
        items={itemIds}
        strategy={sortingStrategy}
        disabled={disabled}
      >
        <div className={cn(sortableListVariants({ strategy, gap }), className)}>
          {items.map((item, index) => {
            const id = getItemId(item);
            return (
              <SortableItemInternal
                key={id}
                id={id}
                activeId={activeId}
                disabled={disabled}
              >
                {renderItem(item, index)}
              </SortableItemInternal>
            );
          })}
        </div>
      </SortableContext>

      {/* Drag Overlay */}
      {createPortal(
        <DragOverlay
          dropAnimation={{
            duration: 100,
            easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)",
          }}
          // adjustScale={false}
          className="z-[9999]"
        >
          {activeId && activeItem ? (
            <SortableItemContext.Provider
              value={{
                attributes: undefined,
                listeners: undefined,
                ref: () => {},
                isDragging: true,
                isOtherDragging: false,
              }}
            >
              <div className="cursor-grabbing bg-white shadow-xl opacity-95">
                {renderOverlay
                  ? renderOverlay(activeItem)
                  : renderItem(
                      activeItem,
                      items.findIndex((item) => getItemId(item) === activeId),
                    )}
              </div>
            </SortableItemContext.Provider>
          ) : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
}

// ============================================================================
// SortableItem Internal (with useSortable)
// ============================================================================

interface SortableItemInternalProps {
  id: string | number;
  activeId: string | number | null;
  disabled?: boolean;
  children: React.ReactNode;
}

function SortableItemInternal({
  id,
  activeId,
  disabled,
  children,
}: SortableItemInternalProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isOtherDragging = activeId !== null && !isDragging;

  const contextValue: SortableItemContextValue = useMemo(
    () => ({
      attributes,
      listeners,
      ref: setNodeRef,
      isDragging,
      isOtherDragging,
    }),
    [attributes, listeners, setNodeRef, isDragging, isOtherDragging],
  );

  // Check if children contain SortableHandle
  // If yes, don't apply listeners to wrapper (handle will have them)
  // If no, apply listeners to wrapper for full-item drag
  const hasHandle = React.Children.toArray(children).some((child) => {
    if (!React.isValidElement(child)) return false;

    // Check direct child
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- checking component displayName requires any
    if ((child.type as any)?.displayName === "SortableHandle") return true;

    // Check nested children (one level deep for common patterns)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- accessing children from unknown props requires any
    const childChildren = (child.props as any)?.children;
    if (childChildren) {
      return React.Children.toArray(childChildren).some((nested) => {
        return (
          React.isValidElement(nested) &&
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- checking component displayName requires any
          (nested.type as any)?.displayName === "SortableHandle"
        );
      });
    }

    return false;
  });

  const wrapperHandlers = hasHandle ? {} : { ...attributes, ...listeners };

  return (
    <SortableItemContext.Provider value={contextValue}>
      <div
        ref={setNodeRef}
        style={style}
        className={cn(
          sortableItemVariants({
            isDragging,
            disabled,
          }),
        )}
        {...wrapperHandlers}
      >
        {children}
      </div>
    </SortableItemContext.Provider>
  );
}

// ============================================================================
// SortableHandle Component
// ============================================================================

export interface SortableHandleProps {
  className?: string;
  children?: React.ReactNode;
}

export function SortableHandle({ className, children }: SortableHandleProps) {
  const { listeners, attributes } = useSortableItemContext();

  return (
    <button
      type="button"
      className={cn(
        "cursor-grab active:cursor-grabbing touch-none p-1 text-muted-foreground hover:text-foreground transition-colors",
        className,
      )}
      {...listeners}
      {...attributes}
    >
      {children || <GripVertical className="h-5 w-5" />}
    </button>
  );
}

SortableHandle.displayName = "SortableHandle";

// ============================================================================
// Utility Hook for accessing sortable context
// ============================================================================

export function useSortableItem() {
  return useSortableItemContext();
}
