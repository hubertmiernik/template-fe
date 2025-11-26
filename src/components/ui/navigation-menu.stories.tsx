import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './navigation-menu';

const meta = {
  title: 'Navigation/NavigationMenu',
  component: NavigationMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 w-96">
              <li>
                <NavigationMenuLink href="#" className="block select-none space-y-1 rounded-md p-3 hover:bg-accent">
                  <div className="text-sm font-medium">Product A</div>
                  <p className="text-sm text-muted-foreground">Description for Product A</p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="block select-none space-y-1 rounded-md p-3 hover:bg-accent">
                  <div className="text-sm font-medium">Product B</div>
                  <p className="text-sm text-muted-foreground">Description for Product B</p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>About</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 w-96">
              <li>
                <NavigationMenuLink href="#" className="block select-none space-y-1 rounded-md p-3 hover:bg-accent">
                  <div className="text-sm font-medium">Our Story</div>
                  <p className="text-sm text-muted-foreground">Learn about our journey</p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
