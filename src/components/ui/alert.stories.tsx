import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from './alert';

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
      description: 'Alert variant',
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Alert className="w-96">
      <Info className="w-4 h-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-96">
      <AlertCircle className="w-4 h-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
  ),
};

export const Success: Story = {
  render: () => (
    <Alert className="w-96">
      <CheckCircle2 className="w-4 h-4" />
      <AlertTitle>Success!</AlertTitle>
      <AlertDescription>
        Your changes have been saved successfully.
      </AlertDescription>
    </Alert>
  ),
};

export const Warning: Story = {
  render: () => (
    <Alert className="w-96">
      <AlertTriangle className="w-4 h-4" />
      <AlertTitle>Warning</AlertTitle>
      <AlertDescription>
        This action cannot be undone. Please proceed with caution.
      </AlertDescription>
    </Alert>
  ),
};

export const WithoutDescription: Story = {
  render: () => (
    <Alert className="w-96">
      <Info className="w-4 h-4" />
      <AlertTitle>This alert has only a title, no description.</AlertTitle>
    </Alert>
  ),
};

export const WithoutIcon: Story = {
  render: () => (
    <Alert className="w-96">
      <AlertTitle>No Icon Alert</AlertTitle>
      <AlertDescription>
        This alert does not have an icon, just title and description.
      </AlertDescription>
    </Alert>
  ),
};

export const WithList: Story = {
  render: () => (
    <Alert variant="destructive" className="w-96">
      <AlertCircle className="w-4 h-4" />
      <AlertTitle>Unable to process your payment</AlertTitle>
      <AlertDescription>
        <p>Please verify your billing information and try again:</p>
        <ul className="list-inside list-disc text-sm mt-2">
          <li>Check your card details</li>
          <li>Ensure sufficient funds</li>
          <li>Verify billing address</li>
        </ul>
      </AlertDescription>
    </Alert>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <Alert>
        <Info className="w-4 h-4" />
        <AlertTitle>Information</AlertTitle>
        <AlertDescription>
          This is an informational message.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircle className="w-4 h-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          This is an error message.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const LongDescription: Story = {
  render: () => (
    <Alert className="w-96">
      <Info className="w-4 h-4" />
      <AlertTitle>Important Update</AlertTitle>
      <AlertDescription>
        We have made significant improvements to our service. This update includes
        enhanced security features, better performance, and a more intuitive
        user interface. Please review the changes and update your settings
        accordingly to ensure optimal experience.
      </AlertDescription>
    </Alert>
  ),
};

export const Minimal: Story = {
  render: () => (
    <Alert className="w-96">
      <AlertDescription>
        This is a minimal alert with only a description.
      </AlertDescription>
    </Alert>
  ),
};
