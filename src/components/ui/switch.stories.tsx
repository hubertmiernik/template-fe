import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Switch } from './switch';
import { Label } from './label';

const meta = {
  title: 'Forms/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Checked state',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Checked: Story = {
  args: {
    checked: true,
  },
};

export const Unchecked: Story = {
  args: {
    checked: false,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    checked: true,
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode" className="cursor-pointer">
        Airplane Mode
      </Label>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [enabled, setEnabled] = useState(false);
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="interactive"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
          <Label htmlFor="interactive" className="cursor-pointer">
            Enable notifications
          </Label>
        </div>
        <p className="text-sm text-muted-foreground">
          State: {enabled ? 'Enabled' : 'Disabled'}
        </p>
      </div>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [notifications, setNotifications] = useState(true);
    const [marketing, setMarketing] = useState(false);
    const [security, setSecurity] = useState(true);

    return (
      <div className="w-80 space-y-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="notifications" className="cursor-pointer">
              Push Notifications
            </Label>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="marketing-switch" className="cursor-pointer">
              Marketing Emails
            </Label>
            <Switch
              id="marketing-switch"
              checked={marketing}
              onCheckedChange={setMarketing}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="security" className="cursor-pointer">
              Security Alerts
            </Label>
            <Switch
              id="security"
              checked={security}
              onCheckedChange={setSecurity}
            />
          </div>
        </div>
      </div>
    );
  },
};

export const WithDescription: Story = {
  render: () => {
    const [enabled, setEnabled] = useState(false);
    return (
      <div className="flex items-start justify-between w-96">
        <div className="space-y-0.5">
          <Label htmlFor="description-switch" className="cursor-pointer">
            Marketing emails
          </Label>
          <p className="text-sm text-muted-foreground">
            Receive emails about new products, features, and more.
          </p>
        </div>
        <Switch
          id="description-switch"
          checked={enabled}
          onCheckedChange={setEnabled}
        />
      </div>
    );
  },
};
