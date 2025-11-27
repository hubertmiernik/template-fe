import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check, X, AlertCircle, Info } from 'lucide-react';
import { Badge } from './badge';
import { Text } from './text';

const meta = {
  title: 'Buttons & Actions/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
      description: 'Badge variant',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as child element',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
    variant: 'default',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
};

export const Destructive: Story = {
  args: {
    children: 'Destructive',
    variant: 'destructive',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
};

export const WithIconLeft: Story = {
  render: () => (
    <Badge>
      <Check />
      Success
    </Badge>
  ),
};

export const WithIconRight: Story = {
  render: () => (
    <Badge variant="destructive">
      Error
      <X />
    </Badge>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>
        <Check />
      </Badge>
      <Badge variant="destructive">
        <X />
      </Badge>
      <Badge variant="secondary">
        <Info />
      </Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>
        <Check />
        Active
      </Badge>
      <Badge variant="secondary">
        <Info />
        Pending
      </Badge>
      <Badge variant="destructive">
        <X />
        Inactive
      </Badge>
      <Badge variant="outline">
        <AlertCircle />
        Warning
      </Badge>
    </div>
  ),
};

export const CountBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex items-center gap-2">
        <Text as="span" type="body">Messages</Text>
        <Badge>3</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Text as="span" type="body">Notifications</Text>
        <Badge variant="destructive">12</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Text as="span" type="body">Updates</Text>
        <Badge variant="secondary">2</Badge>
      </div>
    </div>
  ),
};

export const CategoryBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Technology</Badge>
      <Badge variant="secondary">Design</Badge>
      <Badge variant="outline">Marketing</Badge>
      <Badge variant="default">Development</Badge>
      <Badge variant="secondary">Business</Badge>
    </div>
  ),
};

export const AsLink: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge asChild>
        <a href="/example" className="cursor-pointer">
          Clickable
        </a>
      </Badge>
      <Badge variant="secondary" asChild>
        <a href="/example" className="cursor-pointer">
          Link Badge
        </a>
      </Badge>
    </div>
  ),
};

export const InlineText: Story = {
  render: () => (
    <p className="text-sm">
      This is some text with an{' '}
      <Badge variant="secondary">inline badge</Badge>{' '}
      embedded in it.
    </p>
  ),
};

export const VariousIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>
        <Check />
        Completed
      </Badge>
      <Badge variant="destructive">
        <X />
        Failed
      </Badge>
      <Badge variant="secondary">
        <Info />
        Info
      </Badge>
      <Badge variant="outline">
        <AlertCircle />
        Alert
      </Badge>
    </div>
  ),
};

export const NumberBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>1</Badge>
      <Badge variant="secondary">5</Badge>
      <Badge variant="destructive">99+</Badge>
      <Badge variant="outline">New</Badge>
    </div>
  ),
};
