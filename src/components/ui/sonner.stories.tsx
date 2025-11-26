import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';
import { Button } from './button';
import { Toaster } from './sonner';

// Singleton Toaster using Portal - ensures only ONE instance exists
const TOASTER_ROOT_ID = 'storybook-global-toaster';

const SingletonToaster = () => {
  // Use lazy initializer to avoid setState in useEffect
  const [portalRoot] = useState<HTMLElement | null>(() => {
    if (typeof document === 'undefined') return null;

    // Get or create the portal root
    let root = document.getElementById(TOASTER_ROOT_ID);
    if (!root) {
      root = document.createElement('div');
      root.id = TOASTER_ROOT_ID;
      document.body.appendChild(root);
    }

    return root;
  });

  if (!portalRoot) return null;

  // Only render Toaster if it doesn't already exist in the portal
  if (portalRoot.children.length > 0) return null;

  return createPortal(
    <Toaster richColors position="top-center" />,
    portalRoot
  );
};

const meta = {
  title: 'Feedback/Sonner (Toast)',
  component: Toaster,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <SingletonToaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('Event has been created', {
          description: 'Monday, January 3rd at 6:00pm',
        })
      }
    >
      Show Toast
    </Button>
  ),
};

export const Success: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast.success('Success!', {
          description: 'Your changes have been saved successfully.',
        })
      }
    >
      Show Success Toast
    </Button>
  ),
};

export const Error: Story = {
  render: () => (
    <Button
      variant="destructive"
      onClick={() =>
        toast.error('Error!', {
          description: 'Something went wrong. Please try again.',
        })
      }
    >
      Show Error Toast
    </Button>
  ),
};

export const Warning: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.warning('Warning!', {
          description: 'This action requires confirmation.',
        })
      }
    >
      Show Warning Toast
    </Button>
  ),
};

export const Info: Story = {
  render: () => (
    <Button
      variant="secondary"
      onClick={() =>
        toast.info('Info', {
          description: 'Here is some helpful information.',
        })
      }
    >
      Show Info Toast
    </Button>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('Event has been created', {
          action: {
            label: 'Undo',
            onClick: () => toast('Undo action performed'),
          },
        })
      }
    >
      Toast with Action
    </Button>
  ),
};

export const PromiseToast: Story = {
  render: () => (
    <Button
      onClick={() => {
        const promise = new Promise((resolve) =>
          setTimeout(() => resolve({ name: 'Success' }), 2000)
        );

        toast.promise(promise, {
          loading: 'Loading...',
          success: 'Data loaded successfully',
          error: 'Error loading data',
        });
      }}
    >
      Show Promise Toast
    </Button>
  ),
};

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => toast('Default toast')}>Default</Button>
      <Button onClick={() => toast.success('Success toast')}>Success</Button>
      <Button onClick={() => toast.error('Error toast')}>Error</Button>
      <Button onClick={() => toast.warning('Warning toast')}>Warning</Button>
      <Button onClick={() => toast.info('Info toast')}>Info</Button>
    </div>
  ),
};

export const CustomDuration: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('This toast lasts 10 seconds', {
          duration: 10000,
        })
      }
    >
      Long Duration Toast
    </Button>
  ),
};
