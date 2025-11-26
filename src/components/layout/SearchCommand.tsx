import {
  FileText,
  Home,
  LayoutDashboard,
  Search,
  Settings,
  User,
  Palette,
} from "lucide-react";
import { useNavigate } from "react-router";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

type SearchCommandProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchCommand({ open, onOpenChange }: SearchCommandProps) {
  const navigate = useNavigate();

  const handleSelect = (path: string) => {
    navigate(path);
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, actions, settings..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => handleSelect("/")}>
            <Home />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("/profile")}>
            <User />
            <span>Profile</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("/settings")}>
            <Settings />
            <span>Settings</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("/design-system")}>
            <Palette />
            <span>Design System</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem>
            <FileText />
            <span>Create New Document</span>
          </CommandItem>
          <CommandItem>
            <LayoutDashboard />
            <span>View Analytics</span>
          </CommandItem>
          <CommandItem>
            <Search />
            <span>Advanced Search</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
