import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './textarea';
import { Label } from './label';

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    rows: {
      control: 'number',
      description: 'Number of rows',
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter your message...',
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="w-80 space-y-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Type your message here..." />
    </div>
  ),
};

export const WithRows: Story = {
  args: {
    placeholder: 'Enter your message...',
    rows: 6,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: 'This is a pre-filled textarea with some content that demonstrates how the component looks with actual text.',
  },
};

export const FormExample: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Tell us about your project..."
          rows={4}
        />
        <p className="text-sm text-muted-foreground">
          Provide a brief description of your project (max 500 characters)
        </p>
      </div>
    </div>
  ),
};

export const Resizable: Story = {
  render: () => (
    <div className="w-80 space-y-2">
      <Label htmlFor="resizable">Resizable Textarea</Label>
      <Textarea
        id="resizable"
        placeholder="This textarea can be resized..."
        className="resize-y"
      />
    </div>
  ),
};

export const NonResizable: Story = {
  render: () => (
    <div className="w-80 space-y-2">
      <Label htmlFor="non-resizable">Non-Resizable Textarea</Label>
      <Textarea
        id="non-resizable"
        placeholder="This textarea cannot be resized..."
        className="resize-none"
      />
    </div>
  ),
};
