import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox } from './checkbox';
import { Label } from './label';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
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
} satisfies Meta<typeof Checkbox>;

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

export const Indeterminate: Story = {
  args: {
    checked: 'indeterminate',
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
      <Checkbox id="terms" />
      <Label htmlFor="terms" className="cursor-pointer">
        Accept terms and conditions
      </Label>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="interactive"
            checked={checked}
            onCheckedChange={(value) => setChecked(value === true)}
          />
          <Label htmlFor="interactive" className="cursor-pointer">
            Interactive checkbox
          </Label>
        </div>
        <p className="text-sm text-muted-foreground">
          State: {checked ? 'Checked' : 'Unchecked'}
        </p>
      </div>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [newsletter, setNewsletter] = useState(true);
    const [marketing, setMarketing] = useState(false);

    return (
      <div className="w-80 space-y-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="accept"
              checked={acceptTerms}
              onCheckedChange={(value) => setAcceptTerms(value === true)}
            />
            <Label htmlFor="accept" className="cursor-pointer">
              I accept the terms and conditions
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="newsletter"
              checked={newsletter}
              onCheckedChange={(value) => setNewsletter(value === true)}
            />
            <Label htmlFor="newsletter" className="cursor-pointer">
              Subscribe to newsletter
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="marketing"
              checked={marketing}
              onCheckedChange={(value) => setMarketing(value === true)}
            />
            <Label htmlFor="marketing" className="cursor-pointer">
              Receive marketing emails
            </Label>
          </div>
        </div>
      </div>
    );
  },
};

export const WithDescription: Story = {
  render: () => (
    <div className="flex items-start space-x-2">
      <Checkbox id="description" className="mt-1" />
      <div className="grid gap-1.5 leading-none">
        <Label htmlFor="description" className="cursor-pointer">
          Use different settings for my mobile devices
        </Label>
        <p className="text-sm text-muted-foreground">
          You can manage your mobile notifications in the mobile settings page.
        </p>
      </div>
    </div>
  ),
};
