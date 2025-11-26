import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DataTable,
  createSelectionColumn,
  createExpandColumn,
  createSortableHeader,
} from './data-table';
import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from './badge';
import { Button } from './button';
import { Text } from './text';
import { Mail } from 'lucide-react';

// Payment type for basic examples
type Payment = {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
};

// Person type for advanced examples
type Person = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  subRows?: Person[];
};

// Product type for pagination example
type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
};

// Sample data - Payments
const paymentData: Payment[] = [
  { id: 'm5gr84i9', amount: 316, status: 'success', email: 'ken99@yahoo.com' },
  { id: '3u1reuv4', amount: 242, status: 'success', email: 'Abe45@gmail.com' },
  { id: 'derv1ws0', amount: 837, status: 'processing', email: 'Monserrat44@gmail.com' },
  { id: '5kma53ae', amount: 874, status: 'success', email: 'Silas22@gmail.com' },
  { id: 'bhqecj4p', amount: 721, status: 'failed', email: 'carmella@hotmail.com' },
];

// Sample data - People
const peopleData: Person[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'Editor',
    status: 'active',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Viewer',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'Editor',
    status: 'pending',
  },
  {
    id: '5',
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    role: 'Admin',
    status: 'active',
  },
];

// Sample data - Nested People for expanding rows
const nestedPeopleData: Person[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Team Lead',
    status: 'active',
    subRows: [
      {
        id: '1-1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        role: 'Developer',
        status: 'active',
      },
      {
        id: '1-2',
        name: 'Bob Smith',
        email: 'bob@example.com',
        role: 'Designer',
        status: 'active',
        subRows: [
          {
            id: '1-2-1',
            name: 'Charlie Brown',
            email: 'charlie@example.com',
            role: 'Junior Designer',
            status: 'pending',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Jane Wilson',
    email: 'jane@example.com',
    role: 'Team Lead',
    status: 'active',
    subRows: [
      {
        id: '2-1',
        name: 'David Lee',
        email: 'david@example.com',
        role: 'Developer',
        status: 'inactive',
      },
    ],
  },
];

// Sample data - Products for pagination
const productData: Product[] = Array.from({ length: 25 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: `Product ${i + 1}`,
  category: ['Electronics', 'Clothing', 'Food', 'Books'][i % 4],
  price: Math.floor(Math.random() * 1000) + 10,
  stock: Math.floor(Math.random() * 100),
  status:
    Math.random() > 0.7
      ? 'out-of-stock'
      : Math.random() > 0.5
        ? 'low-stock'
        : 'in-stock',
}));

// Column definitions - Basic Payments
const basicPaymentColumns: ColumnDef<Payment>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);
      return <div className="font-medium">{formatted}</div>;
    },
  },
];

// Column definitions - Basic People
const basicPeopleColumns: ColumnDef<Person>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'role',
    header: 'Role',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge
          variant={
            status === 'active'
              ? 'default'
              : status === 'inactive'
                ? 'secondary'
                : 'outline'
          }
        >
          {status}
        </Badge>
      );
    },
  },
];

// Column definitions - Sortable People
const sortablePeopleColumns: ColumnDef<Person>[] = [
  {
    accessorKey: 'name',
    header: createSortableHeader('Name'),
  },
  {
    accessorKey: 'email',
    header: createSortableHeader('Email'),
  },
  {
    accessorKey: 'role',
    header: createSortableHeader('Role'),
  },
  {
    accessorKey: 'status',
    header: createSortableHeader('Status'),
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge
          variant={
            status === 'active'
              ? 'default'
              : status === 'inactive'
                ? 'secondary'
                : 'outline'
          }
        >
          {status}
        </Badge>
      );
    },
  },
];

// Column definitions - Selectable People
const selectablePeopleColumns: ColumnDef<Person>[] = [
  createSelectionColumn<Person>(),
  ...basicPeopleColumns,
  {
    id: 'actions',
    cell: () => {
      return (
        <Button variant="ghost" size="icon-sm">
          <Mail className="h-4 w-4" />
        </Button>
      );
    },
  },
];

// Column definitions - Expandable People
const expandablePeopleColumns: ColumnDef<Person>[] = [
  createExpandColumn<Person>(),
  ...basicPeopleColumns,
];

// Column definitions - Products
const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: createSortableHeader('Product'),
  },
  {
    accessorKey: 'category',
    header: createSortableHeader('Category'),
  },
  {
    accessorKey: 'price',
    header: createSortableHeader('Price'),
    cell: ({ row }) => {
      const price = row.getValue('price') as number;
      return `$${price.toFixed(2)}`;
    },
  },
  {
    accessorKey: 'stock',
    header: createSortableHeader('Stock'),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge
          variant={
            status === 'in-stock'
              ? 'default'
              : status === 'low-stock'
                ? 'outline'
                : 'secondary'
          }
        >
          {status.replace('-', ' ')}
        </Badge>
      );
    },
  },
];

// Column definitions - Full Featured
type TransformedProduct = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

const fullFeaturedColumns: ColumnDef<TransformedProduct>[] = [
  createSelectionColumn<TransformedProduct>(),
  {
    accessorKey: 'name',
    header: createSortableHeader('Name'),
  },
  {
    accessorKey: 'email',
    header: createSortableHeader('Email'),
  },
  {
    accessorKey: 'role',
    header: createSortableHeader('Role'),
  },
  {
    accessorKey: 'status',
    header: createSortableHeader('Status'),
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge variant={status === 'active' ? 'default' : 'secondary'}>
          {status}
        </Badge>
      );
    },
  },
];

const fullFeaturedData: TransformedProduct[] = productData.map((p) => ({
  id: p.id,
  name: p.name,
  email: `${p.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
  role: p.category,
  status: p.status === 'in-stock' ? 'active' : 'inactive',
}));

const meta = {
  title: 'Data Display/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={basicPaymentColumns}
      data={paymentData}
      caption="A list of recent payments"
    />
  ),
};

export const WithPagination: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={productColumns}
      data={productData}
      enablePagination
      enableSorting
      defaultPageSize={5}
      pageSizeOptions={[5, 10, 20]}
      caption="Product inventory with pagination"
    />
  ),
};

export const WithRowSelection: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={selectablePeopleColumns}
      data={peopleData}
      enableRowSelection
      onRowSelectionChange={(rows) => {
        console.log('Selected rows:', rows);
      }}
      caption="Select users with checkboxes"
    />
  ),
};

export const WithSorting: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={sortablePeopleColumns}
      data={peopleData}
      enableSorting
      caption="Click column headers to sort"
    />
  ),
};

export const WithExpandingRows: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={expandablePeopleColumns}
      data={peopleData}
      enableExpanding
      renderExpandedContent={(row) => {
        const person = row.original as Person;
        return (
          <div className="space-y-3">
            <div className="rounded-lg border bg-card p-4">
              <h5 className="text-sm font-semibold mb-2">
                Additional Details for {person.name}
              </h5>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <Text as="span" weight="medium">User ID:</Text> {person.id}
                </p>
                <p>
                  <Text as="span" weight="medium">Email:</Text> {person.email}
                </p>
                <p>
                  <Text as="span" weight="medium">Role:</Text> {person.role}
                </p>
                <p>
                  <Text as="span" weight="medium">Status:</Text> {person.status}
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="default">
                  Edit User
                </Button>
                <Button size="sm" variant="outline">
                  View Profile
                </Button>
              </div>
            </div>
          </div>
        );
      }}
      caption="Click arrows to expand rows and see details"
    />
  ),
};

export const WithNestedRows: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={expandablePeopleColumns}
      data={nestedPeopleData}
      enableExpanding
      getSubRows={(row) => (row as Person).subRows}
      caption="Hierarchical data with nested rows"
    />
  ),
};

export const FullFeatured: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={fullFeaturedColumns}
      data={fullFeaturedData}
      enablePagination
      enableSorting
      enableRowSelection
      defaultPageSize={10}
      caption="All features combined: pagination, sorting, and row selection"
    />
  ),
};

export const LoadingState: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={basicPeopleColumns}
      data={[]}
      isLoading
      caption="Loading data..."
    />
  ),
};

export const EmptyState: Story = {
  args: {} as any,
  render: () => (
    <DataTable
      columns={basicPeopleColumns}
      data={[]}
      emptyMessage="No users found. Try adding some!"
      caption="Empty table with custom message"
    />
  ),
};
