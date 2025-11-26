import type { Meta, StoryObj } from '@storybook/react-vite';
import { Star, Heart, Share2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Text } from './text';

const meta = {
  title: 'Layout/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <Text type="body">This is the card content area.</Text>
      </CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Confirmation</CardTitle>
        <CardDescription>Are you sure you want to continue?</CardDescription>
      </CardHeader>
      <CardContent>
        <Text type="body">
          This action cannot be undone. Please confirm your decision.
        </Text>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" className="flex-1">
          Cancel
        </Button>
        <Button className="flex-1">Confirm</Button>
      </CardFooter>
    </Card>
  ),
};

export const LoginForm: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button className="w-full">Login</Button>
        <Button variant="outline" className="w-full">
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const ProductCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader className="p-0">
        <div className="aspect-video bg-muted rounded-t-xl" />
      </CardHeader>
      <CardContent className="pt-4">
        <CardTitle>Premium Headphones</CardTitle>
        <CardDescription className="mt-2">
          High-quality wireless headphones with active noise cancellation
        </CardDescription>
        <div className="mt-4 flex items-center justify-between">
          <Text as="span" type="heading" weight="bold">$299</Text>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <Star className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1">Add to Cart</Button>
        <Button variant="outline" size="icon">
          <Heart />
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const StatisticsCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardDescription>Total Revenue</CardDescription>
        <CardTitle className="text-3xl">$45,231.89</CardTitle>
      </CardHeader>
      <CardContent>
        <Text type="body" className="text-muted-foreground">
          +20.1% from last month
        </Text>
      </CardContent>
    </Card>
  ),
};

export const SimpleContent: Story = {
  render: () => (
    <Card className="w-96">
      <CardContent className="pt-6">
        <Text type="body">
          This is a simple card with only content, no header or footer.
        </Text>
      </CardContent>
    </Card>
  ),
};

export const ArticleCard: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Getting Started with React</CardTitle>
        <CardDescription>Published on Jan 15, 2025</CardDescription>
      </CardHeader>
      <CardContent>
        <Text type="body" className="text-muted-foreground">
          Learn the fundamentals of React and start building modern web
          applications. This comprehensive guide covers everything you need to
          know to get started.
        </Text>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="ghost" size="sm">
          <Share2 className="mr-2" />
          Share
        </Button>
        <Button variant="ghost" size="sm">
          <Heart className="mr-2" />
          Save
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const MultipleCards: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Total Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">2,543</div>
          <Text type="body" className="text-muted-foreground mt-1">+12% this month</Text>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">$12,345</div>
          <Text type="body" className="text-muted-foreground mt-1">+8% this month</Text>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Active Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">48</div>
          <Text type="body" className="text-muted-foreground mt-1">+3 new today</Text>
        </CardContent>
      </Card>
    </div>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Card className="w-80">
      <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 rounded-t-xl" />
      <CardHeader>
        <CardTitle>Beautiful Gradient</CardTitle>
        <CardDescription>A card with an image header</CardDescription>
      </CardHeader>
      <CardContent>
        <Text type="body" className="text-muted-foreground">
          Cards can include images or any custom content in the header area.
        </Text>
      </CardContent>
    </Card>
  ),
};

export const NotificationCard: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle className="text-base">New Message</CardTitle>
        <CardDescription>2 minutes ago</CardDescription>
      </CardHeader>
      <CardContent>
        <Text type="body">
          You have received a new message from John Doe. Would you like to view
          it now?
        </Text>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm" variant="outline">
          Dismiss
        </Button>
        <Button size="sm">View Message</Button>
      </CardFooter>
    </Card>
  ),
};
