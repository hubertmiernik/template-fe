import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { Toggle } from './toggle';

const meta = {
  title: 'Buttons & Actions/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'Toggle variant',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'Toggle size',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Toggle',
  },
};

export const Outline: Story = {
  args: {
    children: 'Toggle',
    variant: 'outline',
  },
};

export const Small: Story = {
  args: {
    children: 'Toggle',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    children: 'Toggle',
    size: 'lg',
  },
};

export const WithIcon: Story = {
  args: {
    children: <Bold />,
    'aria-label': 'Toggle bold',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Toggle',
    disabled: true,
  },
};

export const Interactive: Story = {
  render: () => {
    const [pressed, setPressed] = useState(false);
    return (
      <div className="space-y-4">
        <Toggle pressed={pressed} onPressedChange={setPressed} aria-label="Toggle bold">
          <Bold />
        </Toggle>
        <p className="text-sm text-muted-foreground">
          State: {pressed ? 'Pressed' : 'Not pressed'}
        </p>
      </div>
    );
  },
};

export const TextFormatting: Story = {
  render: () => {
    const [bold, setBold] = useState(false);
    const [italic, setItalic] = useState(false);
    const [underline, setUnderline] = useState(false);

    return (
      <div className="space-y-4">
        <div className="flex gap-1">
          <Toggle
            pressed={bold}
            onPressedChange={setBold}
            aria-label="Toggle bold"
          >
            <Bold />
          </Toggle>
          <Toggle
            pressed={italic}
            onPressedChange={setItalic}
            aria-label="Toggle italic"
          >
            <Italic />
          </Toggle>
          <Toggle
            pressed={underline}
            onPressedChange={setUnderline}
            aria-label="Toggle underline"
          >
            <Underline />
          </Toggle>
        </div>
        <p
          className="text-sm"
          style={{
            fontWeight: bold ? 'bold' : 'normal',
            fontStyle: italic ? 'italic' : 'normal',
            textDecoration: underline ? 'underline' : 'none',
          }}
        >
          Sample text with formatting
        </p>
      </div>
    );
  },
};

export const TextAlignment: Story = {
  render: () => {
    const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');

    return (
      <div className="space-y-4">
        <div className="flex gap-1">
          <Toggle
            pressed={alignment === 'left'}
            onPressedChange={() => setAlignment('left')}
            aria-label="Align left"
          >
            <AlignLeft />
          </Toggle>
          <Toggle
            pressed={alignment === 'center'}
            onPressedChange={() => setAlignment('center')}
            aria-label="Align center"
          >
            <AlignCenter />
          </Toggle>
          <Toggle
            pressed={alignment === 'right'}
            onPressedChange={() => setAlignment('right')}
            aria-label="Align right"
          >
            <AlignRight />
          </Toggle>
        </div>
        <div className="w-64 p-4 border rounded-md">
          <p className="text-sm" style={{ textAlign: alignment }}>
            This text alignment changes based on the selected toggle.
          </p>
        </div>
      </div>
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <Toggle variant="default">
          <Bold />
        </Toggle>
        <Toggle variant="outline">
          <Bold />
        </Toggle>
      </div>
      <div className="flex gap-2">
        <Toggle size="sm">Small</Toggle>
        <Toggle size="default">Default</Toggle>
        <Toggle size="lg">Large</Toggle>
      </div>
    </div>
  ),
};

export const OutlineVariant: Story = {
  render: () => (
    <div className="flex gap-1">
      <Toggle variant="outline" aria-label="Toggle bold">
        <Bold />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle italic">
        <Italic />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle underline">
        <Underline />
      </Toggle>
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle>
        <Bold />
        Bold
      </Toggle>
      <Toggle>
        <Italic />
        Italic
      </Toggle>
      <Toggle>
        <Underline />
        Underline
      </Toggle>
    </div>
  ),
};
