import type { Meta, StoryObj } from "@storybook/react-vite";
import Sidebar from "./Sidebar";
import { exampleMenuItems } from "./exampleMenuItems";
import type { SidebarLogo } from "./types";
import { Text } from "@/components/ui/text";

// Simple logo components for demonstration
const ExpandedLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
      <Text type="body" weight="bold" className="text-primary-foreground">
        R
      </Text>
    </div>
    <Text type="body" weight="semibold">
      Raidoo
    </Text>
  </div>
);

const CollapsedLogo = () => (
  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
    <Text type="body" weight="bold" className="text-primary-foreground">
      R
    </Text>
  </div>
);

const defaultLogo: SidebarLogo = {
  expanded: <ExpandedLogo />,
  collapsed: <CollapsedLogo />,
};

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    onNavigate: {
      description: "Callback fired when user navigates to a link",
    },
    onAction: {
      description: "Callback fired when user clicks an action item",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
  decorators: [
    (Story) => (
      <div className="h-screen flex">
        <Story />
        <div className="flex-1 p-8 bg-background">
          <Text type="title" weight="bold" as="h1" className="mb-4">
            Main Content Area
          </Text>
          <Text type="body" className="text-muted-foreground">
            This is the main content area. The sidebar on the left can be
            collapsed and expanded.
          </Text>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default sidebar with all features
export const Default: Story = {
  args: {
    logo: defaultLogo,
    menuItems: exampleMenuItems,
    onNavigate: (path) => console.log("Navigate to:", path),
    onAction: (actionId) => console.log("Action triggered:", actionId),
  },
};
