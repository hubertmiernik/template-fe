import { useState, useMemo } from "react";
import {
  GridStackTiles,
  type GridStackTileItem,
} from "@/components/ui/gridstack-tiles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Edit,
  Save,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Text } from "@/components/ui/text";

// ============================================================================
// Sample Data Types
// ============================================================================

interface DashboardTile extends GridStackTileItem {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

// ============================================================================
// Sample Data
// ============================================================================

const initialTiles: DashboardTile[] = [
  {
    id: "tile-1",
    x: 0,
    y: 0,
    w: 2,
    h: 1,
    title: "Total Revenue",
    value: "$45,231",
    icon: <DollarSign className="h-5 w-5" />,
    color: "text-green-500",
    trend: { value: 12.5, isPositive: true },
  },
  {
    id: "tile-2",
    x: 2,
    y: 0,
    w: 2,
    h: 1,
    title: "Active Users",
    value: "2,845",
    icon: <Users className="h-5 w-5" />,
    color: "text-blue-500",
    trend: { value: 8.2, isPositive: true },
  },
  {
    id: "tile-3",
    x: 4,
    y: 0,
    w: 2,
    h: 1,
    title: "Orders Today",
    value: "142",
    icon: <ShoppingCart className="h-5 w-5" />,
    color: "text-purple-500",
    trend: { value: 3.1, isPositive: false },
  },
  {
    id: "tile-4",
    x: 0,
    y: 1,
    w: 3,
    h: 2,
    title: "Sales Analytics",
    value: "Chart Placeholder",
    icon: <BarChart3 className="h-5 w-5" />,
    color: "text-orange-500",
  },
  {
    id: "tile-5",
    x: 3,
    y: 1,
    w: 2,
    h: 2,
    title: "Growth Rate",
    value: "+24.5%",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "text-teal-500",
  },
  {
    id: "tile-6",
    x: 5,
    y: 1,
    w: 1,
    h: 2,
    title: "Events",
    value: "15",
    icon: <Calendar className="h-5 w-5" />,
    color: "text-pink-500",
  },
];

// ============================================================================
// Control Buttons Component
// ============================================================================

interface ControlButtonsProps {
  isEditMode: boolean;
  hasChanges: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
}

function ControlButtons({
  isEditMode,
  hasChanges,
  onEdit,
  onSave,
  onCancel,
}: ControlButtonsProps) {
  return (
    <div className="flex gap-2 mb-4">
      {!isEditMode ? (
        <div className="flex gap-2 w-full">
          <Button onClick={onEdit} variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Layout
          </Button>
          {/* Invisible placeholders to prevent layout shift */}
          <div className="invisible">
            <Button variant="default">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
          <div className="invisible">
            <Button variant="outline">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <>
          <Button onClick={onSave} variant="default" disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button onClick={onCancel} variant="outline">
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          {hasChanges && (
            <Badge variant="secondary" className="ml-2">
              Unsaved changes
            </Badge>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================================
// Tile Content Renderer
// ============================================================================

function renderDashboardTile(tile: DashboardTile, isEditMode: boolean) {
  return (
    <div
      className={cn(
        "h-full flex flex-col justify-between p-4 bg-card border shadow-md rounded-lg",
        "transition-shadow duration-200",
        isEditMode && "hover:shadow-lg",
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <Text type="body" weight="medium" className="text-muted-foreground">
            {tile.title}
          </Text>
          <Text type="heading" weight="bold" as="p">
            {tile.value}
          </Text>
        </div>
        <div className={cn("p-2 rounded-lg bg-muted", tile.color)}>
          {tile.icon}
        </div>
      </div>
      {tile.trend && (
        <div className="flex items-center gap-1 text-sm">
          <TrendingUp
            className={cn(
              "h-4 w-4",
              tile.trend.isPositive
                ? "text-green-500"
                : "text-red-500 rotate-180",
            )}
          />
          <span
            className={cn(
              "font-medium",
              tile.trend.isPositive ? "text-green-500" : "text-red-500",
            )}
          >
            {tile.trend.value}%
          </span>
          <Text as="span" className="text-muted-foreground">
            vs last month
          </Text>
        </div>
      )}
      {isEditMode && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Badge variant="secondary" className="text-xs">
            Drag to reorder
          </Badge>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Demo Component
// ============================================================================

export function GridStackDemo() {
  // Edit mode demo (interactive)
  const [editableTiles, setEditableTiles] =
    useState<DashboardTile[]>(initialTiles);
  const [editableTilesSnapshot, setEditableTilesSnapshot] =
    useState<DashboardTile[]>(initialTiles);
  const [isEditMode, setIsEditMode] = useState(false);
  const [shouldReload, setShouldReload] = useState(false);

  // Check if there are unsaved changes
  const hasChanges = useMemo(() => {
    return (
      JSON.stringify(editableTiles) !== JSON.stringify(editableTilesSnapshot)
    );
  }, [editableTiles, editableTilesSnapshot]);

  const handleEdit = () => {
    setEditableTilesSnapshot([...editableTiles]);
    setIsEditMode(true);
  };

  const handleSave = () => {
    console.log("Saving new layout:", editableTiles);
    setEditableTilesSnapshot([...editableTiles]);
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setShouldReload(true);
    setEditableTiles([...editableTilesSnapshot]);
    setIsEditMode(false);
    // Reset reload flag after state update
    setTimeout(() => setShouldReload(false), 0);
  };

  const handleItemsChange = (newItems: DashboardTile[]) => {
    setEditableTiles(newItems);
    setShouldReload(false);
  };

  return (
    <div className="space-y-8">
      {/* Edit Mode Example */}
      <div className="space-y-3">
        <div>
          <Text
            type="body"
            weight="medium"
            as="h4"
            className="text-muted-foreground"
          >
            Edit Mode (Interactive)
          </Text>
          <Text type="caption" className="text-muted-foreground mt-1">
            Click &quot;Edit Layout&quot; to enable drag-and-drop reordering and
            resizing. Changes are saved only when you click &quot;Save&quot;.
            Click &quot;Cancel&quot; to discard changes.
          </Text>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Customizable Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <ControlButtons
              isEditMode={isEditMode}
              hasChanges={hasChanges}
              onEdit={handleEdit}
              onSave={handleSave}
              onCancel={handleCancel}
            />
            <GridStackTiles
              items={editableTiles}
              onItemsChange={handleItemsChange}
              isEditMode={isEditMode}
              shouldReload={shouldReload}
              renderTile={(tile) => renderDashboardTile(tile, isEditMode)}
              tileClassName="bg-background"
            />
          </CardContent>
        </Card>
      </div>

      {/* Different Sizes Example */}
      <div className="space-y-3">
        <div>
          <Text
            type="body"
            weight="medium"
            as="h4"
            className="text-muted-foreground"
          >
            Different Tile Sizes
          </Text>
          <Text type="caption" className="text-muted-foreground mt-1">
            Tiles can span multiple columns and rows. The grid configuration
            controls minimum and maximum sizes.
          </Text>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-16 h-8 bg-blue-100 rounded border-2 border-blue-400" />
                <span>1x1 tile (1 column × 1 row)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-8 bg-green-100 rounded border-2 border-green-400" />
                <span>2x1 tile (2 columns × 1 row)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-48 h-16 bg-purple-100 rounded border-2 border-purple-400" />
                <span>3x2 tile (3 columns × 2 rows)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
