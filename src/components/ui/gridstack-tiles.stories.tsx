import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { GridStackTiles, type GridStackTileItem } from './gridstack-tiles';
import { Card, CardContent, CardHeader, CardTitle } from './card';

interface DashboardTile extends GridStackTileItem {
  title: string;
  value?: string;
}

const meta = {
  title: 'Advanced/GridStack',
  component: GridStackTiles,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof GridStackTiles>;

export default meta;
type Story = StoryObj<typeof meta>;

function DefaultExample() {
  const [tiles, setTiles] = useState<DashboardTile[]>([
    { id: '1', x: 0, y: 0, w: 2, h: 2, title: 'Tile 1' },
    { id: '2', x: 2, y: 0, w: 2, h: 2, title: 'Tile 2' },
    { id: '3', x: 0, y: 2, w: 4, h: 1, title: 'Tile 3' },
  ]);

  return (
    <div className="p-8">
      <GridStackTiles
        items={tiles}
        onItemsChange={setTiles}
        isEditMode={true}
        renderTile={(tile) => (
          <Card className="h-full">
            <CardHeader>
              <CardTitle>{tile.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Drag and resize to customize layout
              </p>
            </CardContent>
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

function DashboardExample() {
  const [tiles, setTiles] = useState<DashboardTile[]>([
    { id: '1', x: 0, y: 0, w: 2, h: 2, title: 'Total Users', value: '2,543' },
    { id: '2', x: 2, y: 0, w: 2, h: 2, title: 'Revenue', value: '$12,345' },
    { id: '3', x: 0, y: 2, w: 4, h: 2, title: 'Activity Chart' },
    { id: '4', x: 0, y: 4, w: 2, h: 2, title: 'Recent Orders', value: '145' },
    { id: '5', x: 2, y: 4, w: 2, h: 2, title: 'Conversion Rate', value: '3.2%' },
  ]);

  return (
    <div className="p-8">
      <GridStackTiles
        items={tiles}
        onItemsChange={setTiles}
        isEditMode={true}
        renderTile={(tile) => (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">{tile.title}</CardTitle>
            </CardHeader>
            <CardContent>
              {tile.value ? (
                <div className="text-3xl font-bold">{tile.value}</div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Chart content would go here
                </p>
              )}
            </CardContent>
          </Card>
        )}
      />
    </div>
  );
}

export const Dashboard: Story = {
  args: {} as any,
  render: () => <DashboardExample />,
};

function ReadOnlyExample() {
  const [tiles] = useState<DashboardTile[]>([
    { id: '1', x: 0, y: 0, w: 2, h: 2, title: 'Statistics', value: '1,234' },
    { id: '2', x: 2, y: 0, w: 2, h: 2, title: 'Performance', value: '89%' },
  ]);

  return (
    <div className="p-8">
      <GridStackTiles
        items={tiles}
        onItemsChange={() => {}}
        isEditMode={false}
        renderTile={(tile) => (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">{tile.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{tile.value}</div>
            </CardContent>
          </Card>
        )}
      />
    </div>
  );
}

export const ReadOnly: Story = {
  args: {} as any,
  render: () => <ReadOnlyExample />,
};
