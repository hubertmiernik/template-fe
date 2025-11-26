import { useState } from "react";
import {
  SortableList,
  SortableHandle,
  useSortableItem,
} from "@/components/ui/sortable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image, Star, TrendingUp, Users, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Text } from "@/components/ui/text";

// ============================================================================
// Sample Data Types
// ============================================================================

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  assignee: string;
}

interface Feature {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  status: "active" | "pending" | "completed";
}

interface ImageItem {
  id: string;
  url: string;
  title: string;
  size: string;
}

// ============================================================================
// Sample Data
// ============================================================================

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Design new landing page",
    description: "Create mockups and prototypes for the new marketing site",
    priority: "high",
    assignee: "Sarah Chen",
  },
  {
    id: "task-2",
    title: "Implement user authentication",
    description: "Add OAuth2 and JWT-based authentication system",
    priority: "high",
    assignee: "Mike Johnson",
  },
  {
    id: "task-3",
    title: "Write API documentation",
    description: "Document all REST endpoints with examples",
    priority: "medium",
    assignee: "Emily Rodriguez",
  },
  {
    id: "task-4",
    title: "Optimize database queries",
    description: "Improve performance of slow queries in production",
    priority: "medium",
    assignee: "David Kim",
  },
  {
    id: "task-5",
    title: "Update dependencies",
    description: "Upgrade npm packages to latest stable versions",
    priority: "low",
    assignee: "Alex Turner",
  },
];

const initialFeatures: Feature[] = [
  {
    id: "feature-1",
    name: "Analytics",
    icon: <TrendingUp className="h-5 w-5" />,
    description: "Track user behavior and metrics",
    status: "active",
  },
  {
    id: "feature-2",
    name: "Team Collaboration",
    icon: <Users className="h-5 w-5" />,
    description: "Work together seamlessly",
    status: "active",
  },
  {
    id: "feature-3",
    name: "Calendar Integration",
    icon: <Calendar className="h-5 w-5" />,
    description: "Sync with Google Calendar",
    status: "pending",
  },
  {
    id: "feature-4",
    name: "Advanced Reporting",
    icon: <Star className="h-5 w-5" />,
    description: "Generate detailed reports",
    status: "completed",
  },
];

const initialImages: ImageItem[] = [
  {
    id: "img-1",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
    title: "Abstract Art",
    size: "1.2 MB",
  },
  {
    id: "img-2",
    url: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400",
    title: "Mountain View",
    size: "2.4 MB",
  },
  {
    id: "img-3",
    url: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400",
    title: "Ocean Waves",
    size: "1.8 MB",
  },
  {
    id: "img-4",
    url: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400",
    title: "City Lights",
    size: "3.1 MB",
  },
  {
    id: "img-5",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
    title: "Forest Path",
    size: "2.2 MB",
  },
  {
    id: "img-6",
    url: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400",
    title: "Desert Dunes",
    size: "1.9 MB",
  },
];

// ============================================================================
// Task Card Component (using SortableItem and useSortableItem)
// ============================================================================

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task }: TaskCardProps) {
  const { isDragging, isOtherDragging } = useSortableItem();

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <Card
      className={cn(
        "overflow-hidden",
        isDragging && "shadow-2xl scale-105",
        isOtherDragging && "opacity-50",
      )}
    >
      <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-3">
        <SortableHandle className="mt-1" />
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">{task.title}</CardTitle>
            <div
              className={cn(
                "h-2 w-2 rounded-full",
                getPriorityColor(task.priority),
              )}
            />
          </div>
          <CardDescription className="text-xs">
            {task.description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pt-0 pb-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Assigned to {task.assignee}</span>
          <Badge variant="secondary" className="text-xs">
            {task.priority}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// Feature Card Component
// ============================================================================

interface FeatureCardProps {
  feature: Feature;
}

function FeatureCard({ feature }: FeatureCardProps) {
  const { isDragging } = useSortableItem();

  const getStatusVariant = (status: Feature["status"]) => {
    switch (status) {
      case "active":
        return "default";
      case "pending":
        return "secondary";
      case "completed":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <Card
      className={cn(
        "w-48 flex-shrink-0",
        isDragging && "scale-110 shadow-xl",
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="p-2 bg-primary/10 rounded-md text-primary">
            {feature.icon}
          </div>
          <Badge variant={getStatusVariant(feature.status)}>
            {feature.status}
          </Badge>
        </div>
        <CardTitle className="text-sm mt-3">{feature.name}</CardTitle>
        <CardDescription className="text-xs">
          {feature.description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

// ============================================================================
// Image Card Component
// ============================================================================

interface ImageCardProps {
  img: ImageItem;
}

function ImageCard({ img }: ImageCardProps) {
  const { isDragging, isOtherDragging } = useSortableItem();

  return (
    <Card
      className={cn(
        "overflow-hidden group",
        isDragging && "shadow-2xl ring-2 ring-primary",
        isOtherDragging && "opacity-40",
      )}
    >
      <div className="relative aspect-video bg-muted">
        <img
          src={img.url}
          alt={img.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <SortableHandle className="bg-white/90 hover:bg-white rounded-md" />
        </div>
      </div>
      <CardHeader className="p-3">
        <div className="flex items-center gap-2">
          <Image className="h-3.5 w-3.5 text-muted-foreground" />
          <CardTitle className="text-xs font-medium">{img.title}</CardTitle>
        </div>
        <CardDescription className="text-xs">{img.size}</CardDescription>
      </CardHeader>
    </Card>
  );
}

// ============================================================================
// Demo Component
// ============================================================================

export function SortableDemo() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [features, setFeatures] = useState<Feature[]>(initialFeatures);
  const [images, setImages] = useState<ImageItem[]>(initialImages);

  return (
    <div className="space-y-8">
      {/* Vertical List - Task Cards */}
      <div className="space-y-3">
        <div>
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Vertical Sortable List
          </Text>
          <Text type="caption" className="text-muted-foreground mt-1">
            Drag task cards to reorder them. Uses vertical axis restriction and
            drag handle.
          </Text>
        </div>
        <div className="max-w-2xl">
          <SortableList
            items={tasks}
            onReorder={setTasks}
            getItemId={(task) => task.id}
            strategy="vertical"
            gap="sm"
            renderItem={(task) => <TaskCard task={task} />}
          />
        </div>
      </div>

      {/* Horizontal List - Feature Chips */}
      <div className="space-y-3">
        <div>
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Horizontal Sortable List
          </Text>
          <Text type="caption" className="text-muted-foreground mt-1">
            Drag feature cards horizontally. Restricted to horizontal axis with
            smooth scrolling.
          </Text>
        </div>
        <div className="w-full overflow-x-auto pb-2">
          <SortableList
            items={features}
            onReorder={setFeatures}
            getItemId={(feature) => feature.id}
            strategy="horizontal"
            gap="md"
            className="min-w-max"
            renderItem={(feature) => <FeatureCard feature={feature} />}
          />
        </div>
      </div>

      {/* Grid Layout - Image Gallery */}
      <div className="space-y-3">
        <div>
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Grid Sortable Layout
          </Text>
          <Text type="caption" className="text-muted-foreground mt-1">
            Drag images to reorder in a responsive grid. Works in all
            directions.
          </Text>
        </div>
        <SortableList
          items={images}
          onReorder={setImages}
          getItemId={(img) => img.id}
          strategy="grid"
          gap="md"
          restrictAxis={false}
          renderItem={(img) => <ImageCard img={img} />}
        />
      </div>
    </div>
  );
}
