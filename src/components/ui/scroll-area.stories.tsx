import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea } from "./scroll-area";
import ScrollContainer from "react-indiana-drag-scroll";
import { Text } from "./text";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const tags = Array.from({ length: 50 }, (_, i) => `Tag ${i + 1}`);

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-48 rounded-md border p-4">
      <div className="space-y-2">
        {tags.map((tag) => (
          <div key={tag} className="text-sm">
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const LongContent: Story = {
  render: () => (
    <ScrollArea className="h-96 w-full max-w-xl rounded-md border p-4">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Terms and Conditions</h3>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="space-y-2">
            <h4 className="text-sm font-medium">Section {i + 1}</h4>
            <Text type="body" className="text-muted-foreground">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Text>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="w-48 h-32 shrink-0 rounded-md border bg-muted flex items-center justify-center"
          >
            <Text as="span" type="body" weight="medium">Item {i + 1}</Text>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const CodeBlock: Story = {
  render: () => (
    <ScrollArea className="h-72 w-full max-w-2xl rounded-md border bg-muted/50">
      <div className="p-4">
        <pre className="text-sm">
          <code>{`function HelloWorld() {
  const message = "Hello, World!";

  return (
    <div className="container">
      <h1>{message}</h1>
      <p>This is a sample code block with scrollable content.</Text>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>

      const data = [
        { id: 1, name: "John" },
        { id: 2, name: "Jane" },
        { id: 3, name: "Bob" },
      ];

      return data.map(item => (
        <div key={item.id}>
          {item.name}
        </div>
      ));
    </div>
  );
}`}</code>
        </pre>
      </div>
    </ScrollArea>
  ),
};

export const HorizontalDragScroll: Story = {
  render: () => (
    <div className="w-full max-w-4xl">
      <h4 className="mb-4 text-sm font-medium">
        Horizontal Drag-to-Scroll (Desktop & Mobile)
      </h4>
      <ScrollContainer className="w-full rounded-md border overflow-x-auto cursor-grab active:cursor-grabbing">
        <div className="flex w-max space-x-4 p-4">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="w-64 h-40 shrink-0 rounded-md border bg-gradient-to-br from-primary/20 to-primary/5 p-4 flex flex-col justify-between"
            >
              <div>
                <h5 className="font-semibold mb-2">Card {i + 1}</h5>
                <Text type="body" className="text-muted-foreground whitespace-normal">
                  Drag horizontally to scroll through cards
                </Text>
              </div>
              <div className="text-xs text-muted-foreground">
                Item {i + 1} of 20
              </div>
            </div>
          ))}
        </div>
      </ScrollContainer>
      <Text type="caption" className="mt-2 text-muted-foreground">
        💡 Kliknij i przeciągnij aby przewijać (desktop) lub przesuń palcem (mobile)
      </Text>
    </div>
  ),
};

export const HorizontalImageGallery: Story = {
  render: () => (
    <div className="w-full max-w-4xl">
      <h4 className="mb-4 text-sm font-medium">
        Image Gallery - Horizontal Drag-to-Scroll
      </h4>
      <ScrollContainer className="w-full rounded-md border bg-muted/30 overflow-x-auto cursor-grab active:cursor-grabbing">
        <div className="flex w-max space-x-3 p-4">
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={i}
              className="relative w-56 h-72 shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 border"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                    <Text as="span" type="heading" weight="bold">{i + 1}</Text>
                  </div>
                  <Text type="body" weight="medium" className="px-4 whitespace-normal">
                    Image {i + 1}
                  </Text>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollContainer>
      <Text type="caption" className="mt-2 text-muted-foreground">
        💡 Kliknij i przeciągnij aby przewijać (desktop) lub przesuń palcem (mobile)
      </Text>
    </div>
  ),
};

export const HorizontalProductCarousel: Story = {
  render: () => (
    <div className="w-full max-w-4xl">
      <h4 className="mb-4 text-sm font-medium">
        Product Carousel - Horizontal Drag-to-Scroll (Desktop & Mobile)
      </h4>
      <ScrollContainer className="w-full rounded-md border overflow-x-auto cursor-grab active:cursor-grabbing">
        <div className="flex w-max space-x-4 p-6">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="w-48 shrink-0 rounded-lg border bg-card hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 rounded-t-lg flex items-center justify-center">
                <div className="text-4xl font-bold text-muted-foreground">
                  {i + 1}
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h5 className="font-semibold text-sm whitespace-normal">
                  Product {i + 1}
                </h5>
                <Text type="caption" className="text-muted-foreground whitespace-normal">
                  Description for product {i + 1}
                </Text>
                <div className="flex items-center justify-between pt-2">
                  <Text as="span" type="body" weight="bold">${(i + 1) * 10}</Text>
                  <button className="text-xs px-3 py-1 rounded-md bg-primary text-primary-foreground hover:bg-primary/90">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollContainer>
      <Text type="caption" className="mt-2 text-muted-foreground">
        💡 Kliknij i przeciągnij aby przewijać (desktop) lub przesuń palcem (mobile)
      </Text>
    </div>
  ),
};
