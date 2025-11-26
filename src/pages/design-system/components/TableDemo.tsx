import type { ColumnDef } from "@tanstack/react-table";
import {
  DataTable,
  createSelectionColumn,
  createExpandColumn,
  createSortableHeader,
} from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { Text } from "@/components/ui/text";

// Sample data types
type Person = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  subRows?: Person[];
};

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "in-stock" | "low-stock" | "out-of-stock";
};

// Sample data
const samplePeople: Person[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Editor",
    status: "active",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Viewer",
    status: "inactive",
  },
  {
    id: "4",
    name: "Alice Brown",
    email: "alice@example.com",
    role: "Editor",
    status: "pending",
  },
  {
    id: "5",
    name: "Charlie Wilson",
    email: "charlie@example.com",
    role: "Admin",
    status: "active",
  },
];

const sampleProducts: Product[] = Array.from({ length: 25 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: `Product ${i + 1}`,
  category: ["Electronics", "Clothing", "Food", "Books"][i % 4],
  price: Math.floor(Math.random() * 1000) + 10,
  stock: Math.floor(Math.random() * 100),
  status:
    Math.random() > 0.7
      ? "out-of-stock"
      : Math.random() > 0.5
        ? "low-stock"
        : "in-stock",
}));

// Column definitions
const basicColumns: ColumnDef<Person>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          variant={
            status === "active"
              ? "default"
              : status === "inactive"
                ? "secondary"
                : "outline"
          }
        >
          {status}
        </Badge>
      );
    },
  },
];

const sortableColumns: ColumnDef<Person>[] = [
  {
    accessorKey: "name",
    header: createSortableHeader("Name"),
  },
  {
    accessorKey: "email",
    header: createSortableHeader("Email"),
  },
  {
    accessorKey: "role",
    header: createSortableHeader("Role"),
  },
  {
    accessorKey: "status",
    header: createSortableHeader("Status"),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          variant={
            status === "active"
              ? "default"
              : status === "inactive"
                ? "secondary"
                : "outline"
          }
        >
          {status}
        </Badge>
      );
    },
  },
];

const selectableColumns: ColumnDef<Person>[] = [
  createSelectionColumn<Person>(),
  ...basicColumns,
  {
    id: "actions",
    cell: () => {
      return (
        <Button variant="ghost" size="icon-sm">
          <Mail className="h-4 w-4" />
        </Button>
      );
    },
  },
];

const expandableColumns: ColumnDef<Person>[] = [
  createExpandColumn<Person>(),
  ...basicColumns,
];

const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: createSortableHeader("Product"),
  },
  {
    accessorKey: "category",
    header: createSortableHeader("Category"),
  },
  {
    accessorKey: "price",
    header: createSortableHeader("Price"),
    cell: ({ row }) => {
      const price = row.getValue("price") as number;
      return `$${price.toFixed(2)}`;
    },
  },
  {
    accessorKey: "stock",
    header: createSortableHeader("Stock"),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          variant={
            status === "in-stock"
              ? "default"
              : status === "low-stock"
                ? "outline"
                : "secondary"
          }
        >
          {status.replace("-", " ")}
        </Badge>
      );
    },
  },
];

// Columns for the full--featured demo with proper typing
type TransformedProduct = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

const fullFeaturedProductColumns: ColumnDef<TransformedProduct>[] = [
  createSelectionColumn<TransformedProduct>(),
  {
    accessorKey: "name",
    header: createSortableHeader("Name"),
  },
  {
    accessorKey: "email",
    header: createSortableHeader("Email"),
  },
  {
    accessorKey: "role",
    header: createSortableHeader("Role"),
  },
  {
    accessorKey: "status",
    header: createSortableHeader("Status"),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge variant={status === "active" ? "default" : "secondary"}>
          {status}
        </Badge>
      );
    },
  },
];

export function TableDemo() {
  return (
    <div className="space-y-8">
      {/* Basic Table */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          Basic Table
        </Text>
        <Text type="body" className="text-muted-foreground">
          Simple table with no additional features and a caption
        </Text>
        <DataTable
          columns={basicColumns}
          data={samplePeople.slice(0, 3)}
          caption="A list of sample users in the system"
        />
      </div>

      {/* With Pagination */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          With Pagination
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with pagination controls and page size selector
        </Text>
        <DataTable
          columns={productColumns}
          data={sampleProducts}
          enablePagination
          enableSorting
          defaultPageSize={5}
          pageSizeOptions={[5, 10, 20]}
        />
      </div>

      {/* With Row Selection */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          With Row Selection
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with checkboxes for selecting rows
        </Text>
        <DataTable
          columns={selectableColumns}
          data={samplePeople}
          enableRowSelection
          onRowSelectionChange={(rows) => {
            console.log("Selected rows:", rows);
          }}
        />
      </div>

      {/* With Sorting */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          With Sorting
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with sortable columns (click column headers)
        </Text>
        <DataTable
          columns={sortableColumns}
          data={samplePeople}
          enableSorting
        />
      </div>

      {/* With Expanding Rows */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          With Expanding Rows
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with custom expanded content that can be toggled
        </Text>
        <DataTable
          columns={expandableColumns}
          data={samplePeople}
          enableExpanding
          renderExpandedContent={(row) => (
            <div className="space-y-3">
              <div className="rounded-lg border bg-card p-4">
                <Text type="body" weight="semibold" as="h5" className="mb-2">
                  Additional Details for {row.original.name}
                </Text>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <Text>
                    <Text as="span" weight="medium">User ID:</Text>{" "}
                    {row.original.id}
                  </Text>
                  <Text>
                    <Text as="span" weight="medium">Email:</Text>{" "}
                    {row.original.email}
                  </Text>
                  <Text>
                    <Text as="span" weight="medium">Role:</Text>{" "}
                    {row.original.role}
                  </Text>
                  <Text>
                    <Text as="span" weight="medium">Status:</Text>{" "}
                    {row.original.status}
                  </Text>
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
          )}
        />
      </div>

      {/* Full Featured */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          Full Featured
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with all features: pagination, sorting, and row selection
        </Text>
        <DataTable
          columns={fullFeaturedProductColumns}
          data={sampleProducts.map((p) => ({
            id: p.id,
            name: p.name,
            email: `${p.name.toLowerCase().replace(/\s+/g, "")}@example.com`,
            role: p.category,
            status: p.status === "in-stock" ? "active" : "inactive",
          }))}
          enablePagination
          enableSorting
          enableRowSelection
          defaultPageSize={10}
        />
      </div>

      {/* Loading State */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          Loading State
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table showing loading spinner
        </Text>
        <DataTable columns={basicColumns} data={[]} isLoading />
      </div>

      {/* Empty State */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
          Empty State
        </Text>
        <Text type="body" className="text-muted-foreground">
          Table with no data and custom empty message
        </Text>
        <DataTable
          columns={basicColumns}
          data={[]}
          emptyMessage="No users found. Try adding some!"
        />
      </div>
    </div>
  );
}
