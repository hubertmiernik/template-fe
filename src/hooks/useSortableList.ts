import { useState, useMemo } from "react";
import {
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

export interface UseSortableListOptions<T> {
  items: T[];
  onReorder: (items: T[]) => void;
  getItemId: (item: T) => string | number;
  activationDistance?: number;
  collisionDetection?: typeof closestCenter;
}

export function useSortableList<T>({
  items,
  onReorder,
  getItemId,
  activationDistance = 5,
  collisionDetection = closestCenter,
}: UseSortableListOptions<T>) {
  const [activeId, setActiveId] = useState<string | number | null>(null);

  // Configure sensors with activation constraint to prevent accidental drags
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: activationDistance,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Get IDs array for SortableContext
  const itemIds = useMemo(() => items.map(getItemId), [items, getItemId]);

  // Find the currently active item
  const activeItem = useMemo(
    () => items.find((item) => getItemId(item) === activeId),
    [items, activeId, getItemId]
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && active.id !== over.id) {
      const oldIndex = itemIds.indexOf(active.id as string | number);
      const newIndex = itemIds.indexOf(over.id as string | number);

      if (oldIndex !== -1 && newIndex !== -1) {
        const reorderedItems = arrayMove(items, oldIndex, newIndex);
        onReorder(reorderedItems);
      }
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  return {
    sensors,
    activeId,
    activeItem,
    itemIds,
    collisionDetection,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
  };
}
