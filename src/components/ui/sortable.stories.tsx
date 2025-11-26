import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SortableList, SortableHandle } from './sortable';
import { Card } from './card';

const meta = {
  title: 'Advanced/Sortable',
  component: SortableList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SortableList>;

export default meta;
type Story = StoryObj<typeof meta>;

function DefaultExample() {
  const [items, setItems] = useState([
    { id: '1', text: 'Item 1' },
    { id: '2', text: 'Item 2' },
    { id: '3', text: 'Item 3' },
    { id: '4', text: 'Item 4' },
    { id: '5', text: 'Item 5' },
  ]);

  return (
    <div className="w-96">
      <SortableList
        items={items}
        onReorder={setItems}
        getItemId={(item) => item.id}
        renderItem={(item) => (
          <Card className="p-4 flex items-center gap-2">
            <SortableHandle />
            <p className="text-sm">{item.text}</p>
          </Card>
        )}
      />
    </div>
  );
}

export const Default: Story = {
  args: {} as any,
  render: () => <DefaultExample />,
};

function WithoutHandleExample() {
  const [items, setItems] = useState([
    { id: '1', text: 'Item 1' },
    { id: '2', text: 'Item 2' },
    { id: '3', text: 'Item 3' },
  ]);

  return (
    <div className="w-96">
      <SortableList
        items={items}
        onReorder={setItems}
        getItemId={(item) => item.id}
        renderItem={(item) => (
          <Card className="p-4">
            <p className="text-sm">{item.text}</p>
          </Card>
        )}
      />
    </div>
  );
}

export const WithoutHandle: Story = {
  args: {} as any,
  render: () => <WithoutHandleExample />,
};

function HorizontalExample() {
  const [items, setItems] = useState([
    { id: '1', text: 'Item 1' },
    { id: '2', text: 'Item 2' },
    { id: '3', text: 'Item 3' },
  ]);

  return (
    <div className="w-full">
      <SortableList
        items={items}
        onReorder={setItems}
        getItemId={(item) => item.id}
        strategy="horizontal"
        renderItem={(item) => (
          <Card className="p-4 w-32">
            <p className="text-sm text-center">{item.text}</p>
          </Card>
        )}
      />
    </div>
  );
}

export const Horizontal: Story = {
  args: {} as any,
  render: () => <HorizontalExample />,
};

function GridExample() {
  const [items, setItems] = useState([
    { id: '1', text: 'Item 1' },
    { id: '2', text: 'Item 2' },
    { id: '3', text: 'Item 3' },
    { id: '4', text: 'Item 4' },
    { id: '5', text: 'Item 5' },
    { id: '6', text: 'Item 6' },
  ]);

  return (
    <div className="w-full max-w-2xl">
      <SortableList
        items={items}
        onReorder={setItems}
        getItemId={(item) => item.id}
        strategy="grid"
        renderItem={(item) => (
          <Card className="p-4 aspect-square flex items-center justify-center">
            <p className="text-sm">{item.text}</p>
          </Card>
        )}
      />
    </div>
  );
}

export const Grid: Story = {
  args: {} as any,
  render: () => <GridExample />,
};

function TaskListExample() {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Design homepage', status: 'In Progress' },
    { id: '2', title: 'Write documentation', status: 'Todo' },
    { id: '3', title: 'Review PR', status: 'Done' },
    { id: '4', title: 'Deploy to production', status: 'Todo' },
  ]);

  return (
    <div className="w-96">
      <SortableList
        items={tasks}
        onReorder={setTasks}
        getItemId={(item) => item.id}
        renderItem={(item) => (
          <Card className="p-4 flex items-center gap-3">
            <SortableHandle />
            <div className="flex-1">
              <h4 className="font-medium text-sm">{item.title}</h4>
              <p className="text-xs text-muted-foreground">{item.status}</p>
            </div>
          </Card>
        )}
      />
    </div>
  );
}

export const TaskList: Story = {
  args: {} as any,
  render: () => <TaskListExample />,
};
