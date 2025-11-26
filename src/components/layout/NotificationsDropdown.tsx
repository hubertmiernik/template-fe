import { Bell, CheckCheck, FileText, MessageSquare, UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  time: string;
  unread: boolean;
};

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "New message",
    description: "You have a new message from John Doe",
    icon: MessageSquare,
    time: "5m ago",
    unread: true,
  },
  {
    id: "2",
    title: "New follower",
    description: "Sarah Smith started following you",
    icon: UserPlus,
    time: "1h ago",
    unread: true,
  },
  {
    id: "3",
    title: "Document updated",
    description: "Project proposal has been updated",
    icon: FileText,
    time: "3h ago",
    unread: false,
  },
];

export function NotificationsDropdown() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 size-5 p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <Text type="body" weight="semibold">
            Notifications
          </Text>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="h-auto p-0 text-xs"
            >
              <CheckCheck className="size-3 mr-1" />
              Mark all as read
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-[300px] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Bell className="size-8 text-muted-foreground mb-2" />
              <Text type="body" className="text-muted-foreground">
                No notifications
              </Text>
            </div>
          ) : (
            notifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <DropdownMenuItem
                  key={notification.id}
                  className={cn(
                    "flex flex-col items-start gap-1 p-3 cursor-pointer",
                    notification.unread && "bg-accent/50"
                  )}
                >
                  <div className="flex items-start gap-2 w-full">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Icon className="size-4 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Text
                        type="body"
                        weight={notification.unread ? "semibold" : "normal"}
                        className="text-sm leading-none"
                      >
                        {notification.title}
                      </Text>
                      <Text
                        type="caption"
                        className="text-muted-foreground leading-snug"
                      >
                        {notification.description}
                      </Text>
                      <Text
                        type="caption"
                        className="text-muted-foreground text-xs"
                      >
                        {notification.time}
                      </Text>
                    </div>
                    {notification.unread && (
                      <div className="size-2 rounded-full bg-primary mt-1" />
                    )}
                  </div>
                </DropdownMenuItem>
              );
            })
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
